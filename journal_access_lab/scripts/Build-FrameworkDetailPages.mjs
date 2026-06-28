import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const projectRoot = path.join(root, "AI-Auto-Paper-Framework");
const uiDir = path.join(projectRoot, "00_Governance", "framework_visual_ui");

const dataCardsDir = path.join(projectRoot, "01_Data", "paper_derived_source_cards");
const goldDir = path.join(projectRoot, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_gold_refined");
const goldReadmePath = path.join(goldDir, "README.md");
const remainingDir = path.join(projectRoot, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_remaining_data_first_packets");
const remainingIndexPath = path.join(remainingDir, "INDEX.md");

const outputDirs = {
  dataCards: path.join(uiDir, "data_cards"),
  gold: path.join(uiDir, "deconstruction_gold"),
  remaining: path.join(uiDir, "deconstruction_remaining"),
};

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
}

function writeText(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function listFiles(dirPath, matcher) {
  return fs.readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && matcher(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en"));
}

function escapeHtml(text = "") {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(text = "") {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function slugify(text) {
  return text
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function parseBackfillBlock(raw) {
  const match = raw.match(/\[Backfill\]([\s\S]*?)\[\/Backfill\]/);
  if (!match) return { meta: {}, body: raw.trim() };

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("- ")) continue;
    const divider = trimmed.indexOf(":");
    if (divider === -1) continue;
    meta[trimmed.slice(2, divider).trim()] = trimmed.slice(divider + 1).trim();
  }

  return { meta, body: raw.replace(match[0], "").trim() };
}

function extractFirstHeading(raw) {
  const match = raw.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : null;
}

function extractYear(fileName) {
  const match = fileName.match(/^(\d{4})_/);
  return match ? match[1] : "unknown";
}

function relativeToProject(fullPath) {
  return fullPath.replace(projectRoot + path.sep, "").replaceAll("\\", "/");
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(`<pre class="md-code"><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = Math.min(heading[1].length + 1, 5);
      blocks.push(`<h${level} class="md-h${level}">${renderInline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push(`<ul class="md-list">${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(`<ol class="md-list md-list-ordered">${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`);
      continue;
    }

    const paragraph = [];
    while (i < lines.length) {
      const current = lines[i].trim();
      if (!current || /^(#{1,4})\s+/.test(current) || /^[-*]\s+/.test(current) || /^\d+\.\s+/.test(current) || current.startsWith("```")) break;
      paragraph.push(current);
      i += 1;
    }
    blocks.push(`<p class="md-p">${renderInline(paragraph.join(" "))}</p>`);
  }

  return blocks.join("\n");
}

function buildNav(items) {
  return items.map(({ href, label, active }) => {
    return `<a class="hero-nav-item${active ? " active" : ""}" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  }).join("");
}

function buildStatusCards(cards) {
  return cards.map((card, index) => {
    return `<article class="status-card${index === 0 ? " emphasis" : ""}"><span class="label">${escapeHtml(card.label)}</span><strong>${escapeHtml(card.value)}</strong></article>`;
  }).join("");
}

function buildMetaGrid(meta) {
  const entries = Object.entries(meta).filter(([, value]) => value);
  if (!entries.length) {
    return `<p class="md-p">当前页没有提取到额外元数据。</p>`;
  }
  return `<div class="meta-grid">${entries.map(([key, value]) => `
    <article class="meta-card">
      <span class="meta-key">${escapeHtml(key)}</span>
      <div class="meta-value">${renderInline(value)}</div>
    </article>
  `).join("")}</div>`;
}

function buildShellPage({
  title,
  serial,
  navItems,
  eyebrow,
  h1,
  intro,
  statusCards,
  sections,
  stylesheetHref,
}) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="${escapeHtml(stylesheetHref)}" />
</head>
<body>
  <div class="poster-bg" aria-hidden="true">
    <div class="shape shape-red"></div>
    <div class="shape shape-black"></div>
    <div class="shape shape-sand"></div>
    <div class="grid-overlay"></div>
  </div>

  <main class="shell">
    <header class="hero frame">
      <div class="hero-top">
        <div class="serial">${escapeHtml(serial)}</div>
        <nav class="hero-nav">${buildNav(navItems)}</nav>
      </div>
      <div class="hero-body">
        <section class="hero-copy-block">
          <p class="eyebrow">${escapeHtml(eyebrow)}</p>
          <h1>${h1}</h1>
          <p class="hero-copy">${intro}</p>
        </section>
        <section class="hero-status">${buildStatusCards(statusCards)}</section>
      </div>
    </header>
    ${sections.join("\n")}
  </main>
</body>
</html>`;
}

function parseGoldGroups() {
  const groups = [];
  let current = null;
  for (const line of readText(goldReadmePath).split(/\r?\n/)) {
    const heading = line.match(/^###\s+(.+)$/);
    if (heading) {
      current = { heading: heading[1].trim(), items: [] };
      groups.push(current);
      continue;
    }
    const item = line.match(/^- `(.+?)`$/);
    if (item && current) current.items.push(item[1]);
  }
  return groups;
}

function parseRemainingGroups() {
  const groups = [];
  let current = null;
  for (const line of readText(remainingIndexPath).split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      current = { heading: heading[1].trim(), items: [] };
      groups.push(current);
      continue;
    }
    const item = line.match(/^- `(.+?)`$/);
    if (item && current) current.items.push(item[1]);
  }
  return groups;
}

function createDataCardPages() {
  const files = listFiles(dataCardsDir, (name) => /^PaperDerived_.*\.md$/.test(name));
  const entries = [];

  for (const fileName of files) {
    const fullPath = path.join(dataCardsDir, fileName);
    const raw = readText(fullPath);
    const { meta, body } = parseBackfillBlock(raw);
    const title = extractFirstHeading(body) || fileName.replace(/\.md$/, "");
    const pageName = `${slugify(fileName)}.html`;

    const html = buildShellPage({
      title: `${title} / Data Card Detail`,
      serial: "01_DATA // DETAIL CARD // LIVE",
      navItems: [
        { href: "../data_module.html", label: "Data Module" },
        { href: "../data_cards_index.html", label: "Data Card Index", active: true },
        { href: "../index.html", label: "Back To Console" },
      ],
      eyebrow: "正式数据卡 / backfill 元数据 / 单卡详情",
      h1: "01_DATA<br />CARD",
      intro: `${renderInline(title)} 已进入 <strong>01_Data</strong> 的正式数据卡层。本页同时展示回填元数据、正文卡片与文件锚点，用于快速核对来源、证据深度和后续可复用价值。`,
      statusCards: [
        { label: "回填类型", value: meta.backfill_type || "data_source_card" },
        { label: "年份", value: meta.source_year || "unknown" },
        { label: "期刊", value: meta.source_journal || "unknown" },
        { label: "资产深度", value: meta.source_asset_depth || "unknown" },
      ],
      sections: [
        `<section class="frame"><div class="section-head"><span class="tag">A / Backfill 元数据</span><span class="small-note">Trace Metadata</span></div>${buildMetaGrid(meta)}</section>`,
        `<section class="frame"><div class="section-head"><span class="tag">B / 正文卡片</span><span class="small-note">Source Card</span></div><div class="markdown-body">${markdownToHtml(body)}</div></section>`,
        `<section class="frame"><div class="section-head"><span class="tag">C / 文件锚点</span><span class="small-note">File Anchor</span></div><div class="stack-list">
          <div class="stack-item"><h4>源文件</h4><p><code>${escapeHtml(relativeToProject(fullPath))}</code></p></div>
          <div class="stack-item"><h4>目标模块</h4><p>${escapeHtml(meta.target_module || "01_Data")}</p></div>
          <div class="stack-item"><h4>回填状态</h4><p>${escapeHtml(meta.status || "formal_backfilled")}</p></div>
        </div></section>`,
      ],
      stylesheetHref: "../styles.css",
    });

    writeText(path.join(outputDirs.dataCards, pageName), html);
    entries.push({ fileName, title, pageName, meta });
  }

  const cards = entries.map((entry) => `
    <article class="path-card detail-link-card">
      <h4>${escapeHtml(entry.title)}</h4>
      <p>${escapeHtml(entry.meta.source_journal || "unknown")} · ${escapeHtml(entry.meta.source_year || "unknown")} · ${escapeHtml(entry.meta.source_asset_depth || "unknown")}</p>
      <a class="detail-link" href="./data_cards/${escapeHtml(entry.pageName)}">Open Detail</a>
    </article>
  `).join("");

  const indexHtml = buildShellPage({
    title: "01_Data / Data Card Index",
    serial: "01_DATA // FORMAL CARD INDEX // LIVE",
    navItems: [
      { href: "./data_module.html", label: "Data Module" },
      { href: "./data_cards_index.html", label: "Data Card Index", active: true },
      { href: "./index.html", label: "Back To Console" },
    ],
    eyebrow: "正式数据卡 / 全量索引 / 详情页入口",
    h1: "01_DATA<br />CARDS",
    intro: "这里集中展示 <strong>01_Data</strong> 当前全部正式 paper-derived 数据卡。每张卡都已带统一回填标记，可直接进入详情页查看来源、证据深度、正文卡片与文件锚点。",
    statusCards: [
      { label: "正式数据卡", value: String(entries.length) },
      { label: "状态", value: "formal_backfilled" },
      { label: "索引层", value: "Gold + Remaining" },
      { label: "追溯", value: "Backfill Ready" },
    ],
    sections: [
      `<section class="frame"><div class="section-head"><span class="tag">A / 单卡入口</span><span class="small-note">${entries.length} Formal Cards</span></div><div class="path-card-grid detail-grid">${cards}</div></section>`,
    ],
    stylesheetHref: "./styles.css",
  });

  writeText(path.join(uiDir, "data_cards_index.html"), indexHtml);
  return entries.length;
}

function createGoldPages() {
  const groups = parseGoldGroups();
  const entries = [];

  for (const group of groups) {
    for (const fileName of group.items) {
      const fullPath = path.join(goldDir, fileName);
      if (!fs.existsSync(fullPath)) continue;
      const raw = readText(fullPath);
      const title = extractFirstHeading(raw) || fileName.replace(/\.md$/, "");
      const year = extractYear(fileName);
      const pageName = `${slugify(fileName)}.html`;

      const html = buildShellPage({
        title: `${title} / Gold Refined Detail`,
        serial: "08_CASE_DECONSTRUCTION // GOLD DETAIL // LIVE",
        navItems: [
          { href: "../deconstruction_module.html", label: "Deconstruction Module" },
          { href: "../gold_index.html", label: "Gold Index", active: true },
          { href: "../index.html", label: "Back To Console" },
        ],
        eyebrow: "Gold refined / 高质量精修 / 单篇详情",
        h1: "08_CASE<br />GOLD",
        intro: `${renderInline(title)} 属于当前 <strong>A1 Gold refined</strong> 样本池。本页直接承接高质量论文流中的精修稿，用于查看完整拆解内容与文件锚点。`,
        statusCards: [
          { label: "层级", value: "gold_refined" },
          { label: "年份", value: year },
          { label: "批次", value: group.heading },
          { label: "详情页", value: "active" },
        ],
        sections: [
          `<section class="frame"><div class="section-head"><span class="tag">A / Gold refined 正文</span><span class="small-note">Refined Packet</span></div><div class="markdown-body">${markdownToHtml(raw)}</div></section>`,
          `<section class="frame"><div class="section-head"><span class="tag">B / 文件锚点</span><span class="small-note">File Anchor</span></div><div class="stack-list">
            <div class="stack-item"><h4>源文件</h4><p><code>${escapeHtml(relativeToProject(fullPath))}</code></p></div>
            <div class="stack-item"><h4>所属分层</h4><p>A1_gold_refined</p></div>
          </div></section>`,
        ],
        stylesheetHref: "../styles.css",
      });

      writeText(path.join(outputDirs.gold, pageName), html);
      entries.push({ fileName, title, pageName, year, group: group.heading });
    }
  }

  const sections = groups.map((group) => {
    const cards = entries.filter((entry) => entry.group === group.heading).map((entry) => `
      <article class="path-card detail-link-card">
        <h4>${escapeHtml(entry.title)}</h4>
        <p>${escapeHtml(entry.year)} · gold_refined</p>
        <a class="detail-link" href="./deconstruction_gold/${escapeHtml(entry.pageName)}">Open Detail</a>
      </article>
    `).join("");

    return `<section class="frame"><div class="section-head"><span class="tag">${escapeHtml(group.heading)}</span><span class="small-note">${entries.filter((entry) => entry.group === group.heading).length} items</span></div><div class="path-card-grid detail-grid">${cards}</div></section>`;
  });

  const indexHtml = buildShellPage({
    title: "08_Case_Deconstruction / Gold Index",
    serial: "08_CASE_DECONSTRUCTION // GOLD INDEX // LIVE",
    navItems: [
      { href: "./deconstruction_module.html", label: "Deconstruction Module" },
      { href: "./gold_index.html", label: "Gold Index", active: true },
      { href: "./remaining_index.html", label: "Remaining Index" },
      { href: "./index.html", label: "Back To Console" },
    ],
    eyebrow: "A1 Gold refined / 高质量样本池 / 详情页入口",
    h1: "08_CASE<br />GOLD INDEX",
    intro: "这里集中展示当前 <strong>A1 Gold refined</strong> 样本。它们是论文拆解 skill 的高质量训练层，可直接进入单篇详情查看完整精修稿。",
    statusCards: [
      { label: "Gold refined", value: String(entries.length) },
      { label: "来源", value: "A1_high_quality_paper_flow" },
      { label: "状态", value: "refined" },
      { label: "联动", value: "ready for backfill" },
    ],
    sections,
    stylesheetHref: "./styles.css",
  });

  writeText(path.join(uiDir, "gold_index.html"), indexHtml);
  return entries.length;
}

function createRemainingPages() {
  const groups = parseRemainingGroups();
  const entries = [];

  for (const group of groups) {
    for (const fileName of group.items) {
      const fullPath = path.join(remainingDir, fileName);
      if (!fs.existsSync(fullPath)) continue;
      const raw = readText(fullPath);
      const title = extractFirstHeading(raw) || fileName.replace(/\.md$/, "");
      const year = extractYear(fileName);
      const pageName = `${slugify(fileName)}.html`;

      const html = buildShellPage({
        title: `${title} / Remaining Packet Detail`,
        serial: "08_CASE_DECONSTRUCTION // REMAINING DETAIL // LIVE",
        navItems: [
          { href: "../deconstruction_module.html", label: "Deconstruction Module" },
          { href: "../remaining_index.html", label: "Remaining Index", active: true },
          { href: "../index.html", label: "Back To Console" },
        ],
        eyebrow: "Remaining data-first packet / 标准拆解包 / 单篇详情",
        h1: "08_CASE<br />REMAINING",
        intro: `${renderInline(title)} 当前属于 <strong>A1 Remaining data-first packet</strong>。这层负责把非 Gold 论文统一整理成数据前置标准包，供后续 Gold 升级与模块回填使用。`,
        statusCards: [
          { label: "层级", value: "data_first_packet" },
          { label: "年份", value: year },
          { label: "主题组", value: group.heading },
          { label: "详情页", value: "active" },
        ],
        sections: [
          `<section class="frame"><div class="section-head"><span class="tag">A / Remaining 正文</span><span class="small-note">Data-First Packet</span></div><div class="markdown-body">${markdownToHtml(raw)}</div></section>`,
          `<section class="frame"><div class="section-head"><span class="tag">B / 文件锚点</span><span class="small-note">File Anchor</span></div><div class="stack-list">
            <div class="stack-item"><h4>源文件</h4><p><code>${escapeHtml(relativeToProject(fullPath))}</code></p></div>
            <div class="stack-item"><h4>所属分层</h4><p>A1_remaining_data_first_packets</p></div>
          </div></section>`,
        ],
        stylesheetHref: "../styles.css",
      });

      writeText(path.join(outputDirs.remaining, pageName), html);
      entries.push({ fileName, title, pageName, year, group: group.heading });
    }
  }

  const sections = groups.map((group) => {
    const cards = entries.filter((entry) => entry.group === group.heading).map((entry) => `
      <article class="path-card detail-link-card">
        <h4>${escapeHtml(entry.title)}</h4>
        <p>${escapeHtml(entry.year)} · data_first_packet</p>
        <a class="detail-link" href="./deconstruction_remaining/${escapeHtml(entry.pageName)}">Open Detail</a>
      </article>
    `).join("");

    return `<section class="frame"><div class="section-head"><span class="tag">${escapeHtml(group.heading)}</span><span class="small-note">${entries.filter((entry) => entry.group === group.heading).length} items</span></div><div class="path-card-grid detail-grid">${cards}</div></section>`;
  });

  const indexHtml = buildShellPage({
    title: "08_Case_Deconstruction / Remaining Index",
    serial: "08_CASE_DECONSTRUCTION // REMAINING INDEX // LIVE",
    navItems: [
      { href: "./deconstruction_module.html", label: "Deconstruction Module" },
      { href: "./gold_index.html", label: "Gold Index" },
      { href: "./remaining_index.html", label: "Remaining Index", active: true },
      { href: "./index.html", label: "Back To Console" },
    ],
    eyebrow: "A1 Remaining / 标准拆解包 / 详情页入口",
    h1: "08_CASE<br />REMAINING INDEX",
    intro: "这里集中展示当前 <strong>A1 Remaining</strong> 层的标准拆解包。它们已经统一补齐数据前置口径，是继续扩充 Gold 和做系统回填的基础池。",
    statusCards: [
      { label: "Remaining packets", value: String(entries.length) },
      { label: "来源", value: "A1_data_first_flow" },
      { label: "状态", value: "standardized" },
      { label: "用途", value: "upgrade candidates" },
    ],
    sections,
    stylesheetHref: "./styles.css",
  });

  writeText(path.join(uiDir, "remaining_index.html"), indexHtml);
  return entries.length;
}

function main() {
  ensureDir(outputDirs.dataCards);
  ensureDir(outputDirs.gold);
  ensureDir(outputDirs.remaining);

  const formalDataCards = createDataCardPages();
  const goldDetails = createGoldPages();
  const remainingDetails = createRemainingPages();

  console.log(JSON.stringify({
    formalDataCards,
    goldDetails,
    remainingDetails,
    outputs: {
      dataCardsIndex: path.join(uiDir, "data_cards_index.html"),
      goldIndex: path.join(uiDir, "gold_index.html"),
      remainingIndex: path.join(uiDir, "remaining_index.html"),
    },
  }, null, 2));
}

main();
