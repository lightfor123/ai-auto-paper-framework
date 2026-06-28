import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PORT = 9332;
const TARGET_ID = process.argv[2] || "25108064382A469BA8EEE5B2B279FBD4";
const PACKAGE_ROOT = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "04_Visualization",
  "figure_library",
  "01_paper_packages",
  "core500_batch02",
  "2018",
  "Environmental Research Letters",
  "engagement_of_scientific_community_and_transparency_in_c_accounting_the_brazilian_case_for_anthropogenic_greenhouse_gas_",
);
const RAW_DIR = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "04_Visualization",
  "figure_library",
  "02_raw_figures",
  "core500_batch02",
  "2018",
  "Environmental Research Letters",
  "engagement_of_scientific_community_and_transparency_in_c_accounting_the_brazilian_case_for_anthropogenic_greenhouse_gas_",
);
const SNAPSHOT_PATH = path.join(PACKAGE_ROOT, "page_snapshot.html");
const IMAGE_MANIFEST_PATH = path.join(PACKAGE_ROOT, "image_manifest.json");
const STATUS_PATH = path.join(PACKAGE_ROOT, "acquisition_status.json");
const DOWNLOAD_MANIFEST_PATH = path.join(RAW_DIR, "download_manifest.json");

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP_${res.status}_${url}`);
  return res.json();
}

async function connectWs(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  return ws;
}

function createRpc(ws) {
  let nextId = 1;
  const pending = new Map();
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    }
  });
  return function rpc(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  };
}

async function evaluateJson(rpc, expression) {
  const resp = await rpc("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  const value = resp?.result?.result?.value;
  return typeof value === "string" ? JSON.parse(value) : value;
}

function safeName(index, alt) {
  let stem = String(alt || "")
    .replace(/[\\/:*?"<>|]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!stem) stem = `figure_${index}`;
  if (stem.length > 72) stem = stem.slice(0, 72);
  return `img_${String(index).padStart(3, "0")}_${stem}.png`;
}

async function refreshFigureState(rpc, src) {
  return evaluateJson(rpc, `
(() => {
  const target = ${JSON.stringify(src)};
  const img = [...document.images].find((node) => {
    const actual = node.getAttribute('data-src') || node.currentSrc || node.src || '';
    return actual === target;
  });
  if (!img) return JSON.stringify({ found: false });
  const rect = img.getBoundingClientRect();
  return JSON.stringify({
    found: true,
    src: img.getAttribute('data-src') || img.currentSrc || img.src || '',
    width: img.naturalWidth || img.width || 0,
    height: img.naturalHeight || img.height || 0,
    x: rect.left + window.scrollX,
    y: rect.top + window.scrollY,
    renderedWidth: rect.width,
    renderedHeight: rect.height
  });
})()
`);
}

async function main() {
  const targets = await getJson(`http://127.0.0.1:${PORT}/json/list`);
  const target = targets.find((t) => t.id === TARGET_ID) || targets.find((t) => String(t.url).includes("1748-9326/aabb37"));
  if (!target) throw new Error("ERL target not found");
  const ws = await connectWs(target.webSocketDebuggerUrl);
  try {
    const rpc = createRpc(ws);
    await rpc("Page.enable");
    await rpc("Runtime.enable");
    if (TARGET_ID !== "25108064382A469BA8EEE5B2B279FBD4") {
      await rpc("Page.navigate", { url: "https://iopscience.iop.org/article/10.1088/1748-9326/aabb37" });
      await new Promise((r) => setTimeout(r, 6000));
    }

    const article = await evaluateJson(rpc, `
(() => {
  const html = document.documentElement ? document.documentElement.outerHTML : '';
  const nodes = [...document.querySelectorAll('figure img.panzoom, figure img, .fig-wrapper img, .wd-jnl-art-text figure img')];
  const figs = nodes
    .map((img, idx) => {
      const rect = img.getBoundingClientRect();
      const actualSrc = img.getAttribute('data-src') || img.currentSrc || img.src || '';
      return {
        index: idx + 1,
        src: actualSrc,
        alt: img.alt || '',
        width: img.naturalWidth || img.width || 0,
        height: img.naturalHeight || img.height || 0,
        x: rect.left + window.scrollX,
        y: rect.top + window.scrollY,
        renderedWidth: rect.width,
        renderedHeight: rect.height
      };
    })
    .filter((img) => /content\\.cld\\.iop\\.org/i.test(img.src));
  return JSON.stringify({
    title: document.title || '',
    href: location.href,
    html,
    figs
  });
})()
`);

    if (!article?.figs?.length) {
      console.log(JSON.stringify({
        href: article?.href || "",
        title: article?.title || "",
        figure_count: article?.figs?.length || 0,
        sample_html: String(article?.html || "").slice(0, 3000),
      }, null, 2));
      throw new Error("no figure images found on live ERL page");
    }

    await fs.mkdir(PACKAGE_ROOT, { recursive: true });
    await fs.mkdir(RAW_DIR, { recursive: true });
    await fs.writeFile(SNAPSHOT_PATH, article.html, "utf8");
    await fs.writeFile(IMAGE_MANIFEST_PATH, `${JSON.stringify(article.figs, null, 2)}\n`, "utf8");

    const rows = [];
    for (const fig of article.figs) {
      await evaluateJson(rpc, `
(() => {
  const src = ${JSON.stringify(fig.src)};
  const img = [...document.images].find((node) => {
    const actual = node.getAttribute('data-src') || node.currentSrc || node.src || '';
    return actual === src;
  });
  if (img) img.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
  return JSON.stringify({ ok: true });
})()
`);
      await new Promise((r) => setTimeout(r, 1200));
      const live = await refreshFigureState(rpc, fig.src);
      const width = Math.max(1, Math.ceil(Number(live.renderedWidth || live.width || fig.renderedWidth || fig.width || 1)));
      const height = Math.max(1, Math.ceil(Number(live.renderedHeight || live.height || fig.renderedHeight || fig.height || 1)));
      const x = Math.max(0, Number(live.x ?? fig.x ?? 0));
      const y = Math.max(0, Number(live.y ?? fig.y ?? 0));
      const png = await rpc("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: true,
        clip: {
          x,
          y,
          width,
          height,
          scale: 1,
        },
      });
      const outPath = path.join(RAW_DIR, safeName(fig.index, fig.alt));
      await fs.writeFile(outPath, Buffer.from(png.result.data, "base64"));
      rows.push({
        index: fig.index,
        src: fig.src,
        alt: fig.alt,
        width: live.width || fig.width,
        height: live.height || fig.height,
        saved: true,
        path: outPath,
        error: "",
      });
    }

    await fs.writeFile(DOWNLOAD_MANIFEST_PATH, `${JSON.stringify(rows, null, 2)}\n`, "utf8");

    const status = JSON.parse(stripBom(await fs.readFile(STATUS_PATH, "utf8")));
    status.article_url = article.href;
    status.html_saved = true;
    status.html_path = SNAPSHOT_PATH;
    status.image_manifest_path = IMAGE_MANIFEST_PATH;
    status.image_count = rows.length;
    status.errors = [];
    status.checked_at = new Date().toISOString().replace("T", " ").slice(0, 19);
    await fs.writeFile(STATUS_PATH, `${JSON.stringify(status, null, 2)}\n`, "utf8");

    console.log(JSON.stringify({
      href: article.href,
      title: article.title,
      image_count: rows.length,
      saved_count: rows.length,
    }, null, 2));
  } finally {
    ws.close();
  }
}

await main();
