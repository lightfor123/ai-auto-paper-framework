import fs from "node:fs";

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

const outPath = process.argv[2];
const inputPaths = process.argv.slice(3);

if (!outPath || inputPaths.length === 0) {
  throw new Error(
    "Usage: node Export-InventorySummaryCsv.mjs <outCsvPath> <summaryJson1> [summaryJson2 ...]",
  );
}

const headers = [
  "journal",
  "year",
  "publisher_family",
  "article_count",
  "until_date",
  "suspicious_cap",
  "inventory_path",
];

const all = [];
for (const p of inputPaths) {
  const rows = JSON.parse(stripBom(fs.readFileSync(p, "utf8")));
  all.push(...rows);
}

const lines = [headers.join(",")];
for (const row of all) {
  lines.push(headers.map((h) => csvEscape(row[h])).join(","));
}

fs.writeFileSync(outPath, lines.join("\r\n"), "utf8");
console.log(
  JSON.stringify(
    {
      rows: all.length,
      out_path: outPath,
    },
    null,
    2,
  ),
);
