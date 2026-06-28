import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const selectionPath = path.join(ROOT, "journal_access_lab", "selection", "core500_recent10y_with_a1.json");
const outManifestPath =
  process.argv[2] ||
  path.join(ROOT, "journal_access_lab", "manifests", "core500_figure_batches", "core500_figures_batch_01.json");

const startIndex = Number(process.argv[3] || 0);
const batchSize = Number(process.argv[4] || 20);

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120);
}

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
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

function buildNatureUrls(doi) {
  const suffix = String(doi || "").split("/")[1] || "";
  if (!suffix) return null;
  return {
    article_url: `https://www.nature.com/articles/${suffix}`,
    pdf_url: `https://www.nature.com/articles/${suffix}.pdf`,
  };
}

const NATURE_JOURNALS = new Set([
  "Nature",
  "Nature Climate Change",
  "Nature Cities",
  "Nature Communications",
  "Nature Sustainability",
  "npj Urban Sustainability",
  "Communications Earth & Environment",
]);

const payload = JSON.parse(stripBom(await fs.readFile(selectionPath, "utf8")));
const items = payload.items || [];

const batch = items.slice(startIndex, startIndex + batchSize).map((item, idx) => {
  const cleanTitle = sanitizeManifestText(item.title);
  let articleUrl = item.article_url || "";
  let pdfUrl = "";
  let sourceType = "html_only";

  if (NATURE_JOURNALS.has(item.journal) && item.doi) {
    const natureUrls = buildNatureUrls(item.doi);
    if (natureUrls) {
      articleUrl = natureUrls.article_url;
      pdfUrl = natureUrls.pdf_url;
      sourceType = "html_and_pdf";
    }
  }

  return {
    year: item.year,
    journal: item.journal,
    title: cleanTitle,
    slug: slugify(cleanTitle),
    article_url: articleUrl,
    pdf_url: pdfUrl,
    source_type: sourceType,
    source_group: item.source_group || "",
    source_priority: item.source_priority || "",
    selection_score: item.selection_score || "",
    primary_domain: item.primary_domain || "",
    primary_domain_label: item.primary_domain_label || "",
    primary_subtheme: item.primary_subtheme || "",
    primary_subtheme_label: item.primary_subtheme_label || "",
    deconstruction_md: "",
    notes: sanitizeManifestText(`core500 figure acquisition batch. score=${item.selection_score}; source=${item.source_group}; batch_index=${startIndex + idx + 1}.`),
  };
});

await fs.mkdir(path.dirname(outManifestPath), { recursive: true });
await fs.writeFile(outManifestPath, JSON.stringify(batch, null, 2), "utf8");

console.log(
  JSON.stringify(
    {
      manifest: outManifestPath,
      startIndex,
      batchSize,
      actualCount: batch.length,
      firstTitle: batch[0]?.title || "",
      lastTitle: batch[batch.length - 1]?.title || "",
    },
    null,
    2,
  ),
);

