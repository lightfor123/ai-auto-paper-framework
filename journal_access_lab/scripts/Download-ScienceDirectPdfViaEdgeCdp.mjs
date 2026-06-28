import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error(
    [
      "Usage:",
      "  node scripts/Download-ScienceDirectPdfViaEdgeCdp.mjs --manifest <manifest.json> --library-root <assetRoot> --port <cdpPort>",
      "",
      "Notes:",
      "  - Edge must be running direct with --no-proxy-server so IP-authenticated access is preserved.",
      "  - The script opens the article pdfft URL, finds the same-PII signed pdf.sciencedirectassets.com/main.pdf URL,",
      "    downloads it, and validates that the saved file is a real %PDF.",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const args = {
    manifest: "",
    libraryRoot: "",
    port: Number(process.env.CDP_PORT || 9335),
    waitMs: 12000,
    suffix: ".script.pdf",
    onlySlug: "",
    limit: 0,
    keepTarget: false,
    debug: false,
    discoverOnly: false,
    directOnly: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--manifest") args.manifest = argv[++i] || "";
    else if (arg === "--library-root") args.libraryRoot = argv[++i] || "";
    else if (arg === "--port") args.port = Number(argv[++i] || args.port);
    else if (arg === "--wait-ms") args.waitMs = Number(argv[++i] || args.waitMs);
    else if (arg === "--suffix") args.suffix = argv[++i] || args.suffix;
    else if (arg === "--only-slug") args.onlySlug = argv[++i] || "";
    else if (arg === "--limit") args.limit = Number(argv[++i] || 0);
    else if (arg === "--keep-target") args.keepTarget = true;
    else if (arg === "--debug") args.debug = true;
    else if (arg === "--discover-only") args.discoverOnly = true;
    else if (arg === "--direct-only") args.directOnly = true;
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

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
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

function extractScienceDirectPii(value) {
  const text = String(value || "");
  const articleMatch = text.match(/sciencedirect\.com\/science\/article\/pii\/([^/?#]+)/i);
  if (articleMatch) return articleMatch[1];
  const pdfAssetMatch = text.match(/1-s2\.0-([A-Z0-9]+)-main\.pdf/i) || text.match(/\/1-s2\.0-([A-Z0-9]+)\/main\.pdf/i);
  return pdfAssetMatch ? pdfAssetMatch[1] : "";
}

function scienceDirectPdfftUrl(item, pii) {
  const explicit = String(item.pdf_url || "").trim();
  if (explicit && extractScienceDirectPii(explicit).toLowerCase() === pii.toLowerCase()) return explicit;
  return `https://www.sciencedirect.com/science/article/pii/${pii}/pdfft`;
}

function isSamePiiSignedPdf(url, pii) {
  const lower = String(url || "").toLowerCase();
  const needle = String(pii || "").toLowerCase();
  if (!needle) return false;
  if (!lower.includes("pdf.sciencedirectassets.com")) return false;
  if (!lower.includes("main.pdf") && !lower.includes(".pdf")) return false;
  return lower.includes(needle);
}

function withTimeout(promise, timeoutMs, label) {
  const controller = new AbortController();
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error(`timeout_${label}`));
    }, timeoutMs);
  });
  const wrapped = typeof promise === "function" ? promise(controller.signal) : promise;
  return Promise.race([wrapped, timeout]).finally(() => clearTimeout(timer));
}

function collectSignedUrlsFromText(text, pii) {
  const urls = new Set();
  const raw = String(text || "")
    .replace(/\\u002F/g, "/")
    .replace(/\\\//g, "/")
    .replace(/&amp;/g, "&");
  const re = /https?:\/\/[^"'<>\\\s]+/gi;
  for (const match of raw.matchAll(re)) {
    const url = match[0].replace(/[),.;]+$/g, "");
    if (isSamePiiSignedPdf(url, pii)) urls.add(url);
  }
  return [...urls];
}

function validatePdf(filePath) {
  if (!fs.existsSync(filePath)) return { ok: false, header: "", bytes: 0, pages: 0 };
  const bytes = fs.readFileSync(filePath);
  const header = bytes.subarray(0, 8).toString("ascii");
  if (!header.startsWith("%PDF")) return { ok: false, header, bytes: bytes.length, pages: 0 };
  const text = bytes.toString("latin1");
  const eof = text.includes("%%EOF");
  const pages = (text.match(/\/Type\s*\/Page\b/g) || []).length;
  return { ok: eof, header, bytes: bytes.length, pages };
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

async function waitForStablePdfDownload(downloadDir, beforeFiles, timeoutMs = 45000) {
  const started = Date.now();
  const seen = new Map();
  while (Date.now() - started < timeoutMs) {
    const files = fs.existsSync(downloadDir) ? fs.readdirSync(downloadDir) : [];
    const candidates = files
      .filter((file) => {
        const lower = file.toLowerCase();
        return (lower.endsWith(".pdf") || lower.endsWith(".pdf.crdownload")) && !beforeFiles.has(file);
      })
      .map((file) => path.join(downloadDir, file))
      .filter(fileLooksLikePdf);

    const complete = [];
    for (const file of candidates) {
      const stat = fs.statSync(file);
      const prior = seen.get(file);
      const stable = prior && prior.size === stat.size && Date.now() - prior.when >= 1200;
      seen.set(file, { size: stat.size, when: prior?.size === stat.size ? prior.when : Date.now() });
      if (file.toLowerCase().endsWith(".pdf") && !fs.existsSync(`${file}.crdownload`)) complete.push(file);
      else if (stable) complete.push(file);
    }
    if (complete.length) {
      complete.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
      return complete[0];
    }
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  return "";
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

function createRpc(ws, defaultTimeoutMs = 30000) {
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
      return;
    }
    if (payload.method) {
      events.push(payload);
      if (events.length > 2000) events.shift();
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
      const timer = setTimeout(() => {
        if (!pending.has(id)) return;
        pending.delete(id);
        reject(new Error(`timeout_rpc_${method}`));
      }, defaultTimeoutMs);
      pending.set(id, {
        resolve: (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  rpc.events = () => [...events];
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

async function findSignedUrlInTargets(port, pii) {
  const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
  for (const target of targets) {
    if (isSamePiiSignedPdf(target.url, pii)) return { signedUrl: target.url, target };
  }
  return { signedUrl: "", target: null };
}

async function findSignedUrlInPage(rpc, pii) {
  const expression = `(() => {
    const values = [];
    const add = (value) => { if (value) values.push(String(value)); };
    add(location.href);
    for (const entry of performance.getEntriesByType('resource')) add(entry.name);
    for (const node of document.querySelectorAll('[href],[src],iframe,embed,object,a')) {
      add(node.href || node.src || node.getAttribute('href') || node.getAttribute('src'));
    }
    return Array.from(new Set(values));
  })()`;
  try {
    const result = await rpc("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    const values = result?.result?.result?.value || [];
    return values.find((url) => isSamePiiSignedPdf(url, pii)) || "";
  } catch {
    return "";
  }
}

async function openPdfftAndFindSignedUrl({ port, pdfftUrl, pii, waitMs, debug }) {
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  const seenUrls = new Set();

  try {
    await rpc("Page.enable");
    await rpc("Runtime.enable");
    await rpc("Network.enable", {
      maxTotalBufferSize: 120 * 1024 * 1024,
      maxResourceBufferSize: 120 * 1024 * 1024,
    });

    try {
      await rpc("Page.navigate", { url: pdfftUrl });
    } catch (error) {
      if (!String(error.message || "").includes("net::ERR_ABORTED")) throw error;
    }

    const started = Date.now();
    while (Date.now() - started < Math.max(waitMs, 8000)) {
      for (const event of rpc.events()) {
        const url =
          event.params?.response?.url ||
          event.params?.request?.url ||
          event.params?.documentURL ||
          event.params?.frame?.url ||
          "";
        if (url) seenUrls.add(url);
        if (isSamePiiSignedPdf(url, pii)) return { signedUrl: url, targetId: target.id, seenUrls: [...seenUrls] };
      }

      const targetMatch = await findSignedUrlInTargets(port, pii);
      if (targetMatch.signedUrl) return { signedUrl: targetMatch.signedUrl, targetId: target.id, seenUrls: [...seenUrls], matchedTarget: targetMatch.target };

      const pageMatch = await findSignedUrlInPage(rpc, pii);
      if (pageMatch) return { signedUrl: pageMatch, targetId: target.id, seenUrls: [...seenUrls] };

      await new Promise((resolve) => setTimeout(resolve, 750));
    }

    const htmlResult = await rpc("Runtime.evaluate", { expression: "document.documentElement ? document.documentElement.outerHTML : ''", returnByValue: true });
    for (const url of collectSignedUrlsFromText(htmlResult?.result?.result?.value || "", pii)) {
      return { signedUrl: url, targetId: target.id, seenUrls: [...seenUrls] };
    }

    if (debug) {
      return { signedUrl: "", targetId: target.id, seenUrls: [...seenUrls] };
    }
    throw new Error("signed_sciencedirect_pdf_not_found");
  } finally {
    ws.close();
  }
}

async function openPdfftAndCapturePdfBody({ port, pdfftUrl, pii, destPath, waitMs, debug }) {
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  const seenUrls = new Set();
  const finishedRequestIds = new Set();
  let processed = 0;
  let pdfResponse = null;
  let pdfFailure = "";

  try {
    await rpc("Page.enable");
    await rpc("Runtime.enable");
    await rpc("Network.enable", {
      maxTotalBufferSize: 120 * 1024 * 1024,
      maxResourceBufferSize: 120 * 1024 * 1024,
    });
    await rpc("Fetch.enable", {
      patterns: [
        {
          urlPattern: "*://pdf.sciencedirectassets.com/*",
          requestStage: "Response",
        },
      ],
    });
    await rpc("Network.setCacheDisabled", { cacheDisabled: true });

    try {
      await rpc("Page.navigate", { url: pdfftUrl });
    } catch (error) {
      if (!String(error.message || "").includes("net::ERR_ABORTED")) throw error;
    }

    const started = Date.now();
    while (Date.now() - started < Math.max(waitMs * 4, 30000)) {
      const events = rpc.events();
      for (; processed < events.length; processed += 1) {
        const event = events[processed];
        if (event.method === "Fetch.requestPaused") {
          const requestId = event.params?.requestId;
          const requestUrl = String(event.params?.request?.url || "");
          seenUrls.add(requestUrl);
          if (requestId && event.params?.responseStatusCode && isSamePiiSignedPdf(requestUrl, pii)) {
            const bodyResult = await rpc("Fetch.getResponseBody", { requestId });
            const body = bodyResult?.result?.body || "";
            const buffer = bodyResult?.result?.base64Encoded ? Buffer.from(body, "base64") : Buffer.from(body, "latin1");
            const tmpPath = `${destPath}.fetch-cdp.tmp`;
            fs.writeFileSync(tmpPath, buffer);
            const validation = validatePdf(tmpPath);
            if (!validation.ok) {
              fs.rmSync(tmpPath, { force: true });
              throw Object.assign(new Error(`invalid_pdf_from_fetch_cdp:${event.params?.responseStatusCode || ""}:${validation.header}`), {
                discovery: { signedUrl: requestUrl, targetId: target.id, seenUrls: [...seenUrls] },
              });
            }
            fs.copyFileSync(tmpPath, destPath);
            fs.rmSync(tmpPath, { force: true });
            return {
              ...validatePdf(destPath),
              method: "pdfft_fetch_response_body",
              status: event.params?.responseStatusCode || "",
              signed_url: requestUrl,
              discovery: { signedUrl: requestUrl, targetId: target.id, seenUrls: [...seenUrls] },
            };
          }
          if (requestId) {
            try {
              await rpc("Fetch.continueRequest", { requestId });
            } catch {}
          }
          continue;
        }
        const url =
          event.params?.response?.url ||
          event.params?.request?.url ||
          event.params?.documentURL ||
          event.params?.frame?.url ||
          "";
        if (url) seenUrls.add(url);

        if (event.method === "Network.responseReceived") {
          const response = event.params?.response || {};
          const responseUrl = String(response.url || "");
          const contentType = String(response.mimeType || response.headers?.["content-type"] || response.headers?.["Content-Type"] || "").toLowerCase();
          const matchesPdf = isSamePiiSignedPdf(responseUrl, pii) || (contentType.includes("pdf") && responseUrl.toLowerCase().includes(pii.toLowerCase()));
          if (matchesPdf) {
            pdfResponse = {
              requestId: event.params?.requestId,
              response,
              signedUrl: responseUrl,
              targetId: target.id,
              seenUrls: [...seenUrls],
            };
          }
        } else if (event.method === "Network.loadingFinished") {
          finishedRequestIds.add(event.params?.requestId);
        } else if (event.method === "Network.loadingFailed" && pdfResponse?.requestId === event.params?.requestId) {
          pdfFailure = event.params?.errorText || "pdf_loading_failed";
        }
      }

      if (pdfResponse?.requestId && finishedRequestIds.has(pdfResponse.requestId)) {
        const bodyResult = await rpc("Network.getResponseBody", { requestId: pdfResponse.requestId });
        const body = bodyResult?.result?.body || "";
        const buffer = bodyResult?.result?.base64Encoded ? Buffer.from(body, "base64") : Buffer.from(body, "latin1");
        const tmpPath = `${destPath}.pdfft-cdp.tmp`;
        fs.writeFileSync(tmpPath, buffer);
        const validation = validatePdf(tmpPath);
        if (!validation.ok) {
          fs.rmSync(tmpPath, { force: true });
          throw Object.assign(new Error(`invalid_pdf_from_pdfft_cdp:${pdfResponse.response?.status || ""}:${pdfResponse.response?.mimeType || ""}:${validation.header}`), {
            discovery: pdfResponse,
          });
        }
        fs.copyFileSync(tmpPath, destPath);
        fs.rmSync(tmpPath, { force: true });
        return {
          ...validatePdf(destPath),
          method: "pdfft_same_target_cdp_body",
          status: pdfResponse.response?.status || "",
          mimeType: pdfResponse.response?.mimeType || "",
          signed_url: pdfResponse.signedUrl,
          discovery: pdfResponse,
        };
      }

      if (pdfFailure) {
        throw Object.assign(new Error(pdfFailure), { discovery: pdfResponse });
      }

      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    if (debug) {
      throw Object.assign(new Error("timeout_pdfft_pdf_body"), {
        discovery: pdfResponse || { signedUrl: "", targetId: target.id, seenUrls: [...seenUrls] },
      });
    }
    throw Object.assign(new Error("timeout_pdfft_pdf_body"), {
      discovery: pdfResponse || { signedUrl: "", targetId: target.id, seenUrls: [...seenUrls] },
    });
  } finally {
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function downloadSignedPdfDirect({ signedUrl, destPath, referer }) {
  const res = await withTimeout(
    (signal) =>
      fetch(signedUrl, {
        signal,
        headers: {
          Referer: referer,
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0",
          Accept: "application/pdf,*/*",
        },
      }),
    30000,
    "direct_fetch",
  );
  const arrayBuffer = await withTimeout(() => res.arrayBuffer(), 30000, "direct_fetch_body");
  const buffer = Buffer.from(arrayBuffer);
  const tmpPath = `${destPath}.direct.tmp`;
  fs.writeFileSync(tmpPath, buffer);
  const validation = validatePdf(tmpPath);
  if (!validation.ok) {
    const header = validation.header || buffer.subarray(0, 32).toString("ascii");
    fs.rmSync(tmpPath, { force: true });
    throw new Error(`invalid_pdf_from_direct_fetch:${res.status}:${res.headers.get("content-type") || ""}:${header}`);
  }
  fs.copyFileSync(tmpPath, destPath);
  fs.rmSync(tmpPath, { force: true });
  return {
    ...validatePdf(destPath),
    method: "signed_sciencedirect_direct_fetch",
    status: res.status,
    mimeType: res.headers.get("content-type") || "",
    signed_url: signedUrl,
  };
}

async function downloadSignedPdfViaCdpBody({ port, signedUrl, destPath, waitMs }) {
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  try {
    await rpc("Page.enable");
    await rpc("Network.enable", {
      maxTotalBufferSize: 120 * 1024 * 1024,
      maxResourceBufferSize: 120 * 1024 * 1024,
    });
    const responsePromise = rpc.waitForEvent((payload) => {
      if (payload.method !== "Network.responseReceived") return false;
      const response = payload.params?.response || {};
      const contentType = String(response.mimeType || response.headers?.["content-type"] || response.headers?.["Content-Type"] || "").toLowerCase();
      return response.url === signedUrl || contentType.includes("pdf");
    }, Math.max(waitMs * 3, 30000), "signed_pdf_response");

    await rpc("Page.navigate", { url: signedUrl });
    const responseEvent = await responsePromise;
    const response = responseEvent.params?.response || {};
    const requestId = responseEvent.params?.requestId;
    await rpc.waitForEvent(
      (payload) => payload.method === "Network.loadingFinished" && payload.params?.requestId === requestId,
      Math.max(waitMs * 5, 60000),
      "signed_pdf_loading_finished",
    );
    const bodyResult = await rpc("Network.getResponseBody", { requestId });
    const body = bodyResult?.result?.body || "";
    const buffer = bodyResult?.result?.base64Encoded ? Buffer.from(body, "base64") : Buffer.from(body, "latin1");
    const tmpPath = `${destPath}.cdp.tmp`;
    fs.writeFileSync(tmpPath, buffer);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_cdp_body:${response.status || ""}:${response.mimeType || ""}:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return { ...validatePdf(destPath), method: "signed_sciencedirect_cdp_body", signed_url: signedUrl };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function downloadSignedPdfViaBrowserDownload({ port, signedUrl, destPath, waitMs }) {
  const tmpDir = path.join(path.dirname(destPath), "_edge_sciencedirect_pdf_tmp");
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  const beforeFiles = new Set(fs.readdirSync(tmpDir));
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  try {
    await rpc("Page.enable");
    await rpc("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: tmpDir, eventsEnabled: true });
    try {
      await rpc("Page.navigate", { url: signedUrl });
    } catch (error) {
      if (!String(error.message || "").includes("net::ERR_ABORTED")) throw error;
    }
    const downloaded = await waitForStablePdfDownload(tmpDir, beforeFiles, Math.max(waitMs * 8, 45000));
    if (!downloaded) throw new Error(`download_not_found:${fs.readdirSync(tmpDir).join(",")}`);
    const tmpPath = `${destPath}.browser.tmp`;
    fs.copyFileSync(downloaded, tmpPath);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_browser_download:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return { ...validatePdf(destPath), method: "signed_sciencedirect_browser_download", source: downloaded, signed_url: signedUrl };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function savePdfViewerTargetViaCtrlS({ port, targetId, webSocketDebuggerUrl, destPath, waitMs }) {
  const tmpDir = path.join(path.dirname(destPath), "_edge_sciencedirect_viewer_tmp");
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  const beforeFiles = new Set(fs.readdirSync(tmpDir));
  const ws = await connectWs(webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  try {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
    await rpc("Page.enable");
    await rpc("Runtime.enable");
    await rpc("Browser.setDownloadBehavior", {
      behavior: "allow",
      downloadPath: tmpDir,
      eventsEnabled: true,
    });
    await rpc("Runtime.evaluate", { expression: "window.focus()" });
    const info = await rpc("Runtime.evaluate", {
      expression: "(() => ({url: location.href, contentType: document.contentType, embeds: document.querySelectorAll('embed').length}))()",
      returnByValue: true,
      awaitPromise: true,
    });
    const value = info?.result?.result?.value || {};
    if (value.contentType !== "application/pdf" && !String(value.url || "").includes("pdf.sciencedirectassets.com")) {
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
      await rpc("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await rpc("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
      await rpc("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await rpc("Input.dispatchKeyEvent", { type: "keyDown", modifiers: 2, windowsVirtualKeyCode: 83, code: "KeyS", key: "s" });
      await rpc("Input.dispatchKeyEvent", { type: "keyUp", modifiers: 2, windowsVirtualKeyCode: 83, code: "KeyS", key: "s" });
      downloaded = await waitForStablePdfDownload(tmpDir, beforeFiles, Math.max(waitMs * 2, 12000));
    }
    if (!downloaded) throw new Error(`download_not_found:${fs.readdirSync(tmpDir).join(",")}`);
    const tmpPath = `${destPath}.viewer.tmp`;
    fs.copyFileSync(downloaded, tmpPath);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_viewer:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return { ...validatePdf(destPath), method: "pdfft_pdf_viewer_ctrl_s", source: downloaded, viewer: value };
  } finally {
    ws.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
    await closeTarget(port, targetId);
  }
}

async function saveScienceDirectPdfViaPdfftViewer({ port, item, destPath, waitMs }) {
  const pii = extractScienceDirectPii(item.article_url);
  if (!pii) throw new Error("not_sciencedirect_article");
  const pdfftUrl = scienceDirectPdfftUrl(item, pii);
  const target = await getJson(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(pdfftUrl)}`, { method: "PUT" });
  const result = await savePdfViewerTargetViaCtrlS({
    port,
    targetId: target.id,
    webSocketDebuggerUrl: target.webSocketDebuggerUrl,
    destPath,
    waitMs,
  });
  return { ...result, pii, pdfft_url: pdfftUrl };
}

async function saveScienceDirectPdf({ port, item, destPath, waitMs, keepTarget, debug, directOnly }) {
  const pii = extractScienceDirectPii(item.article_url);
  if (!pii) throw new Error("not_sciencedirect_article");
  const pdfftUrl = scienceDirectPdfftUrl(item, pii);

  const discovery = await openPdfftAndFindSignedUrl({ port, pdfftUrl, pii, waitMs, debug });
  if (!discovery.signedUrl) {
    throw Object.assign(new Error("signed_sciencedirect_pdf_not_found"), { discovery, pii, pdfft_url: pdfftUrl });
  }
  try {
    const result = await downloadSignedPdfDirect({ signedUrl: discovery.signedUrl, destPath, referer: pdfftUrl });
    return { ...result, pii, pdfft_url: pdfftUrl, discovery, inline_error: "pdfft_same_target_failed" };
  } catch (directError) {
    if (directOnly) throw Object.assign(directError, { pii, pdfft_url: pdfftUrl, discovery });
    try {
      const captured = await openPdfftAndCapturePdfBody({ port, pdfftUrl, pii, destPath, waitMs, debug });
      return { ...captured, pii, pdfft_url: pdfftUrl, discovery, direct_error: directError.message };
    } catch (inlineError) {
      throw Object.assign(inlineError, {
        pii,
        pdfft_url: pdfftUrl,
        discovery,
        direct_error: directError.message,
      });
    }
  } finally {
    if (!keepTarget && discovery.targetId) await closeTarget(port, discovery.targetId);
  }
}

async function saveScienceDirectPdfLegacyFallback({ port, item, destPath, waitMs, keepTarget, debug }) {
  const pii = extractScienceDirectPii(item.article_url);
  if (!pii) throw new Error("not_sciencedirect_article");
  const pdfftUrl = scienceDirectPdfftUrl(item, pii);
  try {
    return await saveScienceDirectPdfViaPdfftViewer({ port, item, destPath, waitMs });
  } catch (viewerError) {
    if (!debug) throw Object.assign(viewerError, { pii, pdfft_url: pdfftUrl });
  }

  try {
    const captured = await openPdfftAndCapturePdfBody({ port, pdfftUrl, pii, destPath, waitMs, debug });
    return { ...captured, pii, pdfft_url: pdfftUrl, viewer_error: "pdfft_viewer_failed" };
  } catch (inlineError) {
    if (!debug) throw Object.assign(inlineError, { pii, pdfft_url: pdfftUrl });
  }

  const discovery = await openPdfftAndFindSignedUrl({ port, pdfftUrl, pii, waitMs, debug });
  if (!discovery.signedUrl) {
    throw Object.assign(new Error("signed_sciencedirect_pdf_not_found"), { discovery, pii, pdfft_url: pdfftUrl });
  }

  try {
    const result = await downloadSignedPdfDirect({ signedUrl: discovery.signedUrl, destPath, referer: pdfftUrl });
    return { ...result, pii, pdfft_url: pdfftUrl, discovery, inline_error: "pdfft_same_target_failed" };
  } catch (directError) {
    try {
      const fallback = await downloadSignedPdfViaBrowserDownload({ port, signedUrl: discovery.signedUrl, destPath, waitMs });
      return { ...fallback, pii, pdfft_url: pdfftUrl, discovery, direct_error: directError.message, inline_error: "pdfft_same_target_failed" };
    } catch (downloadError) {
      try {
        const cdpFallback = await downloadSignedPdfViaCdpBody({ port, signedUrl: discovery.signedUrl, destPath, waitMs });
        return {
          ...cdpFallback,
          pii,
          pdfft_url: pdfftUrl,
          discovery,
          inline_error: "pdfft_same_target_failed",
          direct_error: directError.message,
          browser_download_error: downloadError.message,
        };
      } catch (cdpError) {
        throw Object.assign(cdpError, {
          pii,
          pdfft_url: pdfftUrl,
          discovery,
          inline_error: "pdfft_same_target_failed",
          direct_error: directError.message,
          browser_download_error: downloadError.message,
        });
      }
    }
  }
}

async function discoverScienceDirectPdf({ port, item, waitMs, keepTarget, debug }) {
  const pii = extractScienceDirectPii(item.article_url);
  if (!pii) throw new Error("not_sciencedirect_article");
  const pdfftUrl = scienceDirectPdfftUrl(item, pii);
  const discovery = await openPdfftAndFindSignedUrl({ port, pdfftUrl, pii, waitMs, debug });
  if (!keepTarget && discovery.targetId) await closeTarget(port, discovery.targetId);
  return { pii, pdfft_url: pdfftUrl, discovery };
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
if (args.limit > 0) manifest = manifest.slice(0, args.limit);

const results = [];
for (const item of manifest) {
  const slug = item.slug || sanitizeFilePart(item.title);
  const paperRoot = path.join(libraryRoot, String(item.year), journalSafe(item.journal), slug);
  const destPath = path.join(paperRoot, `${slug}${args.suffix}`);
  fs.mkdirSync(paperRoot, { recursive: true });
  try {
    if (args.discoverOnly) {
      const discovery = await discoverScienceDirectPdf({
        port: args.port,
        item,
        waitMs: args.waitMs,
        keepTarget: args.keepTarget,
        debug: args.debug,
      });
      results.push({ journal: item.journal, title: item.title, slug, ok: Boolean(discovery.discovery?.signedUrl), output: destPath, ...discovery });
      continue;
    }
    const validation = await saveScienceDirectPdf({
      port: args.port,
      item,
      destPath,
      waitMs: args.waitMs,
      keepTarget: args.keepTarget,
      debug: args.debug,
      directOnly: args.directOnly,
    });
    results.push({ journal: item.journal, title: item.title, slug, ok: true, output: destPath, ...validation });
  } catch (error) {
    results.push({
      journal: item.journal,
      title: item.title,
      slug,
      ok: false,
      output: destPath,
      error: error.message,
      pii: error.pii || extractScienceDirectPii(item.article_url),
      pdfft_url: error.pdfft_url || scienceDirectPdfftUrl(item, extractScienceDirectPii(item.article_url)),
      discovery: error.discovery || null,
      viewer_error: error.viewer_error || "",
      inline_error: error.inline_error || "",
      direct_error: error.direct_error || "",
      direct_only: args.directOnly,
      browser_download_error: error.browser_download_error || "",
    });
  }
}

const summaryPath = path.join(libraryRoot, `sciencedirect_pdf_download_summary_${Date.now()}.json`);
writeJson(summaryPath, results);
console.log(JSON.stringify({ summary: summaryPath, results }, null, 2));
