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
const PORT = Number(process.argv[2] || 9332);
const PAPER_IDS = new Set(process.argv.slice(3).filter(Boolean));

if (PAPER_IDS.size === 0) {
  console.error("usage: node Repair-ElsevierPaperViaCdp.mjs <port> <paper_id> [paper_id...]");
  process.exit(1);
}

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

function nowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function isElsevierRow(row) {
  return String(row?.doi || "").startsWith("10.1016/");
}

function isUsefulImage(image) {
  const src = String(image?.preferred_src || image?.src || "").toLowerCase();
  const originalSrc = String(image?.src || "").toLowerCase();
  const alt = String(image?.alt || "").toLowerCase();
  const width = Number(image?.width || 0);
  const height = Number(image?.height || 0);
  const combinedSrc = `${src} ${originalSrc}`;

  if (!src) return false;
  if (/logo|plumx|relx|elsevier-non-solus|spinner|scite|altmetric|journal-banners|pdf-icon|mobilehublogo|logo-header|feedback|crossmark|cookieyes|physicsworld|iopscience_header|erl-banner|peer-reviewer-reports|bat\.bing\.com\/action|\.bin($|\?)/.test(combinedSrc)) return false;
  if (/\/pb-assets\/|\/releasedassets\/|\/specs\/products\//.test(combinedSrc)) return false;
  if (/cov\d+h\.(gif|jpg|jpeg|png|webp)(?:$|\?)|(?:^|[\/._-])cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)|\.cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)/.test(combinedSrc)) return false;
  if (/qr code|loading|altmetric|logo|scite|agu journals|earth's future|sciencedirect home page|relx group home page|feedback|crossmark|revisit consent button|cookieyes|peer reviewer reports|physics world jobs|iop publishing|iopscience header|erl banner/.test(alt)) return false;
  if (width > 0 && width < 80 && height > 0 && height < 80) return false;
  return true;
}

function canonicalKey(image) {
  const src = String(image?.preferred_src || image?.src || "").toLowerCase();
  const match = src.match(/^(.*?-(?:gr|fx)\d+)\.(?:sml|jpg|jpeg|png|gif|webp)(?:$|\?)/);
  if (match) return match[1];
  const altMatch = String(image?.alt || "").match(/^Fig\.\s*(\d+)\b/i);
  if (altMatch) return `fig_${altMatch[1]}`;
  return src;
}

function preferenceScore(image) {
  const src = String(image?.preferred_src || image?.src || "").toLowerCase();
  const width = Number(image?.width || 0);
  const height = Number(image?.height || 0);
  let score = 0;
  if (/\.(jpg|jpeg|png|tif|tiff|webp)(?:$|\?)/.test(src)) score += 5000;
  else if (/\.gif(?:$|\?)/.test(src)) score += 2000;
  else if (/\.svg(?:$|\?)/.test(src)) score += 1000;
  if (/(_lrg|[._-]lrg|_hr|[._-]hr)\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)/.test(src)) score += 22000;
  if (/(high[-_\s]?res|hires|full[-_\s]?size|full[-_\s]?image|original)(?:[./?_-]|$)/.test(src)) score += 16000;
  if (/\.sml(?:$|\?)/.test(src)) score -= 12000;
  if (/cov\d+h\.(gif|jpg|jpeg|png|webp)(?:$|\?)/.test(src)) score -= 3000;
  return score + width * height;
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
    /\/content\/image\/|\/cms\/asset\//.test(lower)
  );
}

