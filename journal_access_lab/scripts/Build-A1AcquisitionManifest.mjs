import fs from "node:fs/promises";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const SOURCE_JSON = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "expanded_acquisition_queue_2018_2026.json",
);
const OUT_PATH = path.join(
  ROOT,
  "journal_access_lab",
  "manifests",
  "a1_acquisition_manifest_2018_2026.json",
);

const NATURE_JOURNALS = new Set([
  "Nature",
  "Nature Climate Change",
  "Nature Cities",
  "Nature Communications",
  "Nature Sustainability",
  "npj Urban Sustainability",
  "Communications Earth & Environment",
]);

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120);
}

function buildNatureUrls(doi) {
  const suffix = String(doi).split("/")[1] || "";
  if (!suffix) return null;
  return {
    article_url: `https://www.nature.com/articles/${suffix}`,
    pdf_url: `https://www.nature.com/articles/${suffix}.pdf`,
  };
}

const queue = JSON.parse(stripBom(await fs.readFile(SOURCE_JSON, "utf8")));
const items = queue.items
  .filter((item) => item.acquisition_priority === "A1")
  .map((item) => {
    let articleUrl = item.article_url;
    let pdfUrl = "";
    let sourceType = "html_only";

    if (NATURE_JOURNALS.has(item.journal) && item.doi) {
      const nature = buildNatureUrls(item.doi);
      if (nature) {
        articleUrl = nature.article_url;
        pdfUrl = nature.pdf_url;
        sourceType = "html_and_pdf";
      }
    }

    return {
      year: item.year,
      journal: item.journal,
      title: item.title,
      slug: slugify(item.title),
      article_url: articleUrl,
      pdf_url: pdfUrl,
      source_type: sourceType,
      acquisition_priority: item.acquisition_priority,
      matched_themes: item.matched_themes,
      selection_score: item.selection_score,
      deconstruction_md: item.deconstruction_md || "",
      notes: `Expanded acquisition queue A1. Themes: ${item.matched_themes.join(" / ")}`,
    };
  });

await fs.writeFile(OUT_PATH, JSON.stringify(items, null, 2), "utf8");
console.log(JSON.stringify({ manifest: OUT_PATH, count: items.length }, null, 2));
