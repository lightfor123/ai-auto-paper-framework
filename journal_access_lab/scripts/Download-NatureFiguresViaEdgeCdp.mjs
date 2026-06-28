import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error(
    [
      "Usage:",
      "  node scripts/Download-NatureFiguresViaEdgeCdp.mjs --manifest <manifest.json> --library-root <assetRoot> --port <cdpPort>",
      "",
      "Notes:",
      "  - Edge must be running direct, for example with --no-proxy-server, so IP-authenticated access is preserved.",
      "  - The script parses Nature/Springer figure URLs, probes full/lw1200/lw685 variants,",
      "    downloads every candidate through Edge CDP, then saves the largest valid image by pixel area.",
    ].join("\n"),
  );
}

function parseArgs(argv) {
  const args = {
    manifest: "",
    libraryRoot: "",
    port: Number(process.env.CDP_PORT || 9334),
    outputDirName: "figures_highres",
    overwrite: false,
    onlySlug: "",
    keepCandidates: false,
    debug: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--manifest") args.manifest = argv[++i] || "";
    else if (arg === "--library-root") args.libraryRoot = argv[++i] || "";
    else if (arg === "--port") args.port = Number(argv[++i] || args.port);
    else if (arg === "--output-dir-name") args.outputDirName = argv[++i] || args.outputDirName;
    else if (arg === "--only-slug") args.onlySlug = argv[++i] || "";
    else if (arg === "--overwrite") args.overwrite = true;
    else if (arg === "--keep-candidates") args.keepCandidates = true;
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
      if (events.length > 1000) events.shift();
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

  rpc.clearEvents = function clearEvents() {
    events.length = 0;
  };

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

function normalizeUrl(url) {
  return String(url || "").replace(/&amp;/g, "&").trim();
}

function baseUrl(url) {
  return normalizeUrl(url).split("#")[0].split("?")[0];
}

function mediaPrefix(url) {
  const match = normalizeUrl(url).match(/media\.springernature\.com\/([^/]+)\//i);
  return match ? match[1] : "";
}

function candidateRank(url) {
  const prefix = mediaPrefix(url).toLowerCase();
  if (prefix === "full") return 4;
  if (prefix === "lw1200") return 3;
  if (prefix === "m685") return 2;
  if (prefix === "lw685") return 1;
  return 0;
}

function deriveSpringerVariants(url) {
  const clean = normalizeUrl(url);
  if (!clean) return [];
  const out = new Set([clean]);
  const match = clean.match(/^(https:\/\/media\.springernature\.com\/)([^/]+)(\/springer-static\/.+)$/i);
  if (match) {
    for (const variant of ["full", "lw1200", "lw685", "m685"]) {
      out.add(`${match[1]}${variant}${match[3]}`);
    }
  }
  return Array.from(out);
}

function getFigNumberFromText(value) {
  const text = String(value || "");
  const altMatch = text.match(/\bFig\.?\s*(\d+)/i);
  if (altMatch) return Number(altMatch[1]);
  const urlMatch = text.match(/_Fig(\d+)_HTML/i);
  if (urlMatch) return Number(urlMatch[1]);
  return 0;
}

function extractMediaUrlsFromHtml(html) {
  const matches = html.match(/https:\/\/media\.springernature\.com\/[^"'<> )]+/g) || [];
  return Array.from(new Set(matches.map(normalizeUrl)));
}

function ownArticleTokens(item) {
  const tokens = new Set();
  const doi = String(item.doi || "").trim();
  const articleUrl = String(item.article_url || "").trim();
  const articleIdMatch = articleUrl.match(/\/articles\/([^/?#]+)/i) || doi.match(/\/(s\d+-\d+-\d+-[a-z0-9]+)$/i);
  if (doi) {
    tokens.add(doi);
    tokens.add(encodeURIComponent(doi));
    tokens.add(doi.replace(/\//g, "%2F"));
  }
  if (articleIdMatch) {
    tokens.add(articleIdMatch[1]);
  }
  return Array.from(tokens).filter(Boolean);
}

function isOwnArticleFigureUrl(url, tokens) {
  const clean = normalizeUrl(url);
  if (!/\/MediaObjects\/.+_Fig\d+_HTML\./i.test(clean)) return false;
  return tokens.some((token) => clean.includes(token));
}

function extractFigureCandidates(paperRoot, item) {
  const manifestPath = path.join(paperRoot, "image_manifest.json");
  const htmlPath = path.join(paperRoot, "page_snapshot.html");
  const manifest = fs.existsSync(manifestPath) ? readJson(manifestPath) : [];
  const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, "utf8").replace(/^\uFEFF/, "") : "";
  const htmlMediaUrls = extractMediaUrlsFromHtml(html);
  const tokens = ownArticleTokens(item);
  const figures = new Map();

  function ensureFigure(figNumber, alt = "") {
    if (!figNumber) return null;
    if (!figures.has(figNumber)) {
      figures.set(figNumber, {
        figNumber,
        label: `Fig. ${figNumber}`,
        alt: alt || `Fig. ${figNumber}`,
        candidates: new Set(),
      });
    }
    const fig = figures.get(figNumber);
    if (alt && (!fig.alt || fig.alt === fig.label)) fig.alt = alt;
    return fig;
  }

  for (const item of manifest) {
    const src = normalizeUrl(item.preferred_src || item.src || "");
    const alt = String(item.alt || "");
    if (!/^Fig\.?\s*\d+/i.test(alt) && !isOwnArticleFigureUrl(src, tokens)) continue;
    const figNumber = getFigNumberFromText(`${alt} ${src}`);
    if (!figNumber || !isOwnArticleFigureUrl(src, tokens)) continue;
    const fig = ensureFigure(figNumber, alt);
    for (const candidate of deriveSpringerVariants(src)) {
      if (isOwnArticleFigureUrl(candidate, tokens)) fig.candidates.add(candidate);
    }
  }

  for (const url of htmlMediaUrls) {
    if (!isOwnArticleFigureUrl(url, tokens)) continue;
    const figNumber = getFigNumberFromText(url);
    const fig = ensureFigure(figNumber);
    for (const candidate of deriveSpringerVariants(url)) {
      if (isOwnArticleFigureUrl(candidate, tokens)) fig.candidates.add(candidate);
    }
  }

  return Array.from(figures.values())
    .sort((a, b) => a.figNumber - b.figNumber)
    .map((fig) => ({
      ...fig,
      candidates: Array.from(fig.candidates).sort((a, b) => candidateRank(b) - candidateRank(a)),
    }));
}

function parsePngDimensions(bytes) {
  if (bytes.length < 24) return null;
  if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") return null;
  return {
    type: "png",
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function parseGifDimensions(bytes) {
  if (bytes.length < 10) return null;
  const header = bytes.subarray(0, 6).toString("ascii");
  if (header !== "GIF87a" && header !== "GIF89a") return null;
  return {
    type: "gif",
    width: bytes.readUInt16LE(6),
    height: bytes.readUInt16LE(8),
  };
}

function parseJpegDimensions(bytes) {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (length < 2) return null;
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      return {
        type: "jpeg",
        width: bytes.readUInt16BE(offset + 7),
        height: bytes.readUInt16BE(offset + 5),
      };
    }
    offset += 2 + length;
  }
  return null;
}

function parseImageInfo(bytes) {
  const info = parsePngDimensions(bytes) || parseJpegDimensions(bytes) || parseGifDimensions(bytes);
  if (!info) {
    return {
      ok: false,
      type: "unknown",
      width: 0,
      height: 0,
      pixels: 0,
      header: bytes.subarray(0, 12).toString("hex"),
    };
  }
  const pixels = info.width * info.height;
  return {
    ok: pixels > 0,
    ...info,
    pixels,
    header: bytes.subarray(0, 12).toString("hex"),
  };
}

function extensionForType(type) {
  if (type === "jpeg") return ".jpg";
  if (type === "gif") return ".gif";
  return ".png";
}

async function downloadImageViaEdge({ rpc, url, timeoutMs = 60000 }) {
  const clean = normalizeUrl(url);
  const urlBase = baseUrl(clean);
  const navUrl = `${clean}${clean.includes("?") ? "&" : "?"}codex_fig_download=${Date.now()}_${Math.random()
    .toString(16)
    .slice(2)}`;

  rpc.clearEvents();
  const responsePromise = rpc.waitForEvent((payload) => {
    if (payload.method !== "Network.responseReceived") return false;
    const response = payload.params?.response || {};
    const responseBase = baseUrl(response.url || "");
    const mime = String(response.mimeType || response.headers?.["content-type"] || response.headers?.["Content-Type"] || "").toLowerCase();
    return responseBase === urlBase && mime.includes("image");
  }, timeoutMs, "image_response");

  await rpc("Page.navigate", { url: navUrl });
  const responseEvent = await responsePromise;
  const requestId = responseEvent.params?.requestId;
  if (!requestId) throw new Error("missing_image_request_id");

  await rpc.waitForEvent(
    (payload) =>
      payload.method === "Network.loadingFinished" &&
      payload.params?.requestId === requestId,
    timeoutMs,
    "image_loading_finished",
  );

  const bodyResult = await rpc("Network.getResponseBody", { requestId });
  const body = bodyResult?.result?.body || "";
  const bytes = bodyResult?.result?.base64Encoded
    ? Buffer.from(body, "base64")
    : Buffer.from(body, "latin1");
  const info = parseImageInfo(bytes);
  return {
    url: clean,
    status: responseEvent.params?.response?.status,
    mimeType: responseEvent.params?.response?.mimeType || "",
    bytes,
    ...info,
  };
}

async function processFigure({ rpc, figure, outputDir, overwrite, keepCandidates }) {
  const existingPattern = new RegExp(`^fig${String(figure.figNumber).padStart(2, "0")}_highres\\.(png|jpe?g|gif)$`, "i");
  const existingFile = fs.existsSync(outputDir)
    ? fs.readdirSync(outputDir).find((file) => existingPattern.test(file))
    : "";
  if (existingFile && !overwrite) {
    const outputPath = path.join(outputDir, existingFile);
    const bytes = fs.readFileSync(outputPath);
    const info = parseImageInfo(bytes);
    if (info.ok) {
      return {
        figNumber: figure.figNumber,
        label: figure.label,
        alt: figure.alt,
        ok: true,
        output: outputPath,
        selected_url: "",
        selected_prefix: "existing",
        type: info.type,
        width: info.width,
        height: info.height,
        pixels: info.pixels,
        bytes: bytes.length,
        reused_existing: true,
        candidates: figure.candidates.map((url) => ({
          url,
          probed: false,
          reason: "existing_output_reused",
          rank: candidateRank(url),
        })),
      };
    }
  }

  const probes = [];
  for (const candidate of figure.candidates) {
    try {
      const result = await downloadImageViaEdge({ rpc, url: candidate });
      probes.push({
        url: candidate,
        status: result.status,
        ok: result.ok,
        type: result.type,
        width: result.width,
        height: result.height,
        pixels: result.pixels,
        bytes: result.bytes.length,
        rank: candidateRank(candidate),
        mimeType: result.mimeType,
        buffer: result.bytes,
      });
    } catch (error) {
      probes.push({
        url: candidate,
        ok: false,
        error: error.message,
        rank: candidateRank(candidate),
      });
    }
  }

  const valid = probes
    .filter((probe) => probe.ok)
    .sort((a, b) => {
      if (b.pixels !== a.pixels) return b.pixels - a.pixels;
      if (b.width !== a.width) return b.width - a.width;
      if (b.rank !== a.rank) return b.rank - a.rank;
      return b.bytes - a.bytes;
    });

  if (!valid.length) {
    return {
      figNumber: figure.figNumber,
      label: figure.label,
      alt: figure.alt,
      ok: false,
      error: "no_valid_image_candidate",
      candidates: probes.map(({ buffer, ...probe }) => probe),
    };
  }

  fs.mkdirSync(outputDir, { recursive: true });
  const best = valid[0];
  const ext = extensionForType(best.type);
  const fileName = `fig${String(figure.figNumber).padStart(2, "0")}_highres${ext}`;
  const outputPath = path.join(outputDir, fileName);
  if (!overwrite && fs.existsSync(outputPath)) {
    throw new Error(`output_exists:${outputPath}`);
  }
  fs.writeFileSync(outputPath, best.buffer);

  const candidateDir = path.join(outputDir, "_candidates", `fig${String(figure.figNumber).padStart(2, "0")}`);
  if (keepCandidates) {
    fs.mkdirSync(candidateDir, { recursive: true });
    for (const probe of probes.filter((item) => item.ok)) {
      const prefix = mediaPrefix(probe.url) || "candidate";
      fs.writeFileSync(path.join(candidateDir, `${prefix}${extensionForType(probe.type)}`), probe.buffer);
    }
  }

  return {
    figNumber: figure.figNumber,
    label: figure.label,
    alt: figure.alt,
    ok: true,
    output: outputPath,
    selected_url: best.url,
    selected_prefix: mediaPrefix(best.url),
    type: best.type,
    width: best.width,
    height: best.height,
    pixels: best.pixels,
    bytes: best.bytes,
    candidates: probes.map(({ buffer, ...probe }) => probe),
  };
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

const target = await getJson(
  `http://127.0.0.1:${args.port}/json/new?about:blank`,
  { method: "PUT" },
);
const ws = await connectWs(target.webSocketDebuggerUrl);
const rpc = createRpc(ws);
const results = [];

try {
  await rpc("Page.enable");
  await rpc("Network.enable", {
    maxTotalBufferSize: 100 * 1024 * 1024,
    maxResourceBufferSize: 100 * 1024 * 1024,
  });

  for (const item of manifest) {
    const slug = item.slug || sanitizeFilePart(item.title);
    const paperRoot = path.join(libraryRoot, String(item.year), journalSafe(item.journal), slug);
    const outputDir = path.join(paperRoot, args.outputDirName);
    const figures = extractFigureCandidates(paperRoot, item);
    const figureResults = [];

    for (const figure of figures) {
      try {
        figureResults.push(
          await processFigure({
            rpc,
            figure,
            outputDir,
            overwrite: args.overwrite,
            keepCandidates: args.keepCandidates,
          }),
        );
      } catch (error) {
        figureResults.push({
          figNumber: figure.figNumber,
          label: figure.label,
          alt: figure.alt,
          ok: false,
          error: error.message,
          candidates: figure.candidates,
        });
      }
    }

    const summaryPath = path.join(outputDir, "highres_figure_manifest.json");
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(summaryPath, JSON.stringify(figureResults, null, 2), "utf8");
    results.push({
      title: item.title,
      slug,
      paper_root: paperRoot,
      output_dir: outputDir,
      summary_path: summaryPath,
      figure_count: figures.length,
      ok_count: figureResults.filter((result) => result.ok).length,
      figures: figureResults,
    });
  }
} finally {
  ws.close();
  await closeTarget(args.port, target.id);
}

const batchSummaryPath = path.join(libraryRoot, `nature_highres_figure_download_summary_${Date.now()}.json`);
fs.writeFileSync(batchSummaryPath, JSON.stringify(results, null, 2), "utf8");
console.log(JSON.stringify({ summary: batchSummaryPath, results }, null, 2));
