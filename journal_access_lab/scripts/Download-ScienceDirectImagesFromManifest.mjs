import fs from "node:fs";
import path from "node:path";

function usage() {
  console.error("Usage: node scripts/Download-ScienceDirectImagesFromManifest.mjs --image-manifest <image_manifest.json> --out-dir <dir> --article-url <url>");
}

function parseArgs(argv) {
  const args = { imageManifest: "", outDir: "", articleUrl: "", limit: 0 };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--image-manifest") args.imageManifest = argv[++i] || "";
    else if (arg === "--out-dir") args.outDir = argv[++i] || "";
    else if (arg === "--article-url") args.articleUrl = argv[++i] || "";
    else if (arg === "--limit") args.limit = Number(argv[++i] || 0);
    else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
  }
  return args;
}

function extractPii(value) {
  const text = String(value || "");
  const articleMatch = text.match(/sciencedirect\.com\/science\/article\/(?:abs\/)?pii\/([^/?#]+)/i);
  if (articleMatch) return articleMatch[1];
  const imageMatch = text.match(/1-s2\.0-([A-Z0-9]+)-/i);
  return imageMatch ? imageMatch[1] : "";
}

function imageCode(value) {
  const match = String(value || "").match(/1-s2\.0-[A-Z0-9]+-((?:gr|fx|b)\d+)(?:_lrg)?\.(?:jpg|jpeg|png|gif|webp|sml)/i);
  return match ? match[1].toLowerCase() : "";
}

function urlScore(url) {
  const lower = String(url || "").toLowerCase();
  let score = 0;
  if (/_lrg\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)/.test(lower)) score += 10000;
  if (/\.(jpg|jpeg|png|webp)(?:$|\?)/.test(lower)) score += 4000;
  if (/\.sml(?:$|\?)/.test(lower)) score -= 9000;
  if (/\/content\/image\//.test(lower)) score += 2000;
  if (/sciencedirect\.com\/science\/article\//.test(lower)) score -= 20000;
  return score + lower.length / 1000;
}

function chooseUrl(image, pii) {
  const candidates = [];
  const add = (value) => {
    const url = typeof value === "string" ? value : value?.url || value?.href || "";
    if (!url) return;
    if (!String(url).includes(pii)) return;
    if (!imageCode(url)) return;
    candidates.push(url);
  };
  add(image.preferred_src);
  add(image.src);
  for (const candidate of image.candidate_urls || []) add(candidate);
  for (const candidate of image.download_candidates || []) add(candidate);
  for (const candidate of image.srcset || []) add(candidate);

  candidates.sort((a, b) => urlScore(b) - urlScore(a));
  return candidates[0] || "";
}

function usefulAlt(value) {
  const lower = String(value || "").toLowerCase();
  return !/(logo|cover|plumx|feedback|science direct|elsevier|relx|cookie|crossmark)/.test(lower);
}

function sanitize(value) {
  const cleaned = String(value || "image")
    .replace(/[\\/:*?"<>|]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned.slice(0, 72) || "image";
}

function extensionFromUrl(url) {
  try {
    const ext = path.extname(new URL(url).pathname).toLowerCase();
    if (ext === ".sml") return ".jpg";
    return ext || ".bin";
  } catch {
    return ".bin";
  }
}

function imageDimensions(buffer) {
  if (buffer.length >= 24 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { type: "png", width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer.length >= 10 && buffer.subarray(0, 3).toString("ascii") === "GIF") {
    return { type: "gif", width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }
  if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (length < 2) break;
      if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
        return { type: "jpg", width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      offset += 2 + length;
    }
    return { type: "jpg", width: 0, height: 0 };
  }
  return { type: "unknown", width: 0, height: 0 };
}

async function downloadImage(url, outPath, referer) {
  const res = await fetch(url, {
    headers: {
      Referer: referer,
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0",
      Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
    },
  });
  const buffer = Buffer.from(await res.arrayBuffer());
  const dims = imageDimensions(buffer);
  if (!res.ok || buffer.length < 512 || dims.type === "unknown") throw new Error(`invalid_image:${res.status}:${buffer.length}:${dims.type}`);
  fs.writeFileSync(outPath, buffer);
  return { status: res.status, bytes: buffer.length, ...dims };
}

const args = parseArgs(process.argv.slice(2));
if (!args.imageManifest || !args.outDir || !args.articleUrl) {
  usage();
  process.exit(1);
}

const pii = extractPii(args.articleUrl);
const images = JSON.parse(fs.readFileSync(path.resolve(args.imageManifest), "utf8").replace(/^\uFEFF/, ""));
fs.mkdirSync(path.resolve(args.outDir), { recursive: true });

const chosen = new Map();
for (const image of images) {
  if (!usefulAlt(image.alt)) continue;
  const url = chooseUrl(image, pii);
  if (!url) continue;
  const code = imageCode(url);
  if (!code) continue;
  const prior = chosen.get(code);
  if (!prior || urlScore(url) > urlScore(prior.url)) chosen.set(code, { image, code, url });
}

let rows = [...chosen.values()].sort((a, b) => Number(a.image.index || 0) - Number(b.image.index || 0));
if (args.limit > 0) rows = rows.slice(0, args.limit);

const manifest = [];
for (const [order, row] of rows.entries()) {
  const ext = extensionFromUrl(row.url);
  const outPath = path.join(path.resolve(args.outDir), `fig_${String(order + 1).padStart(2, "0")}_${row.code}_${sanitize(row.image.alt)}${ext}`);
  const result = { index: row.image.index, code: row.code, alt: row.image.alt, url: row.url, output: outPath, ok: false };
  try {
    Object.assign(result, await downloadImage(row.url, outPath, args.articleUrl), { ok: true });
  } catch (error) {
    result.error = error.message;
  }
  manifest.push(result);
}

const summary = {
  pii,
  source_count: images.length,
  selected_count: rows.length,
  ok_count: manifest.filter((row) => row.ok).length,
  output_dir: path.resolve(args.outDir),
  manifest: path.join(path.resolve(args.outDir), "download_manifest.json"),
};
fs.writeFileSync(summary.manifest, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ summary, results: manifest }, null, 2));
