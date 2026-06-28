import fs from "node:fs/promises";
import path from "node:path";

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

const manifestPath = process.argv[2];
const outDir = process.argv[3];
const batchSize = Number(process.argv[4] || 10);
const batchPrefix = process.argv[5] || "batch";

if (!manifestPath || !outDir) {
  throw new Error("Usage: node Split-ManifestByBatch.mjs <manifestPath> <outDir> [batchSize] [batchPrefix]");
}

const items = JSON.parse(stripBom(await fs.readFile(manifestPath, "utf8")));
await fs.mkdir(outDir, { recursive: true });

const summary = [];
for (let i = 0; i < items.length; i += batchSize) {
  const batch = items.slice(i, i + batchSize);
  const index = String(Math.floor(i / batchSize) + 1).padStart(2, "0");
  const batchName = `${batchPrefix}_${index}`;
  const outPath = path.join(outDir, `${batchName}.json`);
  await fs.writeFile(outPath, JSON.stringify(batch, null, 2), "utf8");
  summary.push({
    batch: batchName,
    path: outPath,
    count: batch.length,
    firstTitle: batch[0]?.title || "",
    lastTitle: batch[batch.length - 1]?.title || "",
  });
}

await fs.writeFile(
  path.join(outDir, "batch_summary.json"),
  JSON.stringify(summary, null, 2),
  "utf8",
);

console.log(JSON.stringify(summary, null, 2));
