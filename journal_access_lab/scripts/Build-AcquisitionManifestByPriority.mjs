import fs from "node:fs/promises";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const SOURCE_JSON = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "expanded_acquisition_queue_2018_2026.json",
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
  const suffix = String(doi || "").split("/")[1] || "";
  if (!suffix) return null;
  return {
    article_url: `https://www.nature.com/articles/${suffix}`,
    pdf_url: `https://www.nature.com/articles/${suffix}.pdf`,
  };
}

const priority = String(process.argv[2] || "A1").trim().toUpperCase();
const outPath =
  process.argv[3] ||
  path.join(
    ROOT,
    "journal_access_lab",
    "manifests",
    `${priority.toLowerCase()}_acquisition_manifest_2018_2026.json`,
  );

const queue = JSON.parse(stripBom(await fs.readFile(SOURCE_JSON, "utf8")));
const items = queue.items
  .filter((item) => String(item.acquisition_priority).toUpperCase() === priority)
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
      acquisition_priority: priority,
      selection_score: item.selection_score,
      deconstruction_md: item.deconstruction_md || "",
      notes: `Expanded acquisition queue ${priority}. Score=${item.selection_score}.`,
    };
  });

await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, JSON.stringify(items, null, 2), "utf8");

console.log(
  JSON.stringify(
    {
      priority,
      manifest: outPath,
      count: items.length,
    },
    null,
    2,
  ),
);
