import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const MANIFEST_PATH = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "04_Visualization",
  "figure_library",
  "05_indexes",
  "paper_manifest_core500.csv",
);
const argv = process.argv.slice(2);
let PORT = Number(process.env.CDP_PORT || 9332);
const paperIdArgs = [];
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === "--port" && i + 1 < argv.length) {
    PORT = Number(argv[i + 1] || PORT);
    i += 1;
    continue;
  }
  paperIdArgs.push(arg);
}
const SUPPORTED_JOURNALS = new Set([
  "Environmental Research Letters",
]);
const PAPER_IDS = new Set(paperIdArgs.filter(Boolean));

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  const [header, ...body] = rows;
  return body
    .filter((r) => r.length && r.some((v) => v !== ""))
    .map((r) => Object.fromEntries(header.map((h, idx) => [h, r[idx] ?? ""])));
}

async function readJson(filePath) {
  return JSON.parse(stripBom(await fs.readFile(filePath, "utf8")));
}

function safeImageName(index, src, ext = "") {
  let stem = "figure";
  try {
    const url = new URL(src);
    stem = path.basename(url.pathname, path.extname(url.pathname)) || stem;
  } catch {}
  const finalExt = ext || path.extname(String(src || "")) || ".jpg";
  return `img_${String(index).padStart(3, "0")}_${stem}${finalExt}`;
}

function extFromUrl(url = "") {
  try {
    const parsed = new URL(url);
    const ext = path.extname(parsed.pathname).toLowerCase();
    if (ext) return ext;
  } catch {}
  return ".jpg";
}

function extFromContentType(contentType = "", src = "") {
  const lower = String(contentType).toLowerCase();
  if (lower.includes("image/png")) return ".png";
  if (lower.includes("image/jpeg") || lower.includes("image/jpg")) return ".jpg";
  if (lower.includes("image/gif")) return ".gif";
  if (lower.includes("image/webp")) return ".webp";
  return extFromUrl(src);
}

function resolveFigureLibraryPath(filePath) {
  const candidate = String(filePath || "");
  if (!candidate) return candidate;
  const legacyRoot = path.join(path.dirname(path.dirname(ROOT)), "AI-Auto-Paper-Framework");
  const currentRoot = path.join(ROOT, "AI-Auto-Paper-Framework");
  if (candidate.startsWith(legacyRoot)) {
    return path.join(currentRoot, candidate.slice(legacyRoot.length).replace(/^[/\\]+/, ""));
  }
  return candidate;
}

