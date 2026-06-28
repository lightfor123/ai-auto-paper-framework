const fs = require("fs");
const path = require("path");

const { PROJECT_ROOT, FRAMEWORK_ROOT, requirePaperLibrary } = require('./paths.js');
const manifestPath = path.join(PROJECT_ROOT, 'journal_access_lab', 'manifests', 'a1_acquisition_manifest_2018_2026.json');
const libraryRoot  = requirePaperLibrary();
const outputDir    = path.join(FRAMEWORK_ROOT, '08_Case_Deconstruction', 'A1_fulltext_round1');

function readRelaxedText(p) {
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(/^\uFEFF/, "");
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, " ");
  return s;
}

function readRelaxedJson(p) {
  return JSON.parse(readRelaxedText(p));
}

function cleanText(s) {
  return String(s || "")
    .replace(/[\u0000-\u001F]/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(html) {
  return cleanText(
    String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  );
}

function detectSections(text) {
  const candidates = [
    "Abstract",
    "Introduction",
    "Background",
    "Results",
    "Discussion",
    "Methods",
    "Materials and methods",
    "Conclusion",
    "Data availability",
    "Code availability",
    "References",
  ];
  const lower = text.toLowerCase();
  return candidates.filter((c) => lower.includes(c.toLowerCase()));
}

function pickSnippet(text, maxLength = 3000) {
  const lower = text.toLowerCase();
  let idx = lower.indexOf("abstract");
  if (idx < 0) idx = 0;
  return text.slice(idx, idx + maxLength);
}

function sanitizeFilePart(s) {
  return String(s || "").replace(/[\\/:*?"<>|]/g, "_").replace(/\s+/g, "_");
}

fs.mkdirSync(outputDir, { recursive: true });

const items = readRelaxedJson(manifestPath);
const index = [];

for (const item of items) {
  const journalSafe = String(item.journal).replace(/[\\/:*?"<>|]/g, "_");
  const paperRoot = path.join(libraryRoot, String(item.year), journalSafe, item.slug);
  const statusPath = path.join(paperRoot, "acquisition_status.json");
  const metaPath = path.join(paperRoot, "metadata.json");
  const htmlPath = path.join(paperRoot, "page_snapshot.html");

  if (!fs.existsSync(statusPath) || !fs.existsSync(metaPath) || !fs.existsSync(htmlPath)) {
    continue;
  }

  const status = readRelaxedJson(statusPath);
  const meta = readRelaxedJson(metaPath);
  const html = readRelaxedText(htmlPath);
  const text = stripHtml(html);
  const sections = detectSections(text);
  const snippet = pickSnippet(text);

  const level = status.pdf_saved
    ? "全文级精拆（HTML+PDF）自动初版"
    : "全文级精拆（HTML）自动初版";

  const fileName = `${item.year}_${sanitizeFilePart(item.journal)}_${item.slug}.md`;
  const outPath = path.join(outputDir, fileName);

  const lines = [
    `# 论文拆解：${cleanText(meta.title)}`,
    "",
    "## 拆解深度",
    "",
    `- 当前版本：${level}`,
    "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
    "",
    "## 基本信息",
    "",
    `- 标题：${cleanText(meta.title)}`,
    `- 年份：${meta.year}`,
    `- 期刊：${meta.journal}`,
    `- 原文链接：${meta.article_url}`,
    `- PDF：${status.pdf_saved ? "已获取" : "未获取"}`,
    `- HTML 页面：${status.html_saved ? "已获取" : "未获取"}`,
    `- 图片数量：${status.image_count || 0}`,
    `- 资产目录：\`${paperRoot}\``,
    "",
    "## 一句话总结",
    "",
    "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
    "",
    "## 自动识别到的正文章节线索",
    "",
    `- ${sections.length ? sections.join(" / ") : "未自动识别到标准章节名，建议人工复核页面结构。"}`,
    "",
    "## 获取状态",
    "",
    `- PDF 路径：${status.pdf_path || "无"}`,
    `- HTML 路径：${status.html_path || "无"}`,
    `- 图片清单：${status.image_manifest_path || "无"}`,
    `- 获取错误：${status.errors && status.errors.length ? status.errors.join(" | ") : "无"}`,
    "",
    "## 正文证据摘录（自动整理）",
    "",
    "```text",
    snippet,
    "```",
    "",
    "## 后续人工精拆重点",
    "",
    "- 研究问题与叙事主线",
    "- 数据来源、空间尺度与时间范围",
    "- 方法设计、机制识别与稳健性",
    "- 图表如何服务主结论",
    "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
    "",
  ];

  fs.writeFileSync(outPath, lines.join("\n"), "utf8");

  index.push({
    year: item.year,
    journal: item.journal,
    title: cleanText(meta.title),
    pdf: !!status.pdf_saved,
    html: !!status.html_saved,
    images: Number(status.image_count || 0),
    file: fileName,
  });
}

index.sort((a, b) => a.year - b.year || a.journal.localeCompare(b.journal) || a.title.localeCompare(b.title));

const indexLines = [
  "# A1 首轮全文资产拆解索引",
  "",
  "- 生成时间：2026-05-18",
  `- 总条目：${index.length}`,
  `- HTML 已获取：${index.filter((x) => x.html).length}`,
  `- PDF 已获取：${index.filter((x) => x.pdf).length}`,
  "",
  "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
  "|---|---|---|---|---|---:|---|",
];

for (const row of index) {
  indexLines.push(
    `| ${row.year} | ${row.journal} | ${row.title.replace(/\|/g, "/")} | ${row.pdf ? "Y" : "N"} | ${row.html ? "Y" : "N"} | ${row.images} | \`${row.file}\` |`
  );
}

fs.writeFileSync(path.join(outputDir, "INDEX.md"), indexLines.join("\n"), "utf8");

console.log(JSON.stringify({ generated: index.length, output_dir: outputDir }, null, 2));
