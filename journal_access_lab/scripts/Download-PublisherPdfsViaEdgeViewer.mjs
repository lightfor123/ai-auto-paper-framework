import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error(
    [
      "Usage:",
      "  node scripts/Download-PublisherPdfsViaEdgeViewer.mjs --manifest <manifest.json> --library-root <assetRoot> --port <cdpPort>",
      "",
      "Notes:",
      "  - Edge must be running direct with --no-proxy-server so IP-authenticated access is preserved.",
      "  - The script derives publisher-specific PDF URLs, captures PDF response bodies through CDP,",
      "    and falls back to Edge PDF viewer Ctrl+S when response-body capture is not usable.",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const args = {
    manifest: "",
    libraryRoot: "",
    port: Number(process.env.CDP_PORT || 9335),
    suffix: ".script.pdf",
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

function resolveUrl(baseUrl, candidate) {
  if (!candidate) return "";
  const cleaned = String(candidate)
    .replace(/\\u002F/g, "/")
    .replace(/\\\//g, "/")
    .replace(/&amp;/g, "&")
    .trim();
  try {
    return new URL(cleaned, baseUrl).toString();
  } catch {
    return "";
  }
}

function readSnapshotHtml(libraryRoot, item) {
  const slug = item.slug || sanitizeFilePart(item.title);
  const htmlPath = path.join(libraryRoot, String(item.year), journalSafe(item.journal), slug, "page_snapshot.html");
  if (!fs.existsSync(htmlPath)) return "";
  return fs.readFileSync(htmlPath, "utf8");
}

function derivePdfCandidates(item, html = "") {
  const articleUrl = String(item.article_url || "").trim();
  const explicit = String(item.pdf_url || "").trim();
  const candidates = [];
  const scienceDirectArticlePii = extractScienceDirectPii(articleUrl);
  const add = (url, reason) => {
    const resolved = resolveUrl(articleUrl, url);
    if (!resolved) return;
    if (candidates.some((entry) => entry.url === resolved)) return;
    candidates.push({ url: resolved, reason });
  };

  if (explicit) add(explicit, "manifest_pdf_url");

  const url = articleUrl;
  const lower = url.toLowerCase();
  const doiMatch = url.match(/\/doi\/(?:full|abs|epdf|pdf)\/(.+)$/i);
  if (doiMatch) {
    const doi = doiMatch[1].split(/[?#]/)[0];
    const origin = new URL(url).origin;
    add(`${origin}/doi/pdf/${doi}?download=true`, "doi_pdf_download_true");
    add(`${origin}/doi/pdf/${doi}`, "doi_pdf");
    add(`${origin}/doi/epdf/${doi}`, "doi_epdf");
  }

  const scienceDirectMatch = url.match(/sciencedirect\.com\/science\/article\/pii\/([^/?#]+)/i);
  if (scienceDirectMatch) {
    const pii = scienceDirectMatch[1];
    add(`https://www.sciencedirect.com/science/article/pii/${pii}/pdfft`, "sciencedirect_pdfft");
  }

  if (lower.includes("pubs.acs.org/doi/")) {
    const doi = url.replace(/^.*\/doi\/(?:full\/)?/i, "").split(/[?#]/)[0];
    add(`https://pubs.acs.org/doi/pdf/${doi}`, "acs_doi_pdf");
  }

  const patterns = [
    { re: /<meta[^>]+name=["']citation_pdf_url["'][^>]+content=["']([^"']+)["']/gi, reason: "citation_pdf_url" },
    { re: /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']citation_pdf_url["']/gi, reason: "citation_pdf_url" },
    { re: /"pdfUrl"\s*:\s*"([^"]+)"/gi, reason: "json_pdfUrl" },
    { re: /href=["']([^"']*\/doi\/(?:pdf|epdf)\/[^"']+)["']/gi, reason: "html_doi_pdf_link" },
    { re: /href=["']([^"']*\/science\/article\/pii\/[^"']*\/pdfft[^"']*)["']/gi, reason: "html_sciencedirect_pdfft" },
    { re: /href=["']([^"']*\.pdf(?:\?[^"']*)?)["']/gi, reason: "html_pdf_link" },
  ];
  for (const { re, reason } of patterns) {
    for (const match of html.matchAll(re)) {
      add(match[1], reason);
    }
  }

  // Prefer main-article PDF links over supplementary/reference PDFs.
  const articleOrigin = articleUrl ? new URL(articleUrl).origin : "";
  return candidates
    .filter((candidate) => {
      const url = candidate.url.toLowerCase();
      const sameOrigin = articleOrigin && candidate.url.startsWith(articleOrigin);
      const candidatePii = extractScienceDirectPii(candidate.url);
      const isMainPublisherPath =
        /\/doi\/(?:pdf|epdf)\//i.test(candidate.url) ||
        /\/science\/article\/pii\/[^/]+\/pdfft/i.test(candidate.url);
      if (scienceDirectArticlePii && candidatePii && candidatePii.toLowerCase() !== scienceDirectArticlePii.toLowerCase()) {
        return false;
      }
      if (scienceDirectArticlePii && /pdf\.sciencedirectassets\.com/i.test(candidate.url) && !candidate.url.toLowerCase().includes(scienceDirectArticlePii.toLowerCase())) {
        return false;
      }
      if (candidate.reason === "html_pdf_link" && !sameOrigin) return false;
      if (url.includes("scholar.google") || url.includes("downloadcitation")) return false;
      return sameOrigin || isMainPublisherPath || candidate.reason === "manifest_pdf_url";
    })
    .sort((a, b) => candidateScore(b) - candidateScore(a));
}

function extractScienceDirectPii(value) {
  const text = String(value || "");
  const articleMatch = text.match(/sciencedirect\.com\/science\/article\/pii\/([^/?#]+)/i);
  if (articleMatch) return articleMatch[1];
  const pdfAssetMatch = text.match(/1-s2\.0-([A-Z0-9]+)-main\.pdf/i) || text.match(/\/1-s2\.0-([A-Z0-9]+)\/main\.pdf/i);
  return pdfAssetMatch ? pdfAssetMatch[1] : "";
}

function candidateScore(candidate) {
  const url = candidate.url.toLowerCase();
  let score = 0;
  if (url.includes("/doi/pdf/")) score += 100;
  if (url.includes("/doi/epdf/")) score += 80;
  if (url.includes("/pdfft")) score += 100;
  if (url.includes("download=true")) score += 20;
  if (url.includes("suppl") || url.includes("supplement") || url.includes("sapp")) score -= 80;
  if (url.includes("scholar.google") || url.includes("downloadcitation")) score -= 200;
  if (candidate.reason.includes("citation")) score += 10;
  return score;
}

function withTimeout(promise, timeoutMs, label) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timeout_${label}`)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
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
    } else if (payload.method) {
      events.push(payload);
      if (events.length > 800) events.shift();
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

function parseContentRange(value) {
  const match = String(value || "").match(/bytes\s+\d+-\d+\/(\d+)/i);
  return match ? Number(match[1]) : 0;
}

async function savePdfViaBrowserRangeFetch({ port, articleUrl, pdfUrl, destPath, waitMs }) {
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  const pdfOrigin = new URL(pdfUrl).origin;
  const contextUrl = articleUrl && new URL(articleUrl).origin === pdfOrigin ? articleUrl : `${pdfOrigin}/`;
  const chunkSize = 512 * 1024;

  async function browserFetchRange(start, end) {
    const expression = `
      (async () => {
        const controller = new AbortController();
        setTimeout(() => controller.abort(), ${Math.max(waitMs * 3, 15000)});
        try {
          const res = await fetch(${JSON.stringify(pdfUrl)}, {
            credentials: "include",
            redirect: "follow",
            headers: { Range: "bytes=${start}-${end}" },
            signal: controller.signal
          });
          const buf = await res.arrayBuffer();
          const bytes = new Uint8Array(buf);
          let binary = "";
          const chunk = 0x8000;
          for (let i = 0; i < bytes.length; i += chunk) {
            binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
          }
          return {
            ok: true,
            status: res.status,
            contentType: res.headers.get("content-type") || "",
            contentLength: res.headers.get("content-length") || "",
            contentRange: res.headers.get("content-range") || "",
            finalUrl: res.url,
            bytes: bytes.length,
            base64: btoa(binary)
          };
        } catch (error) {
          return { ok: false, error: String(error && error.message || error) };
        }
      })()
    `;
    const result = await rpc("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    return result?.result?.result?.value || {};
  }

  try {
    await rpc("Page.enable");
    await rpc("Runtime.enable");
    await rpc("Page.navigate", { url: contextUrl });
    await new Promise((resolve) => setTimeout(resolve, Math.min(waitMs, 5000)));

    const probe = await browserFetchRange(0, 0);
    if (!probe.ok) throw new Error(`range_probe_failed:${probe.error || ""}`);
    const total = parseContentRange(probe.contentRange) || Number(probe.contentLength || 0);
    const contentType = String(probe.contentType || "").toLowerCase();
    if (!contentType.includes("pdf")) throw new Error(`range_probe_not_pdf:${probe.status}:${probe.contentType}`);
    if (!total || total > 80 * 1024 * 1024) throw new Error(`range_probe_bad_size:${total || 0}`);

    const tmpPath = `${destPath}.range.tmp`;
    fs.rmSync(tmpPath, { force: true });
    const chunks = [];
    for (let start = 0; start < total; start += chunkSize) {
      const end = Math.min(total - 1, start + chunkSize - 1);
      const part = await browserFetchRange(start, end);
      if (!part.ok) throw new Error(`range_chunk_failed:${start}-${end}:${part.error || ""}`);
      const partType = String(part.contentType || "").toLowerCase();
      if (!partType.includes("pdf")) throw new Error(`range_chunk_not_pdf:${start}-${end}:${part.status}:${part.contentType}`);
      const buffer = Buffer.from(part.base64 || "", "base64");
      if (!buffer.length) throw new Error(`range_chunk_empty:${start}-${end}`);
      chunks.push(buffer);
    }

    fs.writeFileSync(tmpPath, Buffer.concat(chunks));
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_browser_range:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return {
      ...validatePdf(destPath),
      method: "browser_range_fetch",
      source: pdfUrl,
      context: contextUrl,
      contentType: probe.contentType,
      finalUrl: probe.finalUrl,
      rangeBytes: total,
    };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function savePdfViaFetchResponse({ port, pdfUrl, destPath, waitMs }) {
  const target = await getJson(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  const parsed = new URL(pdfUrl);
  const urlPattern = `${parsed.origin}${parsed.pathname}*`;
  try {
    await rpc("Page.enable");
    await rpc("Network.enable", {
      maxTotalBufferSize: 120 * 1024 * 1024,
      maxResourceBufferSize: 120 * 1024 * 1024,
    });
    await rpc("Fetch.enable", {
      patterns: [
        {
          urlPattern,
          requestStage: "Response",
        },
      ],
    });
    await rpc("Network.setCacheDisabled", { cacheDisabled: true });

    const pausedPromise = rpc.waitForEvent((payload) => {
      if (payload.method !== "Fetch.requestPaused") return false;
      const params = payload.params || {};
      const responseHeaders = params.responseHeaders || [];
      const contentType = responseHeaders
        .map((header) => `${header.name || ""}: ${header.value || ""}`)
        .join("\n")
        .toLowerCase();
      const responseUrl = String(params.request?.url || "");
      const samePath = responseUrl.split(/[?#]/)[0] === String(pdfUrl).split(/[?#]/)[0];
      const likelyPdf = contentType.includes("pdf") || /\/doi\/(?:pdf|epdf)\//i.test(responseUrl) || /\/pdfft/i.test(responseUrl);
      return Boolean(params.responseStatusCode) && samePath && likelyPdf;
    }, Math.max(waitMs * 5, 45000), "fetch_pdf_response");

    try {
      await rpc("Page.navigate", { url: pdfUrl });
    } catch (error) {
      if (!String(error.message || "").includes("net::ERR_ABORTED")) throw error;
    }

    const paused = await pausedPromise;
    const requestId = paused.params?.requestId;
    const status = paused.params?.responseStatusCode || "";
    if (status && status >= 400) {
      try {
        await rpc("Fetch.continueRequest", { requestId });
      } catch {}
      throw new Error(`fetch_pdf_http_${status}`);
    }

    const bodyResult = await rpc("Fetch.getResponseBody", { requestId });
    const body = bodyResult?.result?.body || "";
    const buffer = bodyResult?.result?.base64Encoded ? Buffer.from(body, "base64") : Buffer.from(body, "latin1");
    try {
      await rpc("Fetch.continueRequest", { requestId });
    } catch {}
    if (!buffer.length) throw new Error("empty_pdf_body");
    const tmpPath = `${destPath}.fetch.tmp`;
    fs.writeFileSync(tmpPath, buffer);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_fetch:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return {
      ...validatePdf(destPath),
      method: "fetch_response_body",
      source: paused.params?.request?.url || pdfUrl,
      status,
      urlPattern,
    };
  } finally {
    try {
      await rpc("Fetch.disable");
    } catch {}
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function savePdfViaNetwork({ port, pdfUrl, destPath, waitMs }) {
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
      const params = payload.params || {};
      const response = params.response || {};
      const contentType = String(response.mimeType || response.headers?.["content-type"] || response.headers?.["Content-Type"] || "").toLowerCase();
      const responseUrl = String(response.url || "");
      const sameUrl = responseUrl.split("#")[0] === String(pdfUrl).split("#")[0];
      const likelyPdf = contentType.includes("pdf") || /\/doi\/(?:pdf|epdf)\//i.test(responseUrl) || /\/pdfft/i.test(responseUrl);
      return (sameUrl && (likelyPdf || params.type === "Document")) || contentType.includes("pdf");
    }, Math.max(waitMs * 3, 30000), "pdf_response");

    await rpc("Page.navigate", { url: pdfUrl });
    const responseEvent = await responsePromise;
    const response = responseEvent.params?.response || {};
    if (response.status && response.status >= 400) throw new Error(`pdf_http_${response.status}`);
    const requestId = responseEvent.params?.requestId;
    await rpc.waitForEvent(
      (payload) => payload.method === "Network.loadingFinished" && payload.params?.requestId === requestId,
      Math.max(waitMs * 5, 60000),
      "pdf_loading_finished",
    );
    const bodyResult = await rpc("Network.getResponseBody", { requestId });
    const body = bodyResult?.result?.body || "";
    const buffer = bodyResult?.result?.base64Encoded ? Buffer.from(body, "base64") : Buffer.from(body, "latin1");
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
    return { ...validation, method: "network_response_body", source: pdfUrl, status: response.status, mimeType: response.mimeType || "" };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
  }
}

async function savePdfViaBrowserDownload({ port, pdfUrl, destPath, waitMs, keepTemp }) {
  const tmpDir = path.join(path.dirname(destPath), "_edge_pdf_download_tmp");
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
      await rpc("Page.navigate", { url: pdfUrl });
    } catch (error) {
      // Download navigations can abort the renderer navigation while still
      // creating a valid browser download.
      if (!String(error.message || "").includes("net::ERR_ABORTED")) throw error;
    }
    const downloaded = await waitForStablePdfDownload(tmpDir, beforeFiles, Math.max(waitMs * 8, 45000));
    if (!downloaded) throw new Error(`download_not_found:${fs.readdirSync(tmpDir).join(",")}`);
    const tmpPath = `${destPath}.download.tmp`;
    fs.copyFileSync(downloaded, tmpPath);
    const validation = validatePdf(tmpPath);
    if (!validation.ok) {
      fs.rmSync(tmpPath, { force: true });
      throw new Error(`invalid_pdf_from_download:${validation.header}`);
    }
    fs.copyFileSync(tmpPath, destPath);
    fs.rmSync(tmpPath, { force: true });
    return { ...validatePdf(destPath), method: "edge_browser_download", source: downloaded };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
    if (!keepTemp) fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp }) {
  const tmpDir = path.join(path.dirname(destPath), "_edge_pdf_download_tmp");
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  const beforeFiles = new Set(fs.readdirSync(tmpDir));
  const target = await getJson(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(pdfUrl)}`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  try {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
    await rpc("Page.enable");
    await rpc("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: tmpDir, eventsEnabled: true });
    await rpc("Runtime.evaluate", { expression: "window.focus()" });
    let downloaded = "";
    for (let attempt = 0; attempt < 5 && !downloaded; attempt += 1) {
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
    return { ...validatePdf(destPath), method: "edge_pdf_viewer_ctrl_s", source: downloaded };
  } finally {
    ws.close();
    await closeTarget(port, target.id);
    if (!keepTemp) fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function savePdf({ port, articleUrl, pdfUrl, destPath, waitMs, method, keepTemp }) {
  if (method === "range") {
    return withTimeout(
      savePdfViaBrowserRangeFetch({ port, articleUrl, pdfUrl, destPath, waitMs }),
      Math.max(waitMs * 10, 90000),
      "range_pdf_attempt",
    );
  }
  if (method === "fetch") {
    return withTimeout(
      savePdfViaFetchResponse({ port, pdfUrl, destPath, waitMs }),
      Math.max(waitMs * 7, 45000),
      "fetch_pdf_attempt",
    );
  }
  if (method === "download") {
    return withTimeout(
      savePdfViaBrowserDownload({ port, pdfUrl, destPath, waitMs, keepTemp }),
      Math.max(waitMs * 7, 45000),
      "download_pdf_attempt",
    );
  }
  if (method === "network") {
    return withTimeout(
      savePdfViaNetwork({ port, pdfUrl, destPath, waitMs }),
      Math.max(waitMs * 7, 45000),
      "network_pdf_attempt",
    );
  }
  if (method === "viewer") {
    return withTimeout(
      savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp }),
      Math.max(waitMs * 7, 45000),
      "viewer_pdf_attempt",
    );
  }
  try {
    return await withTimeout(
      savePdfViaBrowserRangeFetch({ port, articleUrl, pdfUrl, destPath, waitMs }),
      Math.max(waitMs * 10, 90000),
      "range_pdf_attempt",
    );
  } catch (rangeError) {
    try {
      return await withTimeout(
        savePdfViaFetchResponse({ port, pdfUrl, destPath, waitMs }),
        Math.max(waitMs * 7, 45000),
        "fetch_pdf_attempt",
      );
    } catch (fetchError) {
      try {
        return await withTimeout(
          savePdfViaBrowserDownload({ port, pdfUrl, destPath, waitMs, keepTemp }),
          Math.max(waitMs * 7, 45000),
          "download_pdf_attempt",
        );
      } catch (downloadError) {
        try {
          return await withTimeout(
            savePdfViaNetwork({ port, pdfUrl, destPath, waitMs }),
            Math.max(waitMs * 7, 45000),
            "network_pdf_attempt",
          );
        } catch (networkError) {
          const fallback = await withTimeout(
            savePdfViaViewer({ port, pdfUrl, destPath, waitMs, keepTemp }),
            Math.max(waitMs * 7, 45000),
            "viewer_pdf_attempt",
          );
          return {
            ...fallback,
            fallback_reason: `range=${rangeError.message}; fetch=${fetchError.message}; download=${downloadError.message}; network=${networkError.message}`,
          };
        }
      }
    }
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
if (args.limit > 0) manifest = manifest.slice(0, args.limit);

const results = [];
for (const item of manifest) {
  const slug = item.slug || sanitizeFilePart(item.title);
  const paperRoot = path.join(libraryRoot, String(item.year), journalSafe(item.journal), slug);
  const destPath = path.join(paperRoot, `${slug}${args.suffix}`);
  const html = readSnapshotHtml(libraryRoot, item);
  const candidates = derivePdfCandidates(item, html);
  const attempts = [];
  let finalResult = null;
  fs.mkdirSync(paperRoot, { recursive: true });

  for (const candidate of candidates.slice(0, 5)) {
    try {
      const validation = await withTimeout(
        savePdf({
          port: args.port,
          articleUrl: item.article_url,
          pdfUrl: candidate.url,
          destPath,
          waitMs: args.waitMs,
          method: args.method,
          keepTemp: args.keepTemp,
        }),
        Math.max(args.waitMs * 12, 60000),
        "candidate_pdf_attempt",
      );
      attempts.push({ ...candidate, ok: true, ...validation });
      finalResult = { ...validation, pdf_url: candidate.url, candidate_reason: candidate.reason };
      break;
    } catch (error) {
      attempts.push({ ...candidate, ok: false, error: error.message });
    }
  }

  const result = {
    journal: item.journal,
    title: item.title,
    slug,
    output: destPath,
    ok: Boolean(finalResult?.ok),
    candidates,
    attempts,
    ...(finalResult || {}),
  };
  results.push(result);
}

const summaryPath = path.join(libraryRoot, `publisher_pdf_viewer_download_summary_${Date.now()}.json`);
writeJson(summaryPath, results);
console.log(JSON.stringify({ summary: summaryPath, results }, null, 2));