async function getJson(url, opts = {}) {
  const res = await fetch(url, opts);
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
  const subscribers = new Set();
  ws.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.method) {
      for (const subscriber of subscribers) {
        try {
          subscriber(payload);
        } catch {}
      }
    }
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message || "cdp_error"));
      else resolve(payload);
    }
  });
  function rpc(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  return { rpc, subscribe };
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

async function waitForReady(rpc) {
  const expr = `
(() => JSON.stringify({
  href: location.href,
  title: document.title || "",
  htmlLength: document.documentElement ? document.documentElement.outerHTML.length : 0,
  imageCount: document.images.length,
  challenge: /captcha|please can you confirm you are a human|radware|cloudflare|turnstile/i.test((document.title || "") + "\\n" + (document.body ? document.body.innerText.slice(0, 4000) : "")),
  articleBody: Boolean(document.querySelector('.article-text, article, .wd-jnl-art-text, .main'))
}))()
`;
  for (let i = 0; i < 12; i += 1) {
    await new Promise((r) => setTimeout(r, 1500));
    const value = await evaluateJson(rpc, expr);
    if (!value.challenge && value.htmlLength > 50000 && value.imageCount > 3 && value.articleBody) {
      return value;
    }
  }
  return evaluateJson(rpc, expr);
}

function isUsefulFigureUrl(url) {
  const lower = String(url || "").toLowerCase();
  if (!lower) return false;
  if (!/content\.cld\.iop\.org/.test(lower)) return false;
  if (/license|eqn|equation|supp|cover|banner|header|logo|icon|crossmark|altmetric|cookie|physicsworld/.test(lower)) return false;
  return /(f\d+(_online|_hr)?\.(jpg|jpeg|png|gif|webp))/.test(lower);
}

function normalizeFigureUrl(url) {
  const text = String(url || "");
  if (!text) return "";
  const matches = Array.from(
    text.matchAll(/https?:\/\/content\.cld\.iop\.org[^"'`\s<>)\]]+/gi),
    (match) => match[0],
  );
  const candidates = matches.length ? matches : [text];
  let best = "";
  let bestScore = Number.MIN_SAFE_INTEGER;
  for (const candidate of candidates) {
    const value = String(candidate || "");
    if (!value || value.startsWith("data:image/")) continue;
    let score = 0;
    const lower = value.toLowerCase();
    if (/_hr\.(jpg|jpeg|png|gif|webp)(?:$|\?)/.test(lower)) score += 22000;
    if (/_online\.(jpg|jpeg|png|gif|webp)(?:$|\?)/.test(lower)) score += 12000;
    if (/\.(jpg|jpeg|png|webp)(?:$|\?)/.test(lower)) score += 5000;
    if (/thumb|preview|small/.test(lower)) score -= 7000;
    if (score > bestScore || (score === bestScore && value.length > best.length)) {
      best = value;
      bestScore = score;
    }
  }
  if (!best) return "";
  if (/_online\./i.test(best)) {
    return best.replace(/_online\./i, "_hr.");
  }
  return best;
}

function dedupeBySrc(images) {
  const seen = new Set();
  const out = [];
  for (const image of images) {
    const key = String(image.src || "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(image);
  }
  return out;
}

async function collectFigureImages(rpc) {
  const expr = `
(() => {
  const figures = [];
  const nodes = document.querySelectorAll('figure, .article-text figure, [data-toolbar-type="figure"]');
  let index = 1;
  for (const node of nodes) {
    const sources = new Set();
    const imgNodes = node.querySelectorAll('img');
    for (const img of imgNodes) {
      const direct = img.getAttribute('data-src') || img.currentSrc || img.src || '';
      if (direct) sources.add(direct);
    }
    const linkNodes = node.querySelectorAll('a[href]');
    for (const link of linkNodes) {
      const href = link.href || link.getAttribute('href') || '';
      if (href) sources.add(href);
    }
    const dataset = [
      node.getAttribute('data-toolbar-img') || '',
      node.getAttribute('data-zoom') || '',
      node.getAttribute('data-full') || '',
      node.getAttribute('data-src') || '',
      node.outerHTML || ''
    ];
    for (const item of dataset) {
      if (item) sources.add(item);
    }
    const figcaption = node.querySelector('figcaption');
    const alt = figcaption?.innerText?.trim() || node.getAttribute('data-toolbar-title') || '';
    for (const raw of sources) {
      figures.push({
        index: index,
        src: raw,
        alt,
        width: 0,
        height: 0,
      });
    }
    index += 1;
  }
  return JSON.stringify(figures);
})()
`;
  const raw = await evaluateJson(rpc, expr);
  return dedupeBySrc(
    raw
      .map((item, idx) => {
        const src = normalizeFigureUrl(item.src);
        const preferredSrc = /_online\./i.test(src) ? src.replace(/_online\./i, "_hr.") : src;
        return {
          index: Number(item.index || idx + 1),
          src: preferredSrc,
          original_src: src,
          preferred_src: preferredSrc,
          candidate_urls: Array.from(new Set([src, preferredSrc].filter(Boolean))),
          alt: String(item.alt || "").replace(/\s+/g, " ").trim(),
          width: Number(item.width || 0),
          height: Number(item.height || 0),
        };
      })
      .filter((item) => isUsefulFigureUrl(item.src))
      .map((item, idx) => ({ ...item, index: idx + 1 })),
  );
}

async function fetchBinaryViaDirectTarget(src) {
  const target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" });
  const ws = await connectWs(target.webSocketDebuggerUrl);
  try {
    const { rpc, subscribe } = createRpc(ws);
    await rpc("Page.enable");
    await rpc("Network.enable");
    await rpc("Page.navigate", { url: src });
    const hit = await new Promise(async (resolve) => {
      let done = false;
      const off = subscribe((payload) => {
        if (payload.method !== "Network.responseReceived") return;
        const p = payload.params || {};
        if (String(p.response?.url || "").startsWith(src)) {
          done = true;
          off();
          resolve({
            requestId: p.requestId,
            mimeType: p.response?.mimeType || "",
            status: p.response?.status || 0,
            finalUrl: p.response?.url || src,
          });
        }
      });
      await new Promise((r) => setTimeout(r, 3000));
      if (!done) {
        off();
        resolve(null);
      }
    });
    if (!hit) {
      return { ok: false, error: "no_network_response" };
    }
    const body = await rpc("Network.getResponseBody", { requestId: hit.requestId });
    return {
      ok: true,
      base64: body.result.body,
      base64Encoded: Boolean(body.result.base64Encoded),
      contentType: hit.mimeType,
      finalUrl: hit.finalUrl,
      status: hit.status,
    };
  } finally {
    try {
      ws.close();
      await new Promise((resolve) => setTimeout(resolve, 150));
    } catch {}
    await closeTarget(target.id);
  }
}

async function fetchBinaryDirect(src) {
  const res = await fetch(src, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
      "referer": "https://iopscience.iop.org/",
    },
  });
  if (!res.ok) {
    return { ok: false, error: `http_${res.status}`, status: res.status, contentType: res.headers.get("content-type") || "", finalUrl: res.url || src };
  }
  const buf = Buffer.from(await res.arrayBuffer());
  return {
    ok: true,
    base64: buf.toString("base64"),
    base64Encoded: true,
    contentType: res.headers.get("content-type") || "",
    finalUrl: res.url || src,
    status: res.status,
  };
}

async function findOrCreateTarget(articleUrl, doi) {
  const targets = await getJson(`http://127.0.0.1:${PORT}/json/list`);
  let target =
    targets.find((t) => t.type === "page" && (String(t.url).includes(doi) || String(t.url).includes(articleUrl))) ||
    targets.find((t) => t.type === "page" && String(t.url).includes("iopscience.iop.org/article/"));
  let created = false;
  if (!target) {
    const encoded = encodeURIComponent(articleUrl);
    target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encoded}`, { method: "PUT" });
    created = true;
  }
  return { target, created };
}

async function closeTarget(id) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`);
  } catch {}
}

