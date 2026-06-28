import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PORT = 9332;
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
const MANIFEST_PATH = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "04_Visualization",
  "figure_library",
  "01_paper_packages",
  "core500_batch02",
  "2018",
  "Environmental Research Letters",
  "engagement_of_scientific_community_and_transparency_in_c_accounting_the_brazilian_case_for_anthropogenic_greenhouse_gas_",
  "image_manifest.json",
);
const DOWNLOAD_MANIFEST_PATH = path.join(RAW_DIR, "download_manifest.json");

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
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
      for (const fn of subscribers) {
        try {
          fn(payload);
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

function safeName(index, src) {
  let base = "image";
  try {
    const url = new URL(src);
    base = path.basename(url.pathname, path.extname(url.pathname)) || base;
  } catch {}
  return `img_${String(index).padStart(3, "0")}_${base}.jpg`;
}

async function closeTarget(id) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`);
  } catch {}
}

async function main() {
  const images = JSON.parse(stripBom(await fs.readFile(MANIFEST_PATH, "utf8")));
  const figureImages = images.filter((img) => /content\.cld\.iop\.org/i.test(String(img.src || "")));
  const results = [];
  for (const image of figureImages) {
    const target = await getJson(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" });
    const ws = await connectWs(target.webSocketDebuggerUrl);
    try {
      const { rpc, subscribe } = createRpc(ws);
      await rpc("Page.enable");
      await rpc("Network.enable");
      await rpc("Page.navigate", { url: image.src });
      const hit = await new Promise(async (resolve) => {
        let done = false;
        const off = subscribe((payload) => {
          if (payload.method !== "Network.responseReceived") return;
          const p = payload.params || {};
          if (String(p.response?.url || "").startsWith(image.src)) {
            done = true;
            off();
            resolve({ requestId: p.requestId, mimeType: p.response?.mimeType || "", status: p.response?.status || 0 });
          }
        });
        await new Promise((r) => setTimeout(r, 2500));
        if (!done) {
          off();
          resolve(null);
        }
      });
      const record = {
        index: image.index,
        src: image.src,
        alt: image.alt || "",
        width: image.width || 0,
        height: image.height || 0,
        saved: false,
        path: "",
        error: "",
      };
      if (!hit) {
        record.error = "no_network_response";
      } else {
        const body = await rpc("Network.getResponseBody", { requestId: hit.requestId });
        const outPath = path.join(RAW_DIR, safeName(image.index, image.src));
        await fs.mkdir(RAW_DIR, { recursive: true });
        await fs.writeFile(outPath, Buffer.from(body.result.body, body.result.base64Encoded ? "base64" : "utf8"));
        record.saved = true;
        record.path = outPath;
      }
      results.push(record);
    } catch (error) {
      results.push({
        index: image.index,
        src: image.src,
        alt: image.alt || "",
        width: image.width || 0,
        height: image.height || 0,
        saved: false,
        path: "",
        error: String(error?.message || error),
      });
    } finally {
      ws.close();
      await closeTarget(target.id);
    }
  }
  await fs.writeFile(DOWNLOAD_MANIFEST_PATH, `${JSON.stringify(results, null, 2)}\n`, "utf8");
  console.log(JSON.stringify({
    count: results.length,
    saved: results.filter((x) => x.saved).length,
    failed: results.filter((x) => !x.saved).length,
  }, null, 2));
}

await main();
