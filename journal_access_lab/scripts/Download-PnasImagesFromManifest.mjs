import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

function usage() {
  console.error("Usage: node scripts/Download-PnasImagesFromManifest.mjs --image-manifest <image_manifest.json> --out-dir <dir> --article-url <url> --port <cdpPort> [--browser-exe <msedge.exe>] [--profile-dir <dir>]");
}

function parseArgs(argv) {
  const args = {
    imageManifest: "",
    outDir: "",
    articleUrl: "",
    port: Number(process.env.CDP_PORT || 9335),
    browserExe: "",
    profileDir: "",
    limit: 0,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--image-manifest") args.imageManifest = argv[++i] || "";
    else if (arg === "--out-dir") args.outDir = argv[++i] || "";
    else if (arg === "--article-url") args.articleUrl = argv[++i] || "";
    else if (arg === "--port") args.port = Number(argv[++i] || args.port);
    else if (arg === "--browser-exe") args.browserExe = argv[++i] || "";
    else if (arg === "--profile-dir") args.profileDir = argv[++i] || "";
    else if (arg === "--limit") args.limit = Number(argv[++i] || 0);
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

function normalizeUrl(baseUrl, value) {
  const raw = typeof value === "string" ? value : value?.url || value?.href || "";
  if (!raw) return "";
  try {
    return new URL(String(raw).replace(/&amp;/g, "&"), baseUrl).toString();
  } catch {
    return "";
  }
}

function pnasFigureCode(url) {
  const match = String(url || "").match(/\/assets\/images\/large\/(pnas\.[^/?#]+?fig\d+\.(?:jpe?g|png|gif|webp|tiff?))/i);
  return match ? match[1].toLowerCase() : "";
}

function candidateScore(url) {
  const lower = String(url || "").toLowerCase();
  let score = 0;
  if (/\/assets\/images\/large\//.test(lower)) score += 10000;
  if (/\.(?:jpe?g|png|webp|tiff?)(?:$|\?)/.test(lower)) score += 4000;
  if (/\/assets\/images\/medium\//.test(lower)) score -= 5000;
  if (/\/assets\/images\/small\//.test(lower)) score -= 9000;
  if (/cover|logo|altmetric|pb-assets|icons/.test(lower)) score -= 12000;
  return score + lower.length / 1000;
}

function chooseUrl(image, articleUrl) {
  const candidates = [];
  const add = (value) => {
    const url = normalizeUrl(articleUrl, value);
    if (!url) return;
    if (!/www\.pnas\.org/i.test(url)) return;
    if (!/\/assets\/images\/large\//i.test(url)) return;
    if (!pnasFigureCode(url)) return;
    candidates.push(url);
  };

  add(image.data_lg_src);
  add(image.preferred_src);
  add(image.src);
  for (const candidate of image.candidate_urls || []) add(candidate);
  for (const candidate of image.download_candidates || []) add(candidate);
  for (const candidate of image.srcset || []) add(candidate);

  candidates.sort((a, b) => candidateScore(b) - candidateScore(a));
  return candidates[0] || "";
}

function sanitize(value) {
  const cleaned = String(value || "image")
    .replace(/[\\/:*?"<>|]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned.slice(0, 72) || "image";
}

function extensionFromUrl(url) {
  try {
    return path.extname(new URL(url).pathname).toLowerCase() || ".bin";
  } catch {
    return ".bin";
  }
}

function imageDimensions(buffer) {
  if (buffer.length >= 24 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { type: "png", width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer.length >= 10 && buffer.subarray(0, 3).toString("ascii") === "GIF") {
    return { type: "gif", width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }
  if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (length < 2) break;
      if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
        return { type: "jpg", width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      offset += 2 + length;
    }
    return { type: "jpg", width: 0, height: 0 };
  }
  return { type: "unknown", width: 0, height: 0 };
}

async function getJson(url, opts = {}) {
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(`HTTP_${res.status}_${url}`);
  return res.json();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function testCdpReady(port) {
  try {
    await getJson(`http://127.0.0.1:${port}/json/version`);
    return true;
  } catch {
    return false;
  }
}

async function ensureBrowser(port, browserExe, profileDir) {
  if (await testCdpReady(port)) return null;
  if (!browserExe) return null;

  fs.mkdirSync(profileDir, { recursive: true });
  const child = spawn(
    browserExe,
    [
      `--remote-debugging-port=${port}`,
      "--remote-allow-origins=*",
      `--user-data-dir=${profileDir}`,
      "--profile-directory=Default",
      "--no-proxy-server",
      "--no-first-run",
      "--disable-background-networking",
      "--new-window",
      "about:blank",
    ],
    {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    },
  );
  child.unref();

  for (let attempt = 0; attempt < 20; attempt += 1) {
    await sleep(500);
    if (await testCdpReady(port)) return child;
  }
  throw new Error(`cdp_not_ready:${port}`);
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
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    }
  });
  return function rpc(method, params = {}, timeoutMs = defaultTimeoutMs) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (!pending.has(id)) return;
        pending.delete(id);
        reject(new Error(`timeout_rpc_${method}`));
      }, timeoutMs);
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
  };
}

async function closeTarget(port, targetId) {
  try {
    await fetch(`http://127.0.0.1:${port}/json/close/${targetId}`);
  } catch {}
}

async function createBrowserFetcher(port, articleUrl) {
  let target = await getJson(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(articleUrl)}`, { method: "PUT" });
  for (let attempt = 0; attempt < 20 && !target.webSocketDebuggerUrl; attempt += 1) {
    await sleep(300);
    try {
      const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
      target =
        targets.find((item) => item.id === target.id && item.type === "page" && item.webSocketDebuggerUrl) ||
        targets.find((item) => item.type === "page" && String(item.url || "").includes("pnas.org") && item.webSocketDebuggerUrl) ||
        target;
    } catch {
      // /json/new already returns a usable page websocket on Edge; /json/list can be flaky
      // while the browser is still finishing startup.
    }
  }
  if (!target.webSocketDebuggerUrl) throw new Error("page_target_websocket_not_ready");
  const ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  await sleep(1000);
  await rpc("Page.enable", {}, 60000);
  await rpc("Runtime.enable", {}, 60000);
  await new Promise((resolve) => setTimeout(resolve, 6000));
  return {
    async fetchBuffer(url) {
      const expression = `
        (async () => {
          const controller = new AbortController();
          setTimeout(() => controller.abort(), 30000);
          try {
            const res = await fetch(${JSON.stringify(url)}, {
              credentials: "include",
              redirect: "follow",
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
      const value = result?.result?.result?.value || {};
      if (!value.ok) throw new Error(`browser_fetch_failed:${value.error || ""}`);
      return {
        status: value.status,
        contentType: value.contentType,
        finalUrl: value.finalUrl,
        buffer: Buffer.from(value.base64 || "", "base64"),
      };
    },
    async close() {
      ws.close();
      await closeTarget(port, target.id);
    },
  };
}

async function downloadImage(url, outPath, articleUrl, browserFetcher) {
  let buffer = null;
  let status = 0;
  let source = "direct_fetch";
  try {
    const res = await fetch(url, {
      headers: {
        Referer: articleUrl,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0",
        Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      },
    });
    status = res.status;
    buffer = Buffer.from(await res.arrayBuffer());
  } catch {
    buffer = Buffer.alloc(0);
  }

  let dims = imageDimensions(buffer);
  if (status < 200 || status >= 400 || buffer.length < 512 || dims.type === "unknown") {
    const fetched = await browserFetcher.fetchBuffer(url);
    status = fetched.status;
    buffer = fetched.buffer;
    source = "browser_context_fetch";
    dims = imageDimensions(buffer);
  }

  if (status < 200 || status >= 400 || buffer.length < 512 || dims.type === "unknown") {
    throw new Error(`invalid_image:${status}:${buffer.length}:${dims.type}`);
  }
  fs.writeFileSync(outPath, buffer);
  return { status, bytes: buffer.length, source, ...dims };
}

const args = parseArgs(process.argv.slice(2));
if (!args.imageManifest || !args.outDir || !args.articleUrl) {
  usage();
  process.exit(1);
}

await ensureBrowser(args.port, args.browserExe, args.profileDir || path.join(process.cwd(), "browser_profiles", `pnas_edge_${args.port}`));

const images = readJson(path.resolve(args.imageManifest));
fs.mkdirSync(path.resolve(args.outDir), { recursive: true });

const chosen = new Map();
for (const image of images) {
  const url = chooseUrl(image, args.articleUrl);
  if (!url) continue;
  const code = pnasFigureCode(url);
  const prior = chosen.get(code);
  if (!prior || candidateScore(url) > candidateScore(prior.url)) chosen.set(code, { image, code, url });
}

let rows = [...chosen.values()].sort((a, b) => Number(a.image.index || 0) - Number(b.image.index || 0));
if (args.limit > 0) rows = rows.slice(0, args.limit);

const manifest = [];
const browserFetcher = await createBrowserFetcher(args.port, args.articleUrl);
try {
  for (const [order, row] of rows.entries()) {
    const ext = extensionFromUrl(row.url);
    const label = row.image.alt || row.code;
    const outPath = path.join(path.resolve(args.outDir), `fig_${String(order + 1).padStart(2, "0")}_${sanitize(row.code)}_${sanitize(label)}${ext}`);
    const result = {
      index: row.image.index,
      code: row.code,
      alt: row.image.alt || "",
      url: row.url,
      output: outPath,
      ok: false,
    };
    try {
      Object.assign(result, await downloadImage(row.url, outPath, args.articleUrl, browserFetcher), { ok: true });
    } catch (error) {
      result.error = error.message;
    }
    manifest.push(result);
  }
} finally {
  await browserFetcher.close();
}

const summary = {
  source_count: images.length,
  selected_count: rows.length,
  ok_count: manifest.filter((row) => row.ok).length,
  output_dir: path.resolve(args.outDir),
  manifest: path.join(path.resolve(args.outDir), "download_manifest.json"),
};
fs.writeFileSync(summary.manifest, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ summary, results: manifest }, null, 2));
