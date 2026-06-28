import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const MANIFEST_PATH = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "04_Visualization",
  "figure_library",
  "05_indexes",
  "paper_manifest_core500.csv",
);
const argv = process.argv.slice(2);
let PORT = Number(process.env.CDP_PORT || 9332);
const paperIdArgs = [];
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === "--port" && i + 1 < argv.length) {
    PORT = Number(argv[i + 1] || PORT);
    i += 1;
    continue;
  }
  paperIdArgs.push(arg);
}
const SUPPORTED_JOURNALS = new Set([
  "Earth's Future",
  "Geophysical Research Letters",
]);
const PAPER_IDS = new Set(paperIdArgs.filter(Boolean));

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  const [header, ...body] = rows;
  return body
    .filter((r) => r.length && r.some((v) => v !== ""))
    .map((r) => Object.fromEntries(header.map((h, idx) => [h, r[idx] ?? ""])));
}

function isUsefulImage(image) {
  const src = String(image?.src || "").toLowerCase();
  const alt = String(image?.alt || "").toLowerCase();
  const width = Number(image?.width || 0);
  const height = Number(image?.height || 0);
  if (!src) return false;
  if (src.startsWith("data:image/")) return true;
  if (/logo|plumx|relx|elsevier-non-solus|spinner|scite|altmetric|journal-banners|pdf-icon|mobilehublogo|logo-header/.test(src)) return false;
  if (/bat\.bing\.com\/action|analytics\.twitter\.com\/i\/adsct|t\.co\/i\/adsct/.test(src)) return false;
  if (/(\.cover\.(jpg|jpeg|png|gif|webp))|(\/[^/]*cover[^/]*\.(jpg|jpeg|png|gif|webp))/.test(src)) return false;
  if (/\/pb-assets\/|\/releasedassets\/|\/specs\/products\//.test(src)) return false;
  if (/qr code|loading|altmetric|logo|scite|agu journals|earth's future|wiley home page/.test(alt)) return false;
  if (width > 0 && width < 80 && height > 0 && height < 80) return false;
  return true;
}

function safeImageName(index, alt, ext) {
  let altPart = String(alt || "")
    .replace(/[\\/:*?"<>|]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!altPart) altPart = "image";
  if (altPart.length > 64) altPart = altPart.slice(0, 64);
  return `img_${String(index).padStart(3, "0")}_${altPart}${ext}`;
}

function resolveFigureLibraryPath(filePath) {
  const candidate = String(filePath || "");
  if (!candidate) return candidate;
  const legacyRoot = path.join(path.dirname(path.dirname(ROOT)), "AI-Auto-Paper-Framework");
  const currentRoot = path.join(ROOT, "AI-Auto-Paper-Framework");
  if (candidate.startsWith(legacyRoot)) {
    return path.join(currentRoot, candidate.slice(legacyRoot.length).replace(/^[/\\]+/, ""));
  }
  return candidate;
}

function extFromContentType(contentType = "", src = "") {
  const lower = String(contentType).toLowerCase();
  if (lower.includes("image/png")) return ".png";
  if (lower.includes("image/jpeg") || lower.includes("image/jpg")) return ".jpg";
  if (lower.includes("image/gif")) return ".gif";
  if (lower.includes("image/webp")) return ".webp";
  try {
    const u = new URL(src);
    const ext = path.extname(u.pathname);
    if (ext) return ext.toLowerCase();
  } catch {}
  return ".bin";
}

function normalizedPathExt(filePath = "") {
  const ext = path.extname(String(filePath || "")).toLowerCase();
  if (!ext) return "";
  return ext === ".jpeg" ? ".jpg" : ext;
}

function getSourceCandidateValue(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value.url === "string") return value.url;
  if (typeof value.href === "string") return value.href;
  return String(value);
}

function testImageLikeUrl(url) {
  const lower = String(url || "").toLowerCase();
  return (
    lower.startsWith("data:image/") ||
    /\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\?)/.test(lower) ||
    /\/cms\/asset\/|\/content\/image\//.test(lower)
  );
}

function imageSourceScore(url, baseScore = 0) {
  const lower = String(url || "").toLowerCase();
  let score = baseScore;
  if (!lower) return Number.MIN_SAFE_INTEGER;
  if (/\.(jpg|jpeg|png|tif|tiff|webp)(?:$|\?)/.test(lower)) score += 5000;
  else if (/\.gif(?:$|\?)/.test(lower)) score += 2000;
  else if (/\.svg(?:$|\?)/.test(lower)) score += 1000;
  if (/\/cms\/asset\/|\/content\/image\//.test(lower)) score += 4000;
  if (/(_lrg|[._-]lrg|_hr|[._-]hr)\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)/.test(lower)) score += 22000;
  if (/(high[-_\s]?res|hires|full[-_\s]?size|full[-_\s]?image|original)(?:[./?_-]|$)/.test(lower)) score += 16000;
  if (/data:image\//.test(lower)) score += 12000;
  if (/\.sml(?:$|\?)/.test(lower)) score -= 12000;
  if (/(?:^|[._-])(thumb|thumbnail|preview)(?:[._-]|$)/.test(lower)) score -= 7000;
  if (!testImageLikeUrl(lower)) score -= 10000;
  return score;
}

function resolvePreferredSourceInfo(image) {
  const candidates = [];
  const seen = new Set();
  const add = (url, score = 0) => {
    const candidate = String(url || "");
    if (!candidate || seen.has(candidate)) return;
    seen.add(candidate);
    candidates.push({ url: candidate, score });
  };

  add(image?.data_lg_src, 28000);
  add(image?.preferred_src, 18000);
  add(image?.parent_href, 14000);
  add(image?.src, 4000);

  for (const candidate of image?.candidate_urls || []) {
    add(getSourceCandidateValue(candidate), 16000);
  }
  for (const candidate of image?.download_candidates || []) {
    add(getSourceCandidateValue(candidate), 16000);
  }
  for (const candidate of image?.srcset || []) {
    const extra = typeof candidate === "object" && candidate ? Number(candidate.score || 0) : 0;
    add(getSourceCandidateValue(candidate), 10000 + extra);
  }

  const baseSrc = String(image?.preferred_src || image?.src || "");
  if (/\/cms\/asset\/.+-m\.png(?:$|\?)/i.test(baseSrc)) {
    add(baseSrc.replace(/-m\.png(?=$|\?)/i, "-m.jpg"), 22000);
  }
  if (/\/cms\/asset\/.+-m\.jpg(?:$|\?)/i.test(baseSrc)) {
    add(baseSrc, 22000);
  }

  let best = "";
  let bestScore = Number.MIN_SAFE_INTEGER;
  for (const candidate of candidates) {
    const score = imageSourceScore(candidate.url, candidate.score);
    if (score > bestScore || (score === bestScore && candidate.url.length > best.length)) {
      best = candidate.url;
      bestScore = score;
    }
  }

  return {
    preferred_src: best || baseSrc,
    candidate_urls: candidates.map((item) => item.url),
  };
}

function orderedSourceAttempts(sourceInfo, image) {
  const ordered = [];
  const seen = new Set();
  const add = (url) => {
    const candidate = String(url || "");
    if (!candidate || seen.has(candidate)) return;
    seen.add(candidate);
    ordered.push(candidate);
  };
  add(sourceInfo?.preferred_src);
  for (const candidate of sourceInfo?.candidate_urls || []) add(getSourceCandidateValue(candidate));
  add(image?.preferred_src);
  add(image?.parent_href);
  add(image?.src);
  return ordered;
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
  const subscribers = new Set();
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.method) {
      for (const subscriber of subscribers) {
        try {
          subscriber(payload);
        } catch {}
      }
    }
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    }
  });
  function rpc(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  return { rpc, subscribe };
}

