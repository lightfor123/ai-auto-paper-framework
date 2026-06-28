import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const selectionPath = path.join(ROOT, "journal_access_lab", "selection", "core500_recent10y_with_a1.json");
const figureRoot = path.join(ROOT, "AI-Auto-Paper-Framework", "04_Visualization", "figure_library");
const reviewRoot = path.join(figureRoot, "06_review_sheets");
const uiRoot = path.join(ROOT, "AI-Auto-Paper-Framework", "00_Governance", "framework_visual_ui");
const outPath = path.join(uiRoot, "core500_figure_progress_data.js");

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120);
}

function sanitizeManifestText(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, "\"")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u00A0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function readJson(filePath) {
  try {
    return JSON.parse(stripBom(await fs.readFile(filePath, "utf8")));
  } catch {
    return null;
  }
}

async function resolvePaperRoot(batchId, year, journalSafe, preferredSlug, title) {
  const journalRoot = path.join(figureRoot, "01_paper_packages", batchId, String(year), journalSafe);
  const preferredRoot = path.join(journalRoot, preferredSlug);
  try {
    await fs.access(preferredRoot);
    return preferredRoot;
  } catch {
  }

  let entries = [];
  try {
    entries = await fs.readdir(journalRoot, { withFileTypes: true });
  } catch {
    return preferredRoot;
  }

  const targetTitle = sanitizeManifestText(title);
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const metadata = await readJson(path.join(journalRoot, entry.name, "metadata.json"));
    const metaTitle = sanitizeManifestText(metadata?.title || "");
    if (metaTitle && metaTitle === targetTitle) {
      return path.join(journalRoot, entry.name);
    }
  }

  const coarseSlug = preferredSlug.slice(0, 72);
  const fallback = entries.find((entry) => entry.isDirectory() && (entry.name.startsWith(coarseSlug) || coarseSlug.startsWith(entry.name)));
  return fallback ? path.join(journalRoot, fallback.name) : preferredRoot;
}

function isUsefulImage(image) {
  const preferredSrc = String(image?.preferred_src || "").toLowerCase();
  const src = String(image?.src || "").toLowerCase();
  const alt = String(image?.alt || "").toLowerCase();
  const width = Number(image?.width || 0);
  const height = Number(image?.height || 0);
  const combinedSrc = `${preferredSrc} ${src}`;

  if (!preferredSrc && !src) return false;
  if (/logo|plumx|relx|elsevier-non-solus|spinner|scite|altmetric|journal-banners|pdf-icon|mobilehublogo|logo-header|feedback|crossmark|cookieyes|physicsworld|iopscience_header|erl-banner|peer-reviewer-reports|bat\.bing\.com\/action|\.bin($|\?)/.test(combinedSrc)) return false;
  if (/\/pb-assets\/|\/releasedassets\/|\/specs\/products\//.test(combinedSrc)) return false;
  if (/cov\d+h\.(gif|jpg|jpeg|png|webp)(?:$|\?)|(?:^|[\/._-])cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)|\.cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)/.test(combinedSrc)) return false;
  if (/qr code|loading|altmetric|logo|scite|agu journals|earth's future|sciencedirect home page|relx group home page|feedback|crossmark|revisit consent button|cookieyes|peer reviewer reports|physics world jobs|iop publishing|iopscience header|erl banner/.test(alt)) return false;
  if (width > 0 && width < 80 && height > 0 && height < 80) return false;
  if (preferredSrc.startsWith("data:image/") || src.startsWith("data:image/")) return true;
  return true;
}

function getImageCanonicalKey(image) {
  const src = String(image?.preferred_src || image?.src || "").toLowerCase();
  const match = src.match(/^(.*?-gr\d+)\.(?:sml|jpg|jpeg|png|gif|webp)(?:$|\?)/);
  if (match) return match[1];
  const alt = String(image?.alt || "");
  const figMatch = alt.match(/^Fig\.\s*(\d+)\b/i);
  if (figMatch) return `fig_${figMatch[1]}`;
  return src;
}

