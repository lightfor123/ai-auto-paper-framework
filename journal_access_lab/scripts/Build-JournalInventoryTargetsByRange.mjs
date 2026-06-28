import fs from "node:fs";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const BASE_TARGETS = path.join(
  ROOT,
  "journal_access_lab",
  "manifests",
  "journal_inventory_targets_2018.json",
);

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

const startYear = Number(process.argv[2] || 2000);
const endYear = Number(process.argv[3] || 2017);
const outPath =
  process.argv[4] ||
  path.join(
    ROOT,
    "journal_access_lab",
    "manifests",
    `journal_inventory_targets_${startYear}_${endYear}.json`,
  );

if (!Number.isInteger(startYear) || !Number.isInteger(endYear) || startYear > endYear) {
  throw new Error("Usage: node Build-JournalInventoryTargetsByRange.mjs <startYear> <endYear> [outPath]");
}

const baseTargets = JSON.parse(stripBom(fs.readFileSync(BASE_TARGETS, "utf8")));
const journalTemplates = [];
const seen = new Set();

for (const item of baseTargets) {
  if (seen.has(item.journal)) continue;
  seen.add(item.journal);
  journalTemplates.push({
    journal: item.journal,
    publisher_family: item.publisher_family,
    query_title: item.query_title,
    match_titles: item.match_titles,
  });
}

const targets = [];
for (let year = startYear; year <= endYear; year += 1) {
  for (const template of journalTemplates) {
    targets.push({
      ...template,
      year,
    });
  }
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(targets, null, 2), "utf8");

console.log(
  JSON.stringify(
    {
      start_year: startYear,
      end_year: endYear,
      journal_count: journalTemplates.length,
      target_count: targets.length,
      out_path: outPath,
    },
    null,
    2,
  ),
);