async function waitForReady(rpc) {
  const expr = `
(() => JSON.stringify({
  title: document.title || "",
  href: location.href,
  challenge: /cloudflare|turnstile|captcha|正在进行安全验证|请稍候/i.test((document.title||"") + "\\n" + (document.documentElement ? document.documentElement.outerHTML.slice(0, 5000) : "")),
  figureCount: document.querySelectorAll("figure, img").length,
  htmlLength: document.documentElement ? document.documentElement.outerHTML.length : 0
}))()
`;
  for (let i = 0; i < 10; i += 1) {
    await new Promise((r) => setTimeout(r, 2500));
    const resp = await rpc("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    const value = JSON.parse(resp.result.result.value);
    if (!value.challenge && (value.figureCount > 0 || value.htmlLength > 100000)) {
      return true;
    }
  }
  return false;
}

async function fetchImageViaPage(rpc, src) {
  const expr = `
(async () => {
  const url = ${JSON.stringify(src)};
  const res = await fetch(url, { credentials: 'include' });
  if (!res.ok) {
    return JSON.stringify({ ok: false, status: res.status, contentType: res.headers.get('content-type') || '', finalUrl: res.url || url });
  }
  const buf = await res.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return JSON.stringify({ ok: true, base64: btoa(binary), size: bytes.length, contentType: res.headers.get('content-type') || '', finalUrl: res.url || url });
})()
`;
  const resp = await rpc("Runtime.evaluate", {
    expression: expr,
    returnByValue: true,
    awaitPromise: true,
  });
  return JSON.parse(resp.result.result.value);
}

async function fetchBinaryViaDirectTarget(src) {
  const target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  try {
    const { rpc, subscribe } = createRpc(ws);
    await rpc("Page.enable");
    await rpc("Network.enable");
    await rpc("Page.navigate", { url: src });
    const hit = await new Promise(async (resolve) => {
      let done = false;
      const off = subscribe((payload) => {
        if (payload.method !== "Network.responseReceived") return;
        const p = payload.params || {};
        const responseUrl = String(p.response?.url || "");
        if (responseUrl.startsWith(src)) {
          done = true;
          off();
          resolve({
            requestId: p.requestId,
            mimeType: p.response?.mimeType || "",
            status: p.response?.status || 0,
            finalUrl: responseUrl || src,
          });
        }
      });
      await new Promise((r) => setTimeout(r, 3000));
      if (!done) {
        off();
        resolve(null);
      }
    });
    if (!hit) {
      return { ok: false, error: "no_network_response" };
    }
    const body = await rpc("Network.getResponseBody", { requestId: hit.requestId });
    return {
      ok: true,
      base64: body.result.body,
      base64Encoded: Boolean(body.result.base64Encoded),
      contentType: hit.mimeType,
      finalUrl: hit.finalUrl,
      status: hit.status,
    };
  } finally {
    try {
      ws.close();
      await new Promise((resolve) => setTimeout(resolve, 150));
    } catch {}
    await closeTarget(target.id);
  }
}

async function findOrCreateTarget(articleUrl, doi) {
  const targets = await getJson(`http://127.0.0.1:${PORT}/json/list`);
  let target =
    targets.find((t) => t.type === "page" && doi && (String(t.url).includes(doi) || String(t.title).includes(doi))) ||
    targets.find((t) => t.type === "page" && String(t.url).includes("onlinelibrary.wiley.com/doi/")) ||
    targets.find((t) => t.type === "page" && String(t.url).includes(articleUrl));
  let created = false;
  if (!target) {
    const encoded = encodeURIComponent(articleUrl);
    target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encoded}`, { method: "PUT" });
    created = true;
  }
  return { target, created };
}

async function closeTarget(id) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`);
  } catch {}
}