function getImagePreferenceScore(image) {
  const src = String(image?.preferred_src || image?.src || "").toLowerCase();
  const width = Number(image?.width || 0);
  const height = Number(image?.height || 0);
  let score = 0;
  if (/\.(jpg|jpeg|png|tif|tiff|webp)(?:$|\?)/.test(src)) score += 5000;
  else if (/\.gif(?:$|\?)/.test(src)) score += 2000;
  else if (/\.svg(?:$|\?)/.test(src)) score += 1000;
  if (/\.sml(?:$|\?)/.test(src)) score -= 4000;
  if (/cov\d+h\.(gif|jpg|jpeg|png|webp)(?:$|\?)/.test(src)) score -= 3000;
  return score + width * height;
}

function getEffectiveUsefulImages(imageManifest) {
  const chosen = new Map();
  for (const image of Array.isArray(imageManifest) ? imageManifest : []) {
    if (!isUsefulImage(image)) continue;
    const key = getImageCanonicalKey(image);
    const candidate = { image, score: getImagePreferenceScore(image) };
    const current = chosen.get(key);
    if (!current || candidate.score > current.score) {
      chosen.set(key, candidate);
    }
  }
  return [...chosen.values()].map((entry) => entry.image);
}

function normalizeManifestEntries(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") return [value];
  return [];
}

function looksLikeFullArticleHtml(htmlText) {
  const html = String(htmlText || "");
  if (!html.trim()) return false;
  const lower = html.toLowerCase();
  if (html.length < 50000) return false;
  const hasCitationMeta = /citation_(doi|title|journal_title)|dc\.identifier|<meta property="og:title"/i.test(html);
  const hasArticleSections = /data availability|declaration of competing interest|references|abstract|introduction/i.test(lower);
  return hasCitationMeta && hasArticleSections;
}

function detectPageIssue(htmlText, imageManifest) {
  const html = String(htmlText || "");
  const imageList = Array.isArray(imageManifest) ? imageManifest : [];
  const joined = `${html}\n${imageList.map((item) => `${item?.alt || ""} ${item?.preferred_src || ""} ${item?.src || ""}`).join("\n")}`.toLowerCase();

  if (!html.trim()) return "empty_html";
  if (looksLikeFullArticleHtml(html)) return "";
  if (/radware bot manager captcha|captcha page|please can you confirm you are a human/.test(joined)) return "captcha_page";
  if (/cloudflare|turnstile|正在进行安全验证|请稍候|enable javascript and cookies to continue/.test(joined)) return "cloudflare_challenge";
  if (/^\s*<html><head><\/head><body><\/body><\/html>\s*$/i.test(html)) return "empty_body_snapshot";
  if (/sciencedirect home page|elsevier logo with wordmark|relx group home page/.test(joined)) return "logo_only_snapshot";
  return "";
}

function getEffectiveDownloadImages(downloadManifest, wantedSavedState) {
  const chosen = new Map();
  for (const image of normalizeManifestEntries(downloadManifest)) {
    const isSaved = image?.saved === true;
    if (wantedSavedState === true && !isSaved) continue;
    if (wantedSavedState === false && isSaved) continue;
    if (!isUsefulImage(image)) continue;
    const key = getImageCanonicalKey(image);
    const candidate = { image, score: getImagePreferenceScore(image) };
    const current = chosen.get(key);
    if (!current || candidate.score > current.score) {
      chosen.set(key, candidate);
    }
  }
  return [...chosen.values()].map((entry) => entry.image);
}

async function getUsefulImageCount(packageRoot, status, downloadManifest) {
  const manifestPath = status?.image_manifest_path || path.join(packageRoot, "image_manifest.json");
  const imageManifest = await readJson(manifestPath);
  if (!Array.isArray(imageManifest)) {
    const downloadUsefulCount = getEffectiveDownloadImages(downloadManifest, true).length;
    return downloadUsefulCount || Number(status?.image_count || 0);
  }
  const manifestUsefulCount = getEffectiveUsefulImages(imageManifest).length;
  if (manifestUsefulCount > 0) return manifestUsefulCount;
  return getEffectiveDownloadImages(downloadManifest, true).length;
}

