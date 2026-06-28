import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const selectionPath = path.join(ROOT, "journal_access_lab", "selection", "core500_recent10y_with_a1.json");
const figureRoot = path.join(ROOT, "AI-Auto-Paper-Framework", "04_Visualization", "figure_library");
const indexesRoot = path.join(figureRoot, "05_indexes");
const collectionRoot = path.join(figureRoot, "04_collections", "core500_recent10y_with_a1");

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

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? value.join(" | ") : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(rows, columns) {
  return [columns.join(","), ...rows.map((row) => columns.map((col) => csvEscape(row[col])).join(","))].join("\n");
}

async function tryReadJson(filePath) {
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
    const metadata = await tryReadJson(path.join(journalRoot, entry.name, "metadata.json"));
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
  const imageManifest = await tryReadJson(manifestPath);
  if (!Array.isArray(imageManifest)) {
    const downloadUsefulCount = getEffectiveDownloadImages(downloadManifest, true).length;
    return downloadUsefulCount || Number(status?.image_count || 0);
  }
  const manifestUsefulCount = getEffectiveUsefulImages(imageManifest).length;
  if (manifestUsefulCount > 0) return manifestUsefulCount;
  return getEffectiveDownloadImages(downloadManifest, true).length;
}

const payload = JSON.parse(stripBom(await fs.readFile(selectionPath, "utf8")));
const items = payload.items || [];

const paperManifest = await Promise.all(items.map(async (item, index) => {
  const slug = slugify(sanitizeManifestText(item.title));
  const journalSafe = item.journal.replace(/[\\/:*?"<>|]/g, "_");
  const batchNo = Math.floor(index / 20) + 1;
  const batchId = `core500_batch${String(batchNo).padStart(2, "0")}`;
  const packageRoot = await resolvePaperRoot(batchId, item.year, journalSafe, slug, item.title);
  const actualSlug = path.basename(packageRoot);
  const rawFigureDir = path.join(figureRoot, "02_raw_figures", batchId, String(item.year), journalSafe, actualSlug);
  const normalizedFigureDir = path.join(figureRoot, "03_normalized_figures", batchId, String(item.year), journalSafe, actualSlug);
  const status = await tryReadJson(path.join(packageRoot, "acquisition_status.json"));
  const downloadManifest = await tryReadJson(path.join(rawFigureDir, "download_manifest.json"));
  const imageManifest = await tryReadJson(path.join(packageRoot, "image_manifest.json"));
  let htmlText = "";
  try {
    htmlText = await fs.readFile(path.join(packageRoot, "page_snapshot.html"), "utf8");
  } catch {
    htmlText = "";
  }
  const downloadedCount = getEffectiveDownloadImages(downloadManifest, true).length;
  const failedImageCount = getEffectiveDownloadImages(downloadManifest, false).length;
  const usefulImageCount = await getUsefulImageCount(packageRoot, status, downloadManifest);
  const page_issue = detectPageIssue(htmlText, imageManifest);
  const allManifestImages = Array.isArray(imageManifest) ? imageManifest.length : 0;

  let downloadStatus = "not_started";
  if (normalizeManifestEntries(downloadManifest).length > 0) {
    if (usefulImageCount === 0 && !page_issue && looksLikeFullArticleHtml(htmlText)) {
      downloadStatus = "downloaded";
    } else if (usefulImageCount === 0) {
      downloadStatus = page_issue ? "review_required" : "manifest_only";
    } else if (downloadedCount < usefulImageCount || failedImageCount > 0) {
      downloadStatus = "partial";
    } else {
      downloadStatus = "downloaded";
    }
  } else if (status) {
    if (status.html_saved === true && !page_issue && usefulImageCount === 0 && looksLikeFullArticleHtml(htmlText)) {
      downloadStatus = "downloaded";
    } else
    if (page_issue || (allManifestImages > 0 && usefulImageCount === 0) || usefulImageCount === 0) {
      downloadStatus = "review_required";
    } else {
      downloadStatus = "manifest_only";
    }
  }

  return {
    paper_id: `core500_${String(index + 1).padStart(3, "0")}`,
    batch_id: batchId,
    batch_index: index + 1,
    source_group: item.source_group || "",
    source_priority: item.source_priority || "",
    title: item.title,
    doi: item.doi || "",
    journal: item.journal || "",
    year: item.year || "",
    selection_score: item.selection_score || "",
    primary_domain: item.primary_domain_label || item.primary_domain || "",
    primary_subtheme: item.primary_subtheme_label || item.primary_subtheme || "",
    slug: actualSlug,
    package_root: packageRoot,
    raw_figure_dir: rawFigureDir,
    normalized_figure_dir: normalizedFigureDir,
    collection_tag: "core500_recent10y_with_a1",
    acquisition_status: status ? (status.html_saved || status.pdf_saved ? "acquired" : "failed") : "not_started",
    download_status: downloadStatus,
    figure_count: usefulImageCount,
    raw_downloaded_count: downloadedCount,
    raw_failed_count: failedImageCount,
    html_saved: Boolean(status?.html_saved),
    pdf_saved: Boolean(status?.pdf_saved),
    page_issue,
  };
}));

const figureManifest = paperManifest.map((item) => ({
  paper_id: item.paper_id,
  batch_id: item.batch_id,
  figure_id: "",
  figure_label: "",
  title: item.title,
  doi: item.doi,
  journal: item.journal,
  year: item.year,
  raw_path: "",
  normalized_path: "",
  image_width: "",
  image_height: "",
  extraction_status: "pending",
  notes: "",
}));

const collectionMembership = paperManifest.map((item) => ({
  collection: "core500_recent10y_with_a1",
  paper_id: item.paper_id,
  batch_id: item.batch_id,
  title: item.title,
  journal: item.journal,
  year: item.year,
  source_group: item.source_group,
  source_priority: item.source_priority,
}));

await fs.mkdir(indexesRoot, { recursive: true });
await fs.mkdir(collectionRoot, { recursive: true });

await fs.writeFile(path.join(indexesRoot, "paper_manifest_core500.csv"), toCsv(paperManifest, [
  "paper_id",
  "batch_id",
  "batch_index",
  "source_group",
  "source_priority",
  "title",
  "doi",
  "journal",
  "year",
  "selection_score",
  "primary_domain",
  "primary_subtheme",
  "slug",
  "package_root",
  "raw_figure_dir",
  "normalized_figure_dir",
  "collection_tag",
  "acquisition_status",
  "download_status",
  "figure_count",
  "raw_downloaded_count",
  "raw_failed_count",
  "html_saved",
  "pdf_saved",
  "page_issue",
] ), "utf8");

await fs.writeFile(path.join(indexesRoot, "figure_manifest_core500.csv"), toCsv(figureManifest, [
  "paper_id",
  "batch_id",
  "figure_id",
  "figure_label",
  "title",
  "doi",
  "journal",
  "year",
  "raw_path",
  "normalized_path",
  "image_width",
  "image_height",
  "extraction_status",
  "notes",
] ), "utf8");

await fs.writeFile(path.join(indexesRoot, "collection_membership_core500.csv"), toCsv(collectionMembership, [
  "collection",
  "paper_id",
  "batch_id",
  "title",
  "journal",
  "year",
  "source_group",
  "source_priority",
] ), "utf8");

console.log(JSON.stringify({
  paper_manifest: path.join(indexesRoot, "paper_manifest_core500.csv"),
  figure_manifest: path.join(indexesRoot, "figure_manifest_core500.csv"),
  collection_membership: path.join(indexesRoot, "collection_membership_core500.csv"),
  paper_count: paperManifest.length,
}, null, 2));