async function main() {
  const csv = await fs.readFile(MANIFEST_PATH, "utf8");
  const rows = parseCsv(csv).filter((row) => {
    if (!SUPPORTED_JOURNALS.has(row.journal)) return false;
    if (PAPER_IDS.size > 0) return PAPER_IDS.has(row.paper_id);
    return row.download_status === "partial" || row.download_status === "manifest_only";
  });

  for (const row of rows) {
    let ws;
    let created = false;
    let target;
    try {
      const paperRoot = resolveFigureLibraryPath(row.package_root);
      const rawDir = resolveFigureLibraryPath(row.raw_figure_dir);
      const statusPath = path.join(paperRoot, "acquisition_status.json");
      const status = JSON.parse(await fs.readFile(statusPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")));
      const imageManifestPath = resolveFigureLibraryPath(status.image_manifest_path);
      const images = JSON.parse(await fs.readFile(imageManifestPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")));
      console.log(`BEGIN ${row.paper_id} | ${row.title}`);

      ({ target, created } = await findOrCreateTarget(status.article_url, row.doi));
      ws = await connectWs(target.webSocketDebuggerUrl);
      const { rpc } = createRpc(ws);
      await rpc("Page.enable");
      if (!created) {
        try {
          await rpc("Runtime.evaluate", {
            expression: `(async()=>{const u=${JSON.stringify(status.article_url)}; if(location.href!==u){ location.href=u; } return JSON.stringify({href:location.href,title:document.title||""});})()`,
            returnByValue: true,
            awaitPromise: true,
          });
        } catch {}
      }
      const ready = await waitForReady(rpc);
      if (!ready) {
        console.log(`FAIL ${row.paper_id} | page_not_ready`);
        continue;
      }

      const downloadManifestPath = path.join(rawDir, "download_manifest.json");
      let existing = [];
      try {
        existing = JSON.parse(await fs.readFile(downloadManifestPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")));
      } catch {}
      for (const item of existing) {
        if (item?.path) item.path = resolveFigureLibraryPath(item.path);
      }
      const existingMap = new Map(existing.map((item) => [String(item.src), item]));
      const existingByIndex = new Map(existing.map((item) => [Number(item.index || 0), item]));
      const updated = [];
      const expectedNames = new Set();

      for (const image of images) {
        if (!isUsefulImage(image)) continue;
        const sourceInfo = resolvePreferredSourceInfo(image);
        const attempts = orderedSourceAttempts(sourceInfo, image);
        const preferredSrc = String(attempts[0] || "");
        const existingRow =
          existingMap.get(preferredSrc) ||
          existingMap.get(String(image.src || "")) ||
          existingByIndex.get(Number(image.index || 0));
        const existingResolvedSrc = String(existingRow?.resolved_src || existingRow?.preferred_src || existingRow?.src || "");
        const preferredExt = normalizedPathExt(extFromContentType("", preferredSrc));
        const existingPathExt = normalizedPathExt(existingRow?.path || "");
        if (
          existingRow?.saved &&
          existingRow?.path &&
          existingResolvedSrc === preferredSrc &&
          (!preferredExt || !existingPathExt || preferredExt === existingPathExt)
        ) {
          expectedNames.add(path.basename(existingRow.path).toLowerCase());
          updated.push({ ...existingRow, path: resolveFigureLibraryPath(existingRow.path) });
          continue;
        }
        const record = {
          index: image.index,
          src: preferredSrc,
          original_src: String(image.src || ""),
          preferred_src: String(sourceInfo.preferred_src || image.preferred_src || ""),
          resolved_src: "",
          candidate_urls: attempts,
          alt: image.alt || "",
          width: image.width || 0,
          height: image.height || 0,
          saved: false,
          path: "",
          error: "",
        };
        try {
          for (const attemptSrc of attempts) {
            let payload = await fetchImageViaPage(rpc, attemptSrc);
            if (!payload.ok) {
              payload = await fetchBinaryViaDirectTarget(attemptSrc);
            }
            if (!payload.ok) {
              record.error = payload.error || `browser_fetch_status_${payload.status}`;
              continue;
            }
            const ext = extFromContentType(payload.contentType, payload.finalUrl || attemptSrc);
            const outPath = path.join(
              rawDir,
              safeImageName(Number(image.index || 0), String(image.alt || ""), ext),
            );
            expectedNames.add(path.basename(outPath).toLowerCase());
            await fs.mkdir(path.dirname(outPath), { recursive: true });
            const buffer = payload.base64Encoded === false ? Buffer.from(payload.base64) : Buffer.from(payload.base64, "base64");
            await fs.writeFile(outPath, buffer);
            record.src = attemptSrc;
            record.resolved_src = String(payload.finalUrl || attemptSrc);
            record.path = outPath;
            record.saved = true;
            record.error = "";
            break;
          }
        } catch (error) {
          record.error = String(error?.message || error);
        }
        if (!record.saved && existingRow?.saved && existingRow?.path) {
          record.saved = true;
          record.path = resolveFigureLibraryPath(existingRow.path);
          record.resolved_src = existingResolvedSrc;
          record.error = `reused_existing_after_download_failure: ${record.error}`;
          expectedNames.add(path.basename(record.path).toLowerCase());
        }
        updated.push(record);
      }

      await fs.mkdir(path.dirname(downloadManifestPath), { recursive: true });
      await fs.writeFile(downloadManifestPath, JSON.stringify(updated, null, 2), "utf8");
      try {
        const files = await fs.readdir(rawDir, { withFileTypes: true });
        for (const entry of files) {
          if (!entry.isFile()) continue;
          if (!entry.name.toLowerCase().startsWith("img_")) continue;
          if (!expectedNames.has(entry.name.toLowerCase())) {
            await fs.rm(path.join(rawDir, entry.name), { force: true });
          }
        }
      } catch {}
      console.log(`${row.paper_id} | ${row.title} | downloaded=${updated.filter((x) => x.saved).length}`);
    } catch (error) {
      console.log(`FAIL ${row.paper_id} | ${error?.message || error}`);
    } finally {
      if (ws) {
        try {
          ws.close();
          await new Promise((resolve) => setTimeout(resolve, 150));
        } catch {}
      }
      if (created && target?.id) await closeTarget(target.id);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
