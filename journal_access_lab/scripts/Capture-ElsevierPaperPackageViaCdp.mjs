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
const PORT = Number(process.argv[2] || 9333);
const PAPER_IDS = new Set(process.argv.slice(3).filter(Boolean));

if (PAPER_IDS.size === 0) {
  console.error("usage: node Capture-ElsevierPaperPackageViaCdp.mjs <port> <paper_id> [paper_id...]");
  process.exit(1);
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

function nowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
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

async function closeTarget(id) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`);
  } catch {}
}

const SNAPSHOT_EXPR = `
(() => {
  function abs(url) {
    if (!url) return "";
    try { return new URL(url, location.href).href; } catch { return url; }
  }
  function cleanText(value) {
    return String(value || "").replace(/\\s+/g, " ").trim();
  }
  function isImageLike(url) {
    const lower = String(url || "").toLowerCase();
    return (
      lower.startsWith("data:image/") ||
      /\\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\\?)/.test(lower) ||
      /\\/content\\/image\\//.test(lower)
    );
  }
  function parseSrcset(value) {
    if (!value) return [];
    return String(value)
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const segs = part.split(/\\s+/).filter(Boolean);
        const url = abs(segs[0] || "");
        const descriptor = segs[1] || "";
        let score = 0;
        if (/^\\d+w$/i.test(descriptor)) score = parseInt(descriptor, 10) || 0;
        else if (/^\\d+(\\.\\d+)?x$/i.test(descriptor)) score = Math.round((parseFloat(descriptor) || 0) * 1000);
        return { url, descriptor, score };
      })
      .filter((item) => item.url);
  }
  function buildFigureLinkCandidates(figure) {
    if (!figure) return [];
    const links = [];
    for (const anchor of figure.querySelectorAll("a[href]")) {
      const href = abs(anchor.getAttribute("href") || anchor.href || "");
      if (!href) continue;
      const label = cleanText([
        anchor.textContent || "",
        anchor.getAttribute("title") || "",
        anchor.getAttribute("aria-label") || "",
      ].join(" "));
      let score = 0;
      if (/high[-\\s]?res|hi[-\\s]?res|original/.test(label)) score += 26000;
      else if (/full[-\\s]?size|full[-\\s]?image|view larger|open in figure viewer|download/.test(label)) score += 18000;
      links.push({ url: href, score, text: label });
    }
    return links;
  }
  function buildElsevierCandidates(url) {
    const out = [];
    const absolute = abs(url);
    if (!absolute) return out;
    if (/\\/content\\/image\\/.+-(?:gr|fx)\\d+\\.sml(?:$|\\?)/i.test(absolute)) {
      out.push({ url: absolute.replace(/\\.sml(?=$|\\?)/i, ".jpg"), score: 17000, text: "elsevier-full-size" });
      out.push({ url: absolute.replace(/-((?:gr|fx)\\d+)\\.sml(?=$|\\?)/i, "-$1_lrg.jpg"), score: 22000, text: "elsevier-high-res" });
    }
    if (/\\/content\\/image\\/.+-(?:gr|fx)\\d+\\.jpg(?:$|\\?)/i.test(absolute) && !/-(?:gr|fx)\\d+_lrg\\.jpg/i.test(absolute)) {
      out.push({ url: absolute.replace(/-((?:gr|fx)\\d+)\\.jpg(?=$|\\?)/i, "-$1_lrg.jpg"), score: 20000, text: "elsevier-high-res" });
    }
    return out;
  }
  function choosePreferred(candidates) {
    function mediaHint(url) {
      const lower = String(url || "").toLowerCase();
      let hint = 0;
      if (/\\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\\?)/.test(lower)) hint += 5000;
      if (/\\/content\\/image\\//.test(lower)) hint += 4000;
      if (/(_lrg|[._-]lrg)\\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\\?)/.test(lower)) hint += 22000;
      if (/(high[-_\\s]?res|hires|full[-_\\s]?size|full[-_\\s]?image|original)(?:[./?_ -]|$)/.test(lower)) hint += 16000;
      if (/data:image\\//.test(lower)) hint += 12000;
      if (/\\.sml(?:$|\\?)/.test(lower)) hint -= 12000;
      if (/(?:^|[._-])(thumb|thumbnail|preview)(?:[._-]|$)/.test(lower)) hint -= 7000;
      if (/\\/content\\/image\\//.test(lower)) hint += 4000;
      if ((/(?:[#?&]fig\\d+\\b)|\\/science\\/article\\/pii\\//.test(lower)) && !isImageLike(lower)) hint -= 6000;
      if (!isImageLike(lower)) hint -= 10000;
      return hint;
    }
    const ranked = [];
    for (const candidate of candidates) {
      if (!candidate) continue;
      const items = Array.isArray(candidate) ? candidate : [candidate];
      for (const item of items) {
        const url = typeof item === "string" ? abs(item) : abs(item.url || "");
        if (!url) continue;
        const label = typeof item === "string" ? "" : cleanText(item.text || item.title || item.label || "");
        let score = (typeof item === "string" ? 0 : Number(item.score || 0)) + mediaHint(url);
        if (/high[-\\s]?res|hi[-\\s]?res|original/.test(label)) score += 24000;
        else if (/full[-\\s]?size|full[-\\s]?image|view larger|open in figure viewer|download/.test(label)) score += 16000;
        ranked.push({ url, score });
      }
    }
    const unique = [];
    const seen = new Set();
    for (const item of ranked.sort((a, b) => b.score - a.score || b.url.length - a.url.length)) {
      if (seen.has(item.url)) continue;
      seen.add(item.url);
      unique.push(item);
    }
    return {
      preferred: unique.length ? unique[0].url : "",
      candidates: unique.map((item) => item.url),
    };
  }
  const html = document.documentElement ? document.documentElement.outerHTML : "";
  const pageText = document.body ? document.body.innerText : "";
  const title = document.title || "";
  const href = location.href;
  const readyState = document.readyState || "";
  const images = Array.from(document.images || []).map((img, idx) => {
    const parentLink = img.closest("a[href]")?.getAttribute("href") || "";
    const parentLinkText = cleanText([
      img.closest("a[href]")?.textContent || "",
      img.closest("a[href]")?.getAttribute("title") || "",
      img.closest("a[href]")?.getAttribute("aria-label") || "",
    ].join(" "));
    const figure = img.closest("figure");
    const figureLinkCandidates = buildFigureLinkCandidates(figure);
    const srcsetCandidates = [
      ...parseSrcset(img.getAttribute("srcset")),
      ...parseSrcset(img.getAttribute("data-srcset")),
      ...parseSrcset(img.currentSrc ? \`\${img.currentSrc} \${img.naturalWidth || img.width || 0}w\` : "")
    ];
    const preferred = choosePreferred([
      { url: img.getAttribute("data-lg-src"), score: 28000, text: "data-lg-src" },
      { url: img.getAttribute("data-zoom-image"), score: 26000, text: "data-zoom-image" },
      { url: img.getAttribute("data-zoom"), score: 25000, text: "data-zoom" },
      { url: img.getAttribute("data-full"), score: 24000, text: "data-full" },
      { url: img.getAttribute("data-original"), score: 23000, text: "data-original" },
      { url: img.getAttribute("data-hires"), score: 22000, text: "data-hires" },
      { url: img.getAttribute("data-large"), score: 21000, text: "data-large" },
      { url: img.getAttribute("data-src-large"), score: 20000, text: "data-src-large" },
      figureLinkCandidates,
      buildElsevierCandidates(img.currentSrc || img.src || ""),
      srcsetCandidates,
      { url: img.currentSrc, score: 4000, text: "currentSrc" },
      { url: img.src, score: 3000, text: "src" },
      { url: parentLink, score: 12000, text: parentLinkText || "parent-link" }
    ]);
    return {
      index: idx + 1,
      src: abs(img.currentSrc || img.src || ""),
      preferred_src: preferred.preferred,
      parent_href: abs(parentLink),
      parent_text: parentLinkText,
      data_lg_src: abs(img.getAttribute("data-lg-src") || ""),
      figure_links: figureLinkCandidates,
      candidate_urls: preferred.candidates,
      srcset: srcsetCandidates,
      alt: img.alt || "",
      width: img.naturalWidth || img.width || 0,
      height: img.naturalHeight || img.height || 0
    };
  }).filter((x) => x.src || x.preferred_src);
  const joined = title + "\\n" + pageText.slice(0, 4000) + "\\n" + html.slice(0, 12000);
  return JSON.stringify({
    href,
    title,
    readyState,
    html,
    textLength: pageText.length,
    figureCount: document.querySelectorAll("figure, img").length,
    images,
    challengeDetected: /cloudflare|turnstile|captcha|please can you confirm you are a human|radware/i.test(joined)
  });
})()
`;

async function waitForSnapshot(rpc) {
  let last = null;
  for (let i = 0; i < 12; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, i === 0 ? 5000 : 3000));
    const snapshot = await evaluateJson(rpc, SNAPSHOT_EXPR);
    last = snapshot;
    const html = String(snapshot?.html || "");
    const lower = html.toLowerCase();
    const fullArticle =
      Number(snapshot?.textLength || 0) > 5000 &&
      /citation_(doi|title|journal_title)|dc\.identifier|<meta property="og:title"/i.test(html) &&
      /references|abstract|introduction|declaration of competing interest|data availability/i.test(lower);
    const usable =
      snapshot &&
      (fullArticle ||
        (!snapshot.challengeDetected &&
          (Number(snapshot.textLength || 0) > 5000 ||
            Number(snapshot.figureCount || 0) > 10 ||
            html.includes("citation_title"))));
    if (usable) {
      return snapshot;
    }
  }
  return last;
}

async function main() {
  const csv = await fs.readFile(MANIFEST_PATH, "utf8");
  const rows = parseCsv(csv).filter(
    (row) => PAPER_IDS.has(row.paper_id) && String(row.doi || "").startsWith("10.1016/"),
  );
  if (rows.length === 0) {
    throw new Error("no matching Elsevier paper rows");
  }

  for (const row of rows) {
    let target;
    let ws;
    try {
      const articleUrl = `https://doi.org/${row.doi}`;
      target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(articleUrl)}`, {
        method: "PUT",
      });
      ws = await connectWs(target.webSocketDebuggerUrl);
      const rpc = createRpc(ws);
      await rpc("Page.enable");
      await rpc("Runtime.enable");
      const snapshot = await waitForSnapshot(rpc);
      const html = String(snapshot?.html || "");
      const lower = html.toLowerCase();
      const fullArticle =
        Number(snapshot?.textLength || 0) > 5000 &&
        /citation_(doi|title|journal_title)|dc\.identifier|<meta property="og:title"/i.test(html) &&
        /references|abstract|introduction|declaration of competing interest|data availability/i.test(lower);
      if (!snapshot || !fullArticle) {
        console.log(`FAIL ${row.paper_id} | challenge_or_empty_snapshot`);
        continue;
      }

      const paperRoot = resolveFigureLibraryPath(row.package_root);
      await fs.mkdir(paperRoot, { recursive: true });
      const htmlPath = path.join(paperRoot, "page_snapshot.html");
      const imageManifestPath = path.join(paperRoot, "image_manifest.json");
      const statusPath = path.join(paperRoot, "acquisition_status.json");
      await fs.writeFile(htmlPath, html, "utf8");
      await fs.writeFile(imageManifestPath, `${JSON.stringify(snapshot.images || [], null, 2)}\n`, "utf8");

      let currentStatus = {};
      try {
        currentStatus = JSON.parse(
          await fs.readFile(statusPath, "utf8").then((t) => t.replace(/^\uFEFF/, "")),
        );
      } catch {}
      const nextStatus = {
        ...currentStatus,
        journal: row.journal,
        title: row.title,
        year: Number(row.year || 0),
        article_url: articleUrl,
        paper_root: paperRoot,
        pdf_saved: currentStatus.pdf_saved === true,
        pdf_path: currentStatus.pdf_path || "",
        resolved_pdf_url: currentStatus.resolved_pdf_url || "",
        html_saved: true,
        html_path: htmlPath,
        image_manifest_path: imageManifestPath,
        image_count: Array.isArray(snapshot.images) ? snapshot.images.length : 0,
        errors: Array.isArray(currentStatus.errors)
          ? currentStatus.errors.filter((msg) => !String(msg).startsWith("html_snapshot_failed:"))
          : [],
        checked_at: nowStamp(),
      };
      await fs.writeFile(statusPath, `${JSON.stringify(nextStatus, null, 2)}\n`, "utf8");
      console.log(`OK ${row.paper_id} | image_count=${nextStatus.image_count} | title=${snapshot.title}`);
    } catch (error) {
      console.log(`FAIL ${row.paper_id} | ${error?.message || error}`);
    } finally {
      try {
        ws?.close();
      } catch {}
      if (target?.id) {
        await closeTarget(target.id);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
