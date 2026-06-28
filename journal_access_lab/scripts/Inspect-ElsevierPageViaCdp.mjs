import path from "node:path";

const PORT = Number(process.argv[2] || 9332);
const URL = process.argv[3] || "";
const WAIT_MS = Number(process.argv[4] || 12000);

if (!URL) {
  console.error("usage: node Inspect-ElsevierPageViaCdp.mjs <port> <url> [wait_ms]");
  process.exit(1);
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

const expression = `
(() => {
  function abs(url) {
    try { return new URL(url, location.href).href; } catch { return url || ""; }
  }
  const joined = (document.title || "") + "\\n" + (document.body ? document.body.innerText.slice(0, 4000) : "") + "\\n" + (document.documentElement ? document.documentElement.outerHTML.slice(0, 12000) : "");
  const images = Array.from(document.images || []).map((img, idx) => ({
    index: idx + 1,
    src: abs(img.currentSrc || img.src || ""),
    alt: img.alt || "",
    width: img.naturalWidth || img.width || 0,
    height: img.naturalHeight || img.height || 0
  }));
  const usefulImages = images.filter((img) => {
    const src = String(img.src || "").toLowerCase();
    const alt = String(img.alt || "").toLowerCase();
    if (!src) return false;
    if (/logo|plumx|relx|elsevier-non-solus|spinner|scite|altmetric|journal-banners|pdf-icon|mobilehublogo|logo-header|feedback|crossmark|cookieyes/.test(src)) return false;
    if (/sciencedirect home page|elsevier logo with wordmark|relx group home page|feedback|crossmark|cookieyes/.test(alt)) return false;
    if (img.width > 0 && img.width < 80 && img.height > 0 && img.height < 80) return false;
    return true;
  });
  return JSON.stringify({
    href: location.href,
    title: document.title || "",
    readyState: document.readyState || "",
    textLength: document.body ? (document.body.innerText || "").length : 0,
    htmlLength: document.documentElement ? document.documentElement.outerHTML.length : 0,
    figureCount: document.querySelectorAll("figure, img").length,
    imgCount: images.length,
    usefulImageCount: usefulImages.length,
    challengeDetected: /cloudflare|turnstile|captcha|please can you confirm you are a human|请稍候|enable javascript and cookies|radware/i.test(joined),
    firstImages: images.slice(0, 12),
    firstUsefulImages: usefulImages.slice(0, 12),
    htmlHead: document.documentElement ? document.documentElement.outerHTML.slice(0, 5000) : ""
  });
})()
`;

let target;
let ws;
try {
  target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(URL)}`, { method: "PUT" });
  ws = await connectWs(target.webSocketDebuggerUrl);
  const rpc = createRpc(ws);
  await rpc("Page.enable");
  await rpc("Runtime.enable");
  await new Promise((r) => setTimeout(r, WAIT_MS));
  const result = await evaluateJson(rpc, expression);
  console.log(JSON.stringify(result, null, 2));
} finally {
  try { ws?.close(); } catch {}
  if (target?.id) await closeTarget(target.id);
}