async function main() {
  const csv = await fs.readFile(MANIFEST_PATH, "utf8");
  const rows = parseCsv(csv).filter((row) =>
    SUPPORTED_JOURNALS.has(row.journal) &&
    (
      (PAPER_IDS.size === 0 && (row.download_status === "partial" || row.download_status === "manifest_only")) ||
      (PAPER_IDS.size > 0 && PAPER_IDS.has(row.paper_id))
    )
  );

  for (const row of rows) {
    let ws;
    let created = false;
    let target;
    try {
      const paperRoot = resolveFigureLibraryPath(row.package_root);
      const rawDir = resolveFigureLibraryPath(row.raw_figure_dir);
      const statusPath = path.join(paperRoot, "acquisition_status.json");
      const status = await readJson(statusPath);
      console.log(`BEGIN ${row.paper_id} | ${row.title}`);

      ({ target, created } = await findOrCreateTarget(status.article_url, row.doi));
      ws = await connectWs(target.webSocketDebuggerUrl);
      const { rpc } = createRpc(ws);
      await rpc("Page.enable");
      await rpc("Runtime.enable");
      if (!created) {
        try {
          await rpc("Page.navigate", { url: status.article_url });
        } catch {}
      }
      const ready = await waitForReady(rpc);
      if (ready.challenge) {
        throw new Error(`challenge_page_${ready.title}`);
      }

      const figures = await collectFigureImages(rpc);
      if (!figures.length) {
        throw new Error("no_useful_figures_found");
      }

      const imageManifestPath = path.join(paperRoot, "image_manifest.json");
      await fs.writeFile(imageManifestPath, `${JSON.stringify(figures, null, 2)}\n`, "utf8");

      status.article_url = ready.href || status.article_url;
      status.html_saved = true;
      status.image_manifest_path = imageManifestPath;
      status.image_count = figures.length;
      status.errors = [];
      status.checked_at = new Date().toISOString().replace("T", " ").slice(0, 19);
      await fs.writeFile(statusPath, `${JSON.stringify(status, null, 2)}\n`, "utf8");

      const downloadManifestPath = path.join(rawDir, "download_manifest.json");
      const results = [];
      await fs.mkdir(rawDir, { recursive: true });

      for (const image of figures) {
        const src = String(image.preferred_src || image.src || "");
        const record = {
          index: image.index,
          src,
          original_src: String(image.original_src || image.src || ""),
          preferred_src: String(image.preferred_src || image.src || ""),
          candidate_urls: Array.isArray(image.candidate_urls) ? image.candidate_urls : [],
          alt: image.alt || "",
          width: image.width || 0,
          height: image.height || 0,
          saved: false,
          path: "",
          error: "",
        };
        try {
          let payload = await fetchBinaryDirect(src);
          if (!payload.ok) {
            payload = await fetchBinaryViaDirectTarget(src);
          }
          if (!payload.ok) {
            record.error = payload.error || `browser_fetch_status_${payload.status}`;
          } else {
            const ext = extFromContentType(payload.contentType, payload.finalUrl || src);
            const outPath = path.join(rawDir, safeImageName(image.index, payload.finalUrl || src, ext));
            const buffer = payload.base64Encoded === false ? Buffer.from(payload.base64) : Buffer.from(payload.base64, "base64");
            await fs.writeFile(outPath, buffer);
            record.path = outPath;
            record.saved = true;
          }
        } catch (error) {
          record.error = String(error?.message || error);
        }
        results.push(record);
      }

      await fs.writeFile(downloadManifestPath, `${JSON.stringify(results, null, 2)}\n`, "utf8");
      console.log(`${row.paper_id} | ${row.title} | downloaded=${results.filter((x) => x.saved).length}`);
    } catch (error) {
      console.log(`FAIL ${row.paper_id} | ${error?.message || error}`);
    } finally {
      if (ws) {
        try {
          ws.close();
          await new Promise((resolve) => setTimeout(resolve, 150));
        } catch {}
      }
      if (created && target?.id) await closeTarget(target.id);
    }
  }
}

await main();
