import fs from "node:fs/promises";
import path from "node:path";

const batchRoot = process.argv[2];
if (!batchRoot) {
  throw new Error("Usage: node Summarize-Core500FigureBatch.mjs <batchRoot>");
}

async function walk(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...await walk(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

const files = await walk(batchRoot);
const statusFiles = files.filter((file) => file.endsWith("acquisition_status.json"));
const rows = [];
for (const file of statusFiles) {
  const row = JSON.parse((await fs.readFile(file, "utf8")).replace(/^\uFEFF/, ""));
  rows.push(row);
}

const summary = {
  batch_root: batchRoot,
  total_status: rows.length,
  html_saved: rows.filter((r) => r.html_saved).length,
  pdf_saved: rows.filter((r) => r.pdf_saved).length,
  image_manifest_saved: rows.filter((r) => r.image_manifest_path).length,
  image_count_total: rows.reduce((sum, r) => sum + Number(r.image_count || 0), 0),
  success_titles: rows.filter((r) => r.html_saved || r.pdf_saved).map((r) => ({
    title: r.title,
    journal: r.journal,
    year: r.year,
    html_saved: r.html_saved,
    pdf_saved: r.pdf_saved,
    image_count: r.image_count,
  })),
  failed_titles: rows.filter((r) => !r.html_saved && !r.pdf_saved).map((r) => ({
    title: r.title,
    journal: r.journal,
    year: r.year,
    errors: r.errors || [],
  })),
};

console.log(JSON.stringify(summary, null, 2));

