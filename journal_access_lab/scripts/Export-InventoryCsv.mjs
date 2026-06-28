import fs from "node:fs";
import path from "node:path";

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function csvEscape(value) {
  const s = String(value ?? "");
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (entry.isFile() && entry.name.endsWith("_inventory.json")) {
      out.push(full);
    }
  }
  return out;
}

const roots = process.argv.slice(2, -1);
const outPath = process.argv[process.argv.length - 1];

if (roots.length < 1 || !outPath) {
  throw new Error(
    "Usage: node Export-InventoryCsv.mjs <inventoryRoot1> [inventoryRoot2 ...] <outCsvPath>",
  );
}

const inventoryFiles = roots.flatMap((root) => walk(root));
inventoryFiles.sort();

const headers = [
  "journal",
  "year",
  "publisher_family",
  "inventory_status",
  "inventory_generated_at",
  "inventory_until_date",
  "inventory_article_count",
  "inventory_suspicious_cap",
  "inventory_path",
  "title",
  "doi",
  "article_url",
  "month",
  "day",
  "article_type",
  "volume",
  "issue",
  "page",
  "author_names",
  "selected",
  "selection_reason",
  "access_level",
  "asset_status",
  "paper_root",
  "deconstruction_md",
  "notes",
];

const lines = [headers.join(",")];
let rowCount = 0;

for (const file of inventoryFiles) {
  const inventory = JSON.parse(stripBom(fs.readFileSync(file, "utf8")));
  for (const article of inventory.articles || []) {
    const row = [
      article.journal || inventory.journal || "",
      article.year ?? inventory.year ?? "",
      inventory.publisher_family || "",
      inventory.inventory_status || "",
      inventory.generated_at || "",
      inventory.until_date || "",
      inventory.article_count ?? "",
      inventory.suspicious_cap ?? false,
      file,
      article.title || "",
      article.doi || "",
      article.article_url || "",
      article.month ?? "",
      article.day ?? "",
      article.article_type || "",
      article.volume || "",
      article.issue || "",
      article.page || "",
      Array.isArray(article.author_names) ? article.author_names.join("; ") : "",
      article.selected ?? false,
      article.selection_reason || "",
      article.access_level || "",
      article.asset_status || "",
      article.paper_root || "",
      article.deconstruction_md || "",
      article.notes || "",
    ];
    lines.push(row.map(csvEscape).join(","));
    rowCount += 1;
  }
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\r\n"), "utf8");

console.log(
  JSON.stringify(
    {
      inventory_file_count: inventoryFiles.length,
      article_row_count: rowCount,
      out_path: outPath,
    },
    null,
    2,
  ),
);
