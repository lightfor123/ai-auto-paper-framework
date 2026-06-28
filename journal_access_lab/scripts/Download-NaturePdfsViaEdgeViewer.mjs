import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error(
    [
      "Usage:",
      "  node scripts/Download-NaturePdfsViaEdgeViewer.mjs --manifest <manifest.json> --library-root <assetRoot> --port <cdpPort> [--suffix .true.pdf]",
      "",
      "Notes:",
      "  - Edge must be started direct, for example with --no-proxy-server, so IP-authenticated journal access is preserved.",
      "  - The script first captures the PDF response body from Edge DevTools Protocol Network events,",
      "    then falls back to the Edge PDF viewer Ctrl+S path if needed.",
      "  - The saved file is validated by checking the %PDF header and %%EOF marker.",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const args = {
    manifest: "",
    libraryRoot: "",
    port: Number(process.env.CDP_PORT || 9334),
    suffix: ".true.pdf",
    waitMs: 8000,
    method: "auto",
    onlySlug: "",
    limit: 0,
    keepTemp: false,
    debug: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--manifest") args.manifest = argv[++i] || "";
    else if (arg === "--library-root") args.libraryRoot = argv[++i] || "";
    else if (arg === "--port") args.port = Number(argv[++i] || args.port);
    else if (arg === "--suffix") args.suffix = argv[++i] || args.suffix;
    else if (arg === "--wait-ms") args.waitMs = Number(argv[++i] || args.waitMs);
    else if (arg === "--method") args.method = argv[++i] || args.method;
    else if (arg === "--only-slug") args.onlySlug = argv[++i] || "";
    else if (arg === "--limit") args.limit = Number(argv[++i] || 0);
    else if (arg === "--keep-temp") args.keepTemp = true;
    else if (arg === "--debug") args.debug = true;
    else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }
  return args;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""));
}

function sanitizeFilePart(value) {
  return String(value || "")
    .replace(/[\\/:*?"<>|]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function journalSafe(value) {
  return String(value || "").replace(/[\\/:*?"<>|]/g, "_");
}

async function getJson(url, opts = {}) {
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(`HTTP_${res.status}_${url}`);
  return res.json();
}

async function connectWs(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  return ws;
}

function createRpc(ws) {
  let nextId = 1;
  const pending = new Map();
  const events = [];
  const waiters = new Set();
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    } else if (payload.method) {
      events.push(payload);
      if (events.length > 500) events.shift();
      for (const waiter of Array.from(waiters)) {
        if (waiter.predicate(payload)) {
          waiters.delete(waiter);
          clearTimeout(waiter.timer);
          waiter.resolve(payload);
        }
      }
    }
  });
  function rpc(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  rpc.waitForEvent = function waitForEvent(predicate, timeoutMs = 30000, label = "event") {
    for (const payload of events) {
      if (predicate(payload)) return Promise.resolve(payload);
    }
    return new Promise((resolve, reject) => {
      const waiter = {
        predicate,
        resolve,
        reject,
        timer: setTimeout(() => {
          waiters.delete(waiter);
          reject(new Error(`timeout_${label}`));
        }, timeoutMs),
      };
      waiters.add(waiter);
    });
  };
  return rpc;
}

async function closeTarget(port, targetId) {
  try {
    await fetch(`http://127.0.0.1:${port}/json/close/${targetId}`);
  } catch {}
}

function fileLooksLikePdf(filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).size < 1024) return false;
  const fd = fs.openSync(filePath, "r");
  try {
    const head = Buffer.alloc(8);
    fs.readSync(fd, head, 0, head.length, 0);
    return head.toString("ascii").startsWith("%PDF");
  } finally {
    fs.closeSync(fd);
  }
}

