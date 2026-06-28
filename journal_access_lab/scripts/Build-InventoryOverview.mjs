import fs from "node:fs";
import path from "node:path";

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function walkInventoryFiles(root) {
  const out = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkInventoryFiles(full));
    } else if (entry.isFile() && entry.name.endsWith("_inventory.json")) {
      out.push(full);
    }
  }
  return out;
}

const inventoryRoot = process.argv[2];
const outputJsonPath = process.argv[3];

if (!inventoryRoot || !outputJsonPath) {
  throw new Error(
    "Usage: node Build-InventoryOverview.mjs <inventoryRoot> <outputJsonPath>",
  );
}

const rows = walkInventoryFiles(inventoryRoot)
  .sort()
  .map((file) => {
    const inventory = JSON.parse(stripBom(fs.readFileSync(file, "utf8")));
    return {
      year: Number(inventory.year ?? path.basename(path.dirname(file))),
      journal: String(inventory.journal || ""),
      publisher_family: String(inventory.publisher_family || ""),
      article_count: Number(inventory.article_count ?? 0),
      suspicious_cap: Boolean(
        inventory.suspicious_cap ||
          inventory.article_count === 1000 ||
          inventory.article_count === 2000,
      ),
      until_date: String(inventory.until_date || ""),
      inventory_path: file,
    };
  });

fs.mkdirSync(path.dirname(outputJsonPath), { recursive: true });
fs.writeFileSync(outputJsonPath, JSON.stringify(rows, null, 2), "utf8");

console.log(
  JSON.stringify(
    {
      rows: rows.length,
      output_json_path: outputJsonPath,
    },
    null,
    2,
  ),
);
