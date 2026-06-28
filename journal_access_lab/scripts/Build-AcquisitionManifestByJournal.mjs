import fs from "node:fs";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const QUEUE_PATH = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "expanded_acquisition_queue_2018_2026.json",
);
const LIBRARY_ROOT = String.raw`<PAPER_LIBRARY>`;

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

function isAcquired(paperRoot) {
  const statusPath = path.join(paperRoot, "acquisition_status.json");
  if (!fs.existsSync(statusPath)) return false;
  try {
    const status = JSON.parse(stripBom(fs.readFileSync(statusPath, "utf8")));
    return Boolean(status?.pdf_saved || status?.html_saved);
  } catch {
    return false;
  }
}

const journal = String(process.argv[2] || "").trim();
if (!journal) {
  throw new Error(
    "Usage: node Build-AcquisitionManifestByJournal.mjs <journal> [outPath] [priorityCsv] [mode]",
  );
}

const outPath =
  process.argv[3] ||
  path.join(
    ROOT,
    "journal_access_lab",
    "manifests",
    `${journal.replace(/[\\/:*?"<>| ]+/g, "_")}_remaining_manifest.json`,
  );

const priorityFilter = new Set(
  String(process.argv[4] || "")
    .split(",")
    .map((x) => x.trim().toUpperCase())
    .filter(Boolean),
);

const mode = String(process.argv[5] || "remaining").trim().toLowerCase();
const queue = JSON.parse(stripBom(fs.readFileSync(QUEUE_PATH, "utf8")));

const items = queue.items
  .filter((item) => item.journal === journal)
  .filter((item) =>
    priorityFilter.size ? priorityFilter.has(String(item.acquisition_priority).toUpperCase()) : true,
  )
  .filter((item) => {
    if (mode !== "remaining") return true;
    return !isAcquired(item.paper_library_root);
  })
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
      selection_score: item.selection_score,
      deconstruction_md: item.deconstruction_md || "",
      notes: `Journal manifest for ${journal}. Score=${item.selection_score}.`,
    };
  });

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), "utf8");

console.log(
  JSON.stringify(
    {
      journal,
      mode,
      priorities: [...priorityFilter],
      count: items.length,
      manifest: outPath,
    },
    null,
    2,
  ),
);
