import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");

const targetFiles = [
  path.join(ROOT, "journal_access_lab", "manifests", "journal_inventory_targets_2018.json"),
  path.join(ROOT, "journal_access_lab", "manifests", "journal_inventory_targets_2000_2017.json"),
  path.join(ROOT, "journal_access_lab", "manifests", "journal_inventory_targets_2019_2026.json"),
];

const GRL_TEMPLATE = {
  journal: "Geophysical Research Letters",
  publisher_family: "AGU/Wiley",
  query_title: "Geophysical Research Letters",
  match_titles: ["Geophysical Research Letters"],
};

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function sortTargets(targets) {
  return targets.sort((a, b) => {
    const yearDiff = Number(a.year) - Number(b.year);
    if (yearDiff !== 0) return yearDiff;
    return String(a.journal).localeCompare(String(b.journal));
  });
}

const results = [];

for (const file of targetFiles) {
  const text = stripBom(fs.readFileSync(file, "utf8"));
  const data = JSON.parse(text);
  let changed = false;

  const hasAny = data.some((row) => String(row.journal) === GRL_TEMPLATE.journal);
  if (!hasAny) {
    const years = [...new Set(data.map((row) => Number(row.year)).filter(Number.isFinite))].sort((a, b) => a - b);
    for (const year of years) {
      data.push({
        ...GRL_TEMPLATE,
        year,
      });
    }
    changed = true;
  }

  const sorted = sortTargets(data);
  if (changed) {
    fs.writeFileSync(file, `${JSON.stringify(sorted, null, 2)}\n`, "utf8");
  }

  const count = sorted.filter((row) => String(row.journal) === GRL_TEMPLATE.journal).length;
  results.push({
    file,
    changed,
    grl_rows: count,
  });
}

console.log(JSON.stringify(results, null, 2));