function imageSourceScore(url, baseScore = 0) {
  const lower = String(url || "").toLowerCase();
  let score = baseScore;
  if (!lower) return Number.MIN_SAFE_INTEGER;
  if (/\.(jpg|jpeg|png|tif|tiff|webp)(?:$|\?)/.test(lower)) score += 5000;
  else if (/\.gif(?:$|\?)/.test(lower)) score += 2000;
  else if (/\.svg(?:$|\?)/.test(lower)) score += 1000;
  if (/\/content\/image\/|\/cms\/asset\//.test(lower)) score += 4000;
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
  if (/\/content\/image\/.+-(?:gr|fx)\d+\.sml(?:$|\?)/i.test(baseSrc)) {
    add(baseSrc.replace(/\.sml(?=$|\?)/i, ".jpg"), 17000);
    add(baseSrc.replace(/-((?:gr|fx)\d+)\.sml(?=$|\?)/i, "-$1_lrg.jpg"), 22000);
  }
  if (/\/content\/image\/.+-(?:gr|fx)\d+\.jpg(?:$|\?)/i.test(baseSrc) && !/-(?:gr|fx)\d+_lrg\.jpg/i.test(baseSrc)) {
    add(baseSrc.replace(/-((?:gr|fx)\d+)\.jpg(?=$|\?)/i, "-$1_lrg.jpg"), 20000);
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

function effectiveImages(images) {
  const byKey = new Map();
  for (const image of images) {
    if (!isUsefulImage(image)) continue;
    const key = canonicalKey(image);
    const score = preferenceScore(image);
    const existing = byKey.get(key);
    if (!existing || score > existing.score) {
      byKey.set(key, { image, score });
    }
  }
  return [...byKey.values()]
    .map((item) => item.image)
    .sort((a, b) => Number(a.index || 0) - Number(b.index || 0));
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

function extFromContentType(contentType = "", src = "") {
  const lower = String(contentType).toLowerCase();
  if (lower.includes("image/png")) return ".png";
  if (lower.includes("image/jpeg") || lower.includes("image/jpg")) return ".jpg";
  if (lower.includes("image/gif")) return ".gif";
  if (lower.includes("image/webp")) return ".webp";
  if (lower.includes("image/svg")) return ".svg";
  try {
    const url = new URL(src);
    const ext = path.extname(url.pathname);
    if (ext) return ext.toLowerCase() === ".sml" ? ".jpg" : ext.toLowerCase();
  } catch {}
  return ".bin";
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

function fileExistsNonEmpty(stat) {
  return !!stat && Number(stat.size || 0) > 0;
}

async function statOrNull(filePath) {
  try {
    return await fs.stat(filePath);
  } catch {
    return null;
  }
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
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    }
  });
  return function rpc(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  };
}

async function closeTarget(id) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`);
  } catch {}
}

async function findOrCreateTarget(articleUrl, doi) {
  const targets = await getJson(`http://127.0.0.1:${PORT}/json/list`);
  let target =
    targets.find((t) => t.type === "page" && doi && (String(t.url).includes(doi) || String(t.title).includes(doi))) ||
    targets.find((t) => t.type === "page" && String(t.url).includes(articleUrl));
  let created = false;
  if (!target) {
    const encoded = encodeURIComponent(articleUrl);
    target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encoded}`, { method: "PUT" });
    created = true;
  }
  return { target, created };
}

async function evaluateJson(rpc, expression) {
  const resp = await rpc("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  const value = resp?.result?.result?.value;
  return typeof value === "string" ? JSON.parse(value) : value;
}

const SNAPSHOT_EXPR = `
(() => {
  function abs(url) {
    if (!url) return "";
    try { return new URL(url, location.href).href; } catch { return url; }
  }
  function parseSrcset(value) {
    if (!value) return [];
    return String(value)
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const segs = part.split(/\\s+/).filter(Boolean);
        const url = abs(segs[0] || "");
        const descriptor = segs[1] || "";
        let score = 0;
        if (/^\\d+w$/i.test(descriptor)) score = parseInt(descriptor, 10) || 0;
        else if (/^\\d+(\\.\\d+)?x$/i.test(descriptor)) score = Math.round((parseFloat(descriptor) || 0) * 1000);
        return { url, descriptor, score };
      })
      .filter((item) => item.url);
  }
  function choosePreferred(candidates) {
    function mediaHint(url) {
      const lower = String(url || "").toLowerCase();
      let hint = 0;
      if (/\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\?)/.test(lower)) hint += 5000;
      if (/\.sml(?:$|\?)/.test(lower)) hint += 4500;
      if (/\/content\/image\/|\/cms\/asset\//.test(lower)) hint += 4000;
      if (/(?:[#?&]fig\d+\b)|\/science\/article\/pii\//.test(lower)) hint -= 3000;
      return hint;
    }

    const ranked = [];
    for (const candidate of candidates) {
      if (!candidate) continue;
      const items = Array.isArray(candidate) ? candidate : [candidate];
      for (const item of items) {
        const url = typeof item === "string" ? abs(item) : abs(item.url || "");
        const score = (typeof item === "string" ? 0 : Number(item.score || 0)) + mediaHint(url);
        if (!url) continue;
        ranked.push({ url, score });
      }
    }
    ranked.sort((a, b) => b.score - a.score || b.url.length - a.url.length);
    return ranked.length ? ranked[0].url : "";
  }
  const html = document.documentElement ? document.documentElement.outerHTML : "";
  const text = document.body ? document.body.innerText : "";
  const title = document.title || "";
  const href = location.href;
  const readyState = document.readyState || "";
  const images = Array.from(document.images || []).map((img, idx) => {
    const parentLink = img.closest("a[href]")?.getAttribute("href") || "";
    const srcsetCandidates = [
      ...parseSrcset(img.getAttribute("srcset")),
      ...parseSrcset(img.getAttribute("data-srcset")),
      ...parseSrcset(img.currentSrc ? \`\${img.currentSrc} \${img.naturalWidth || img.width || 0}w\` : "")
    ];
    const preferred = choosePreferred([
      img.getAttribute("data-zoom-image"),
      img.getAttribute("data-original"),
      img.getAttribute("data-hires"),
      img.getAttribute("data-large"),
      img.getAttribute("data-src"),
      srcsetCandidates,
      img.currentSrc,
      img.src,
      parentLink
    ]);
    return {
      index: idx + 1,
      src: abs(img.currentSrc || img.src || ""),
      preferred_src: preferred,
      parent_href: abs(parentLink),
      srcset: srcsetCandidates,
      alt: img.alt || "",
      width: img.naturalWidth || img.width || 0,
      height: img.naturalHeight || img.height || 0
    };
  }).filter((x) => x.src || x.preferred_src);
  const joined = title + "\\n" + text.slice(0, 4000) + "\\n" + html.slice(0, 12000);
  return JSON.stringify({
    title,
    href,
    html,
    textLength: text.length,
    images,
    readyState,
    figureCount: document.querySelectorAll("figure, img").length,
    challengeDetected: /cloudflare|turnstile|captcha|please can you confirm you are a human|radware/i.test(joined)
  });
})()
`;

async function waitForSnapshot(rpc) {
  let last = null;
  for (let i = 0; i < 8; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, i === 0 ? 4000 : 2500));
    const snapshot = await evaluateJson(rpc, SNAPSHOT_EXPR);
    last = snapshot;
    const html = String(snapshot?.html || "");
    const lower = html.toLowerCase();
    const fullArticle =
      Number(snapshot?.textLength || 0) > 5000 &&
      /citation_(doi|title|journal_title)|dc\.identifier|<meta property="og:title"/i.test(html) &&
      /references|abstract|introduction|declaration of competing interest|data availability/i.test(lower);
    const usable =
      snapshot &&
      (fullArticle ||
        (!snapshot.challengeDetected &&
          (Number(snapshot.textLength || 0) > 5000 ||
            Number(snapshot.figureCount || 0) > 10 ||
            html.includes("citation_title"))));
    if (usable) return snapshot;
  }
  return last;
}

async function fetchImageViaPage(rpc, src) {
  const expr = `
(async () => {
  const url = ${JSON.stringify(src)};
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) {
    return JSON.stringify({
      ok: false,
      status: res.status,
      contentType: res.headers.get("content-type") || "",
      finalUrl: res.url || url
    });
  }
  const buf = await res.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return JSON.stringify({
    ok: true,
    base64: btoa(binary),
    size: bytes.length,
    contentType: res.headers.get("content-type") || "",
    finalUrl: res.url || url
  });
})()
`;
  return evaluateJson(rpc, expr);
}

async function main() {
  const csv = await fs.readFile(MANIFEST_PATH, "utf8");
  const rows = parseCsv(csv).filter((row) => PAPER_IDS.has(row.paper_id));
  const selected = rows.filter(isElsevierRow);
  if (selected.length === 0) {
    throw new Error("no matching Elsevier paper rows");
  }

  for (const row of selected) {
    let ws;
    let target;
    let created = false;
    try {
      const paperRoot = resolveFigureLibraryPath(row.package_root);
      const rawDir = resolveFigureLibraryPath(row.raw_figure_dir);
      const statusPath = path.join(paperRoot, "acquisition_status.json");
      const htmlPath = path.join(paperRoot, "page_snapshot.html");
      const imageManifestPath = path.join(paperRoot, "image_manifest.json");
      const downloadManifestPath = path.join(rawDir, "download_manifest.json");
      const currentStatus = JSON.parse(
        await fs.readFile(statusPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")),
      );

      ({ target, created } = await findOrCreateTarget(currentStatus.article_url, row.doi));
      ws = await connectWs(target.webSocketDebuggerUrl);
      const rpc = createRpc(ws);
      await rpc("Page.enable");
      await rpc("Runtime.enable");
      try {
        await rpc("Runtime.evaluate", {
          expression: `(async()=>{const u=${JSON.stringify(currentStatus.article_url)}; if(location.href!==u){ location.href=u; } return JSON.stringify({href:location.href,title:document.title||""});})()`,
          returnByValue: true,
          awaitPromise: true,
        });
      } catch {}

      const snapshot = await waitForSnapshot(rpc);
      const html = String(snapshot?.html || "");
      const lower = html.toLowerCase();
      const fullArticle =
        Number(snapshot?.textLength || 0) > 5000 &&
        /citation_(doi|title|journal_title)|dc\.identifier|<meta property="og:title"/i.test(html) &&
        /references|abstract|introduction|declaration of competing interest|data availability/i.test(lower);
      if (!snapshot || (!fullArticle && (snapshot.challengeDetected || Number(snapshot.textLength || 0) < 5000))) {
        console.log(`FAIL ${row.paper_id} | challenge_or_empty_snapshot`);
        continue;
      }

      await fs.mkdir(paperRoot, { recursive: true });
      await fs.mkdir(rawDir, { recursive: true });
      await fs.writeFile(htmlPath, String(snapshot.html || ""), "utf8");
      await fs.writeFile(imageManifestPath, `${JSON.stringify(snapshot.images || [], null, 2)}\n`, "utf8");

      const effective = effectiveImages(snapshot.images || []);
      let existingDownloadRows = [];
      try {
        existingDownloadRows = JSON.parse(
          await fs.readFile(downloadManifestPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")),
        );
      } catch {}
      for (const item of existingDownloadRows) {
        if (item?.path) item.path = resolveFigureLibraryPath(item.path);
      }
      const existingByPath = new Map(
        existingDownloadRows.map((item) => [String(item.path || ""), item]),
      );
      const existingByIndex = new Map(
        existingDownloadRows.map((item) => [Number(item.index || 0), item]),
      );
      const updatedDownloadRows = [];
      const expectedNames = new Set();
      let downloaded = 0;
      let failed = 0;

      for (const image of effective) {
        const sourceInfo = resolvePreferredSourceInfo(image);
        const attempts = orderedSourceAttempts(sourceInfo, image);
        const preferredSrc = String(attempts[0] || "");
        const preferredExt = extFromContentType("", preferredSrc);
        const outPath = path.join(rawDir, safeImageName(Number(image.index || 0), String(image.alt || ""), preferredExt));
        const existingRow =
          existingByPath.get(outPath) ||
          existingByIndex.get(Number(image.index || 0));
        const existingResolvedSrc = String(existingRow?.resolved_src || existingRow?.preferred_src || existingRow?.src || "");
        const stat = await statOrNull(existingRow?.path || outPath);
        const rowData = {
          index: image.index,
          src: preferredSrc,
          original_src: String(image.src || ""),
          preferred_src: String(sourceInfo.preferred_src || image.preferred_src || ""),
          resolved_src: "",
          candidate_urls: attempts,
          alt: String(image.alt || ""),
          width: Number(image.width || 0),
          height: Number(image.height || 0),
          saved: false,
          path: outPath,
          error: "",
        };
        if (fileExistsNonEmpty(stat) && existingResolvedSrc === preferredSrc) {
          rowData.resolved_src = existingResolvedSrc;
          rowData.path = resolveFigureLibraryPath(existingRow?.path || outPath);
          rowData.saved = true;
          expectedNames.add(path.basename(rowData.path).toLowerCase());
          downloaded += 1;
          updatedDownloadRows.push(rowData);
          continue;
        }
        try {
          for (const attemptSrc of attempts) {
            const payload = await fetchImageViaPage(rpc, attemptSrc);
            if (!payload?.ok || !payload?.base64) {
              rowData.error = `browser_fetch_status_${payload?.status ?? "unknown"}`;
              continue;
            }
            const realExt = extFromContentType(payload.contentType, payload.finalUrl || attemptSrc);
            const realOutPath = path.join(
              rawDir,
              safeImageName(Number(image.index || 0), String(image.alt || ""), realExt),
            );
            expectedNames.add(path.basename(realOutPath).toLowerCase());
            await fs.writeFile(realOutPath, Buffer.from(payload.base64, "base64"));
            rowData.src = attemptSrc;
            rowData.resolved_src = String(payload.finalUrl || attemptSrc);
            rowData.path = realOutPath;
            rowData.saved = true;
            rowData.error = "";
            downloaded += 1;
            break;
          }
          if (!rowData.saved) failed += 1;
        } catch (error) {
          rowData.error = String(error?.message || error);
          failed += 1;
          if (existingRow?.saved) {
            rowData.saved = true;
            rowData.error = `reused_existing_after_download_failure: ${rowData.error}`;
            rowData.path = resolveFigureLibraryPath(existingRow.path);
            rowData.resolved_src = existingResolvedSrc;
            expectedNames.add(path.basename(rowData.path).toLowerCase());
            downloaded += 1;
            failed -= 1;
          }
        }
        if (!rowData.saved && existingRow?.saved) {
          rowData.saved = true;
          rowData.error = `reused_existing_after_download_failure: ${rowData.error}`;
          rowData.path = resolveFigureLibraryPath(existingRow.path);
          rowData.resolved_src = existingResolvedSrc;
          expectedNames.add(path.basename(rowData.path).toLowerCase());
          downloaded += 1;
          failed = Math.max(0, failed - 1);
        }
        updatedDownloadRows.push(rowData);
      }

      const files = await fs.readdir(rawDir, { withFileTypes: true });
      for (const entry of files) {
        if (!entry.isFile()) continue;
        if (!entry.name.toLowerCase().startsWith("img_")) continue;
        if (!expectedNames.has(entry.name.toLowerCase())) {
          await fs.rm(path.join(rawDir, entry.name), { force: true });
        }
      }

      await fs.writeFile(downloadManifestPath, `${JSON.stringify(updatedDownloadRows, null, 2)}\n`, "utf8");

      const nextStatus = {
        ...currentStatus,
        html_saved: true,
        html_path: htmlPath,
        image_manifest_path: imageManifestPath,
        image_count: Array.isArray(snapshot.images) ? snapshot.images.length : 0,
        checked_at: nowStamp(),
      };
      if (Array.isArray(currentStatus.errors)) {
        nextStatus.errors = currentStatus.errors.filter((msg) => !String(msg).startsWith("html_snapshot_failed:"));
      }
      await fs.writeFile(statusPath, `${JSON.stringify(nextStatus, null, 2)}\n`, "utf8");

      console.log(
        `OK ${row.paper_id} | figures=${effective.length} | downloaded=${downloaded} | failed=${failed} | title=${snapshot.title}`,
      );
    } catch (error) {
      console.log(`FAIL ${row.paper_id} | ${error?.message || error}`);
    } finally {
      if (ws) {
        try {
          ws.close();
          await new Promise((resolve) => setTimeout(resolve, 150));
        } catch {}
      }
      if (created && target?.id) {
        await closeTarget(target.id);
      }
    }
  }
}

await main();