async function waitForStablePdfDownload(downloadDir, beforeFiles, timeoutMs = 20000) {
  const started = Date.now();
  const seen = new Map();
  while (Date.now() - started < timeoutMs) {
    const files = fs.existsSync(downloadDir) ? fs.readdirSync(downloadDir) : [];
    const candidates = files
      .filter((file) => {
        const lower = file.toLowerCase();
        return (
          (lower.endsWith(".pdf") || lower.endsWith(".pdf.crdownload")) &&
          !beforeFiles.has(file)
        );
      })
      .map((file) => path.join(downloadDir, file))
      .filter(fileLooksLikePdf);

    const complete = [];
    for (const file of candidates) {
      const stat = fs.statSync(file);
      const prior = seen.get(file);
      const stable = prior && prior.size === stat.size && Date.now() - prior.when >= 1200;
      seen.set(file, { size: stat.size, when: prior?.size === stat.size ? prior.when : Date.now() });
      if (file.toLowerCase().endsWith(".pdf") && !fs.existsSync(`${file}.crdownload`)) {
        complete.push(file);
      } else if (stable) {
        complete.push(file);
      }
    }
    if (complete.length) {
      complete.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
      return complete[0];
    }
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  return "";
}

function validatePdf(filePath) {
  const bytes = fs.readFileSync(filePath);
  const header = bytes.subarray(0, 8).toString("ascii");
  if (!header.startsWith("%PDF")) {
    return { ok: false, header, bytes: bytes.length, pages: 0, textChars: 0 };
  }

  // Avoid a hard dependency on JS PDF parsing libraries. Validation beyond the
  // header is done by detecting EOF and counting page markers conservatively.
  const text = bytes.toString("latin1");
  const eof = text.includes("%%EOF");
  const pageMatches = text.match(/\/Type\s*\/Page\b/g) || [];
  return {
    ok: eof,
    header,
    bytes: bytes.length,
    pages: pageMatches.length,
    textChars: 0,
  };
}

async function savePdfViaNetwork({ port, pdfUrl, destPath, waitMs, debug }) {
  const target = await getJson(
    `http://127.0.0.1:${port}/json/new?about:blank`,
    { method: "PUT" },
  );
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  const expectedUrl = String(pdfUrl).split("#")[0];

  try {
    await rpc("Page.enable");
    await rpc("Network.enable", {
      maxTotalBufferSize: 100 * 1024 * 1024,
      maxResourceBufferSize: 100 * 1024 * 1024,
    });

    const responsePromise = rpc.waitForEvent((payload) => {
      if (payload.method !== "Network.responseReceived") return false;
      const params = payload.params || {};
      const response = params.response || {};
      const responseUrl = String(response.url || "").split("#")[0];
      const contentType = String(
        response.mimeType || response.headers?.["content-type"] || response.headers?.["Content-Type"] || "",
      ).toLowerCase();
      return responseUrl === expectedUrl && (contentType.includes("pdf") || params.type === "Document");
    }, Math.max(waitMs * 2, 30000), "pdf_response");

    await rpc("Page.navigate", { url: pdfUrl });
    const responseEvent = await responsePromise;
    const response = responseEvent.params?.response || {};
    const requestId = responseEvent.params?.requestId;
    if (!requestId) throw new Error("missing_pdf_request_id");
    if (response.status && response.status >= 400) {
      throw new Error(`pdf_http_${response.status}`);
    }

    await rpc.waitForEvent(
      (payload) =>
        payload.method === "Network.loadingFinished" &&
        payload.params?.requestId === requestId,
      Math.max(waitMs * 4, 60000),
      "pdf_loading_finished",
    );

    const bodyResult = await rpc("Network.getResponseBody", { requestId });
    const body = bodyResult?.result?.body || "";
    const buffer = bodyResult?.result?.base64Encoded
      ? Buffer.from(body, "base64")
      : Buffer.from(body, "latin1");
    if (!buffer.length) throw new Error("empty_pdf_body");

    const tmpPath = `${destPath}.network.tmp`;
    fs.writeFileSync(tmpPath, buffer);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_network:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return {
      ...validation,
      method: "network_response_body",
      source: pdfUrl,
      status: response.status,
      mimeType: response.mimeType || "",
      debug: debug ? { requestId } : undefined,
    };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp, debug }) {
  const tmpDir = path.join(path.dirname(destPath), "_edge_pdf_download_tmp");
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  const beforeFiles = new Set(fs.readdirSync(tmpDir));

  const target = await getJson(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent(pdfUrl)}`,
    { method: "PUT" },
  );
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);

  try {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
    await rpc("Page.enable");
    await rpc("Browser.setDownloadBehavior", {
      behavior: "allow",
      downloadPath: tmpDir,
      eventsEnabled: true,
    });
    await rpc("Runtime.evaluate", { expression: "window.focus()" });

    const info = await rpc("Runtime.evaluate", {
      expression:
        "(() => ({url: location.href, contentType: document.contentType, embeds: document.querySelectorAll('embed').length}))()",
      returnByValue: true,
      awaitPromise: true,
    });
    const value = info?.result?.result?.value || {};
    if (value.contentType !== "application/pdf") {
      throw new Error(`viewer_not_pdf:${JSON.stringify(value)}`);
    }

    let downloaded = "";
    const clickPoints = [
      [400, 400],
      [600, 500],
      [300, 300],
    ];
    for (let attempt = 0; attempt < 5 && !downloaded; attempt += 1) {
      const [x, y] = clickPoints[attempt % clickPoints.length];
      await rpc("Input.dispatchMouseEvent", {
        type: "mouseMoved",
        x,
        y,
      });
      await rpc("Input.dispatchMouseEvent", {
        type: "mousePressed",
        x,
        y,
        button: "left",
        clickCount: 1,
      });
      await rpc("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        x,
        y,
        button: "left",
        clickCount: 1,
      });
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await rpc("Input.dispatchKeyEvent", {
        type: "keyDown",
        modifiers: 2,
        windowsVirtualKeyCode: 83,
        code: "KeyS",
        key: "s",
      });
      await rpc("Input.dispatchKeyEvent", {
        type: "keyUp",
        modifiers: 2,
        windowsVirtualKeyCode: 83,
        code: "KeyS",
        key: "s",
      });
      downloaded = await waitForStablePdfDownload(tmpDir, beforeFiles, Math.max(waitMs * 2, 12000));
    }
    if (!downloaded) {
      const files = fs.existsSync(tmpDir) ? fs.readdirSync(tmpDir) : [];
      throw new Error(`download_not_found:${files.join(",")}`);
    }
    const tmpPath = `${destPath}.viewer.tmp`;
    fs.copyFileSync(downloaded, tmpPath);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_viewer:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return {
      ...validatePdf(destPath),
      method: "edge_pdf_viewer_ctrl_s",
      source: downloaded,
      debug: debug ? { tmpDir } : undefined,
    };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
    if (!keepTemp) fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function savePdf({ port, pdfUrl, destPath, waitMs, method, keepTemp, debug }) {
  if (method === "network") {
    return savePdfViaNetwork({ port, pdfUrl, destPath, waitMs, debug });
  }
  if (method === "viewer") {
    return savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp, debug });
  }
  try {
    return await savePdfViaNetwork({ port, pdfUrl, destPath, waitMs, debug });
  } catch (networkError) {
    const fallback = await savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp, debug });
    return { ...fallback, fallback_reason: networkError.message };
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.manifest || !args.libraryRoot) {
  usage();
  process.exit(1);
}

const manifestPath = path.resolve(args.manifest);
const libraryRoot = path.resolve(args.libraryRoot);
let manifest = readJson(manifestPath);
if (args.onlySlug) {
  manifest = manifest.filter((item) => String(item.slug || sanitizeFilePart(item.title)) === args.onlySlug);
}
if (args.limit > 0) {
  manifest = manifest.slice(0, args.limit);
}
const results = [];

for (const item of manifest) {
  const pdfUrl =
    String(item.pdf_url || "").trim() ||
    (String(item.article_url || "").trim() ? `${String(item.article_url).trim()}.pdf` : "");
  const slug = item.slug || sanitizeFilePart(item.title);
  const paperRoot = path.join(libraryRoot, String(item.year), journalSafe(item.journal), slug);
  const destPath = path.join(paperRoot, `${slug}${args.suffix}`);

  if (!pdfUrl) {
    results.push({
      title: item.title,
      pdf_url: "",
      output: destPath,
      ok: false,
      error: "missing_pdf_url",
    });
    continue;
  }

  try {
    fs.mkdirSync(paperRoot, { recursive: true });
    const validation = await savePdf({
      port: args.port,
      pdfUrl,
      destPath,
      waitMs: args.waitMs,
      method: args.method,
      keepTemp: args.keepTemp,
      debug: args.debug,
    });
    results.push({
      title: item.title,
      pdf_url: pdfUrl,
      output: destPath,
      ...validation,
    });
  } catch (error) {
    results.push({
      title: item.title,
      pdf_url: pdfUrl,
      output: destPath,
      ok: false,
      error: error.message,
    });
  }
}

const summaryPath = path.join(libraryRoot, `nature_pdf_viewer_download_summary_${Date.now()}.json`);
fs.writeFileSync(summaryPath, JSON.stringify(results, null, 2), "utf8");
console.log(JSON.stringify({ summary: summaryPath, results }, null, 2));