async function readLatestLogs() {
  const out = [];
  try {
    const entries = await fs.readdir(reviewRoot, { withFileTypes: true });
    const files = entries
      .filter((entry) => entry.isFile() && entry.name.startsWith("core500_pipeline_") && (entry.name.endsWith(".log") || entry.name.endsWith(".summary.json")))
      .map((entry) => path.join(reviewRoot, entry.name));
    const stats = await Promise.all(files.map(async (file) => {
      const info = await fs.stat(file);
      return { file, name: path.basename(file), mtimeMs: info.mtimeMs };
    }));
    stats.sort((a, b) => b.mtimeMs - a.mtimeMs);
    for (const item of stats.slice(0, 6)) {
      out.push({
        name: item.name,
        file: item.file,
        href: pathToFileURL(item.file).href,
        modified_at: new Date(item.mtimeMs).toISOString(),
      });
    }
  } catch {
    return [];
  }
  return out;
}

const payload = JSON.parse(stripBom(await fs.readFile(selectionPath, "utf8")));
const items = payload.items || [];

const rows = await Promise.all(items.map(async (item, index) => {
  const slug = slugify(sanitizeManifestText(item.title));
  const journalSafe = String(item.journal || "").replace(/[\\/:*?"<>|]/g, "_");
  const batchNo = Math.floor(index / 20) + 1;
  const batchId = `core500_batch${String(batchNo).padStart(2, "0")}`;
  const packageRoot = await resolvePaperRoot(batchId, item.year, journalSafe, slug, item.title);
  const actualSlug = path.basename(packageRoot);
  const rawRoot = path.join(figureRoot, "02_raw_figures", batchId, String(item.year), journalSafe, actualSlug);
  const status = await readJson(path.join(packageRoot, "acquisition_status.json"));
  const downloadManifest = await readJson(path.join(rawRoot, "download_manifest.json"));
  const imageManifest = await readJson(path.join(packageRoot, "image_manifest.json"));
  let htmlText = "";
  try {
    htmlText = await fs.readFile(path.join(packageRoot, "page_snapshot.html"), "utf8");
  } catch {
    htmlText = "";
  }
  const latestRawSummary = downloadManifest || [];
  const downloadedCount = getEffectiveDownloadImages(downloadManifest, true).length;
  const failedEntries = getEffectiveDownloadImages(downloadManifest, false).filter((entry) => entry.error);
  const failedCount = failedEntries.length;
  const discoveredImageCount = await getUsefulImageCount(packageRoot, status, downloadManifest);
  const acquisitionStatus = status ? ((status.html_saved || status.pdf_saved) ? "acquired" : "failed") : "not_started";
  const pageIssue = detectPageIssue(htmlText, imageManifest);
  const allManifestImages = Array.isArray(imageManifest) ? imageManifest.length : 0;
  let downloadStatus = "not_started";
  if (normalizeManifestEntries(downloadManifest).length > 0) {
    if (discoveredImageCount === 0 && !pageIssue && looksLikeFullArticleHtml(htmlText)) {
      downloadStatus = "downloaded";
    } else if (discoveredImageCount === 0) {
      downloadStatus = pageIssue ? "review_required" : "manifest_only";
    } else if (downloadedCount < discoveredImageCount || failedCount > 0) {
      downloadStatus = "partial";
    } else {
      downloadStatus = "downloaded";
    }
  } else if (status) {
    if (status.html_saved === true && !pageIssue && discoveredImageCount === 0 && looksLikeFullArticleHtml(htmlText)) {
      downloadStatus = "downloaded";
    } else
    if (pageIssue || (allManifestImages > 0 && discoveredImageCount === 0) || discoveredImageCount === 0) {
      downloadStatus = "review_required";
    } else {
      downloadStatus = "manifest_only";
    }
  }
  const combinedErrors = [
    ...new Set([
      ...(Array.isArray(status?.errors) ? status.errors : []),
      ...failedEntries.map((entry) => String(entry.error || "").trim()).filter(Boolean),
      ...(pageIssue ? [pageIssue] : []),
    ]),
  ];
  const progressRatio = discoveredImageCount > 0 ? downloadedCount / discoveredImageCount : 0;

  return {
    paper_id: `core500_${String(index + 1).padStart(3, "0")}`,
    batch_id: batchId,
    batch_index: index + 1,
    title: item.title,
    year: item.year,
    journal: item.journal,
    doi: item.doi || "",
    source_group: item.source_group || "",
    source_priority: item.source_priority || "",
    selection_score: item.selection_score || "",
    package_root: packageRoot,
    raw_root: rawRoot,
    package_href: pathToFileURL(packageRoot).href,
    raw_href: pathToFileURL(rawRoot).href,
    acquisition_status: acquisitionStatus,
    html_saved: Boolean(status?.html_saved),
    pdf_saved: Boolean(status?.pdf_saved),
    image_count: discoveredImageCount,
    download_status: downloadStatus,
    raw_downloaded_count: downloadedCount,
    raw_failed_count: failedCount,
    progress_ratio: Number(progressRatio.toFixed(4)),
    top_errors: combinedErrors.slice(0, 4),
    all_errors_count: combinedErrors.length,
    checked_at: status?.checked_at || "",
    page_issue: pageIssue,
  };
}));

const batchMap = new Map();
for (const row of rows) {
  if (!batchMap.has(row.batch_id)) {
    batchMap.set(row.batch_id, {
      batch_id: row.batch_id,
      papers: 0,
      acquired: 0,
      html_saved: 0,
      pdf_saved: 0,
      image_count_total: 0,
      raw_downloaded_total: 0,
      raw_failed_total: 0,
      downloaded: 0,
      partial: 0,
      manifest_only: 0,
      review_required: 0,
      not_started: 0,
    });
  }
  const batch = batchMap.get(row.batch_id);
  batch.papers += 1;
  batch.image_count_total += row.image_count;
  batch.raw_downloaded_total += row.raw_downloaded_count;
  batch.raw_failed_total += row.raw_failed_count;
  if (row.acquisition_status === "acquired") batch.acquired += 1;
  if (row.html_saved) batch.html_saved += 1;
  if (row.pdf_saved) batch.pdf_saved += 1;
  if (row.download_status === "downloaded") batch.downloaded += 1;
  else if (row.download_status === "partial") batch.partial += 1;
  else if (row.download_status === "manifest_only") batch.manifest_only += 1;
  else if (row.download_status === "review_required") batch.review_required += 1;
  else batch.not_started += 1;
}

const batches = [...batchMap.values()].sort((a, b) => a.batch_id.localeCompare(b.batch_id));
const acquiredRows = rows.filter((row) => row.acquisition_status === "acquired");
const partialRows = rows.filter((row) => row.download_status === "partial");
const downloadedRows = rows.filter((row) => row.download_status === "downloaded");
const manifestOnlyRows = rows.filter((row) => row.download_status === "manifest_only");
const reviewRequiredRows = rows.filter((row) => row.download_status === "review_required");
const notStartedRows = rows.filter((row) => row.acquisition_status === "not_started");

const topProblemRows = [...partialRows]
  .sort((a, b) => (b.raw_failed_count - a.raw_failed_count) || (b.image_count - a.image_count))
  .slice(0, 20);

const dataset = {
  generated_at: new Date().toISOString(),
  selection_count: rows.length,
  overview: {
    acquired_papers: acquiredRows.length,
    fully_downloaded_papers: downloadedRows.length,
    partial_papers: partialRows.length,
    manifest_only_papers: manifestOnlyRows.length,
    review_required_papers: reviewRequiredRows.length,
    not_started_papers: notStartedRows.length,
    html_saved: rows.filter((row) => row.html_saved).length,
    pdf_saved: rows.filter((row) => row.pdf_saved).length,
    image_count_total: rows.reduce((sum, row) => sum + row.image_count, 0),
    raw_downloaded_total: rows.reduce((sum, row) => sum + row.raw_downloaded_count, 0),
    raw_failed_total: rows.reduce((sum, row) => sum + row.raw_failed_count, 0),
  },
  latest_logs: await readLatestLogs(),
  batches,
  top_problem_rows: topProblemRows,
  rows,
};

await fs.mkdir(uiRoot, { recursive: true });
await fs.writeFile(outPath, `window.CORE500_FIGURE_PROGRESS = ${JSON.stringify(dataset, null, 2)};\n`, "utf8");

console.log(JSON.stringify({
  outPath,
  generated_at: dataset.generated_at,
  acquired_papers: dataset.overview.acquired_papers,
  fully_downloaded_papers: dataset.overview.fully_downloaded_papers,
}, null, 2));

