import fs from "node:fs/promises";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const INVENTORY_ROOTS = [
  path.join(ROOT, "journal_access_lab", "inventories", "2018_all", "2018"),
  path.join(ROOT, "journal_access_lab", "inventories", "2019_2026_all"),
];
const OUTPUT_DIR = path.join(ROOT, "journal_access_lab", "selection");
const FULL_JSON = path.join(OUTPUT_DIR, "target_selection_round1_scored.json");
const MARKDOWN_OUT = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "08_Case_Deconstruction",
  "target_selection_round1_2018_2026.md",
);

const JOURNAL_PRIORITY = [
  "Nature Cities",
  "Nature Climate Change",
  "Nature Sustainability",
  "Nature Communications",
  "Nature",
  "Science",
  "PNAS",
  "One Earth",
  "npj Urban Sustainability",
  "Cities",
  "Urban Climate",
  "Sustainable Cities and Society",
  "Global Environmental Change",
  "Environmental Research Letters",
  "Earth's Future",
  "Communications Earth & Environment",
  "Landscape and Urban Planning",
  "Land Use Policy",
  "Remote Sensing of Environment",
  "Environmental Science & Technology",
  "Building and Environment",
  "Applied Energy",
  "Energy and Buildings",
  "Habitat International",
  "Resources Conservation and Recycling",
];

const URBAN_JOURNALS = new Set([
  "Nature Cities",
  "npj Urban Sustainability",
  "Cities",
  "Urban Climate",
  "Sustainable Cities and Society",
  "Habitat International",
  "Landscape and Urban Planning",
  "Land Use Policy",
  "Building and Environment",
  "Energy and Buildings",
]);

const PATTERNS = [
  {
    theme: "城市气候与热风险",
    regex:
      /urban heat|heat island|urban climate|heat risk|heat exposure|heat stress|thermal comfort|sea-land breeze|extreme heat|cooling|temperature/i,
    score: 10,
  },
  {
    theme: "城市形态与建成环境",
    regex:
      /urbanization|urban form|urban expansion|urban morphology|built environment|land use|densification|sprawl|city size|compact city|building operation|building energy|infrastructure/i,
    score: 9,
  },
  {
    theme: "城市碳排放与减排",
    regex:
      /carbon|emission|decarboni|net[- ]?zero|fossil|energy transition|climate goal|building material stock|embodied carbon|building stock/i,
    score: 8,
  },
  {
    theme: "适应与韧性治理",
    regex:
      /adaptation|resilience|flood|flooding|hurricane|disaster|risk|governance|policy|vulnerability|resilient|hazard/i,
    score: 8,
  },
  {
    theme: "遥感监测与评估",
    regex:
      /remote sensing|satellite|mapping|observation|monitoring|spatial|raster|imagery|earth observation|lidar/i,
    score: 7,
  },
  {
    theme: "城市可持续与系统转型",
    regex:
      /sustainab|sustainable city|sustainable cities|circular|resource|waste|clean energy|green infrastructure|environmental justice/i,
    score: 7,
  },
  {
    theme: "中国与东亚城市",
    regex: /china|chinese|beijing|shanghai|guangzhou|shenzhen|hong kong|east asia/i,
    score: 4,
  },
];

const NEGATIVE_TITLE =
  /editorial|guest editorial|correction|publisher correction|author correction|corrigendum|erratum|news|comment|commentary|reply to|retraction|the year that was|book review|foreword|introduction to/i;

const JOURNAL_WEIGHT = new Map(
  JOURNAL_PRIORITY.map((journal, index) => [journal, Math.max(1, 30 - index)]),
);

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await walk(target)));
    } else if (entry.isFile() && entry.name.endsWith("_inventory.json")) {
      out.push(target);
    }
  }
  return out;
}

function scoreArticle(article) {
  const title = String(article.title || "").trim();
  if (!title) return null;

  let score = 0;
  const matchedThemes = [];
  for (const pattern of PATTERNS) {
    if (pattern.regex.test(title)) {
      score += pattern.score;
      matchedThemes.push(pattern.theme);
    }
  }

  if (NEGATIVE_TITLE.test(title)) {
    score -= 25;
  }

  const urbanSignal =
    /urban|city|cities|building|buildings|land use|metropolitan|neighborhood|district/i.test(
      title,
    ) || URBAN_JOURNALS.has(String(article.journal || ""));

  if (urbanSignal) {
    score += 6;
  }

  const pageMatch = String(article.page || "").match(/^(\d+)-(\d+)$/);
  if (pageMatch) {
    const span = Number(pageMatch[2]) - Number(pageMatch[1]);
    if (span >= 6) score += 2;
    if (span <= 1) score -= 4;
  }

  score += JOURNAL_WEIGHT.get(String(article.journal || "")) || 0;

  const uniqueThemes = [...new Set(matchedThemes)];
  if (uniqueThemes.length >= 2) {
    score += 4;
  }

  if (!urbanSignal && !uniqueThemes.includes("中国与东亚城市")) {
    return null;
  }

  if (score < 30) {
    return null;
  }

  const priorityTier = score >= 50 ? "P1" : score >= 42 ? "P2" : "P3";

  return {
    ...article,
    matched_themes: uniqueThemes,
    urban_signal: urbanSignal,
    selection_score: score,
    priority_tier: priorityTier,
  };
}

function compareCandidates(a, b) {
  return (
    a.year - b.year ||
    b.selection_score - a.selection_score ||
    String(a.journal).localeCompare(String(b.journal)) ||
    String(a.title).localeCompare(String(b.title))
  );
}

function topWithJournalCap(items, limit, perJournalCap) {
  const counts = new Map();
  const out = [];
  for (const item of items) {
    const count = counts.get(item.journal) || 0;
    if (count >= perJournalCap) continue;
    out.push(item);
    counts.set(item.journal, count + 1);
    if (out.length >= limit) break;
  }
  return out;
}

function toMdTable(rows) {
  return [
    "| 优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |",
    "|---|---:|---|---|---|---:|---|",
    ...rows.map(
      (row) =>
        `| ${row.priority_tier} | ${row.year} | ${row.journal} | ${row.title.replaceAll(
          "|",
          "\\|",
        )} | ${row.matched_themes.join(" / ")} | ${row.selection_score} | ${row.doi} |`,
    ),
  ].join("\n");
}

const inventoryFiles = [
  ...(await walk(INVENTORY_ROOTS[0])),
  ...(await walk(INVENTORY_ROOTS[1])),
];

const allCandidates = [];
const inventorySummaries = [];

for (const file of inventoryFiles) {
  const raw = stripBom(await fs.readFile(file, "utf8"));
  const inventory = JSON.parse(raw);
  inventorySummaries.push({
    journal: inventory.journal,
    year: inventory.year,
    article_count: inventory.article_count,
    suspicious_cap: Boolean(
      inventory.suspicious_cap ||
        inventory.article_count === 1000 ||
        inventory.article_count === 2000,
    ),
    until_date: inventory.until_date || "",
    inventory_path: file,
  });

  for (const article of inventory.articles || []) {
    const scored = scoreArticle(article);
    if (!scored) continue;
    allCandidates.push({
      title: scored.title,
      doi: scored.doi || "",
      article_url: scored.article_url || "",
      journal: scored.journal || inventory.journal,
      year: Number(scored.year || inventory.year),
      month: scored.month ?? null,
      day: scored.day ?? null,
      volume: scored.volume || "",
      issue: scored.issue || "",
      page: scored.page || "",
      matched_themes: scored.matched_themes,
      selection_score: scored.selection_score,
      priority_tier: scored.priority_tier,
      inventory_path: file,
    });
  }
}

allCandidates.sort(compareCandidates);

const topPerJournalYear = [];
for (const [key, items] of Object.entries(
  Object.groupBy(allCandidates, (item) => `${item.journal}__${item.year}`),
)) {
  void key;
  const picked = items.slice().sort(compareCandidates).slice(0, 5);
  topPerJournalYear.push(...picked);
}
topPerJournalYear.sort(compareCandidates);

const topPerYear = {};
for (const [year, items] of Object.entries(
  Object.groupBy(topPerJournalYear, (item) => String(item.year)),
)) {
  topPerYear[year] = topWithJournalCap(items.slice().sort(compareCandidates), 12, 2);
}

const topPerTheme = {};
for (const theme of PATTERNS.map((item) => item.theme)) {
  const themed = topPerJournalYear
    .filter((item) => item.matched_themes.includes(theme))
    .sort((a, b) => b.selection_score - a.selection_score || compareCandidates(a, b));
  topPerTheme[theme] = topWithJournalCap(themed, 15, 3);
}

const journalSelectionSummary = Object.entries(
  Object.groupBy(topPerJournalYear, (item) => item.journal),
)
  .map(([journal, items]) => ({
    journal,
    selected_count: items.length,
    by_year: Object.entries(
      items.reduce((acc, item) => {
        acc[item.year] = (acc[item.year] || 0) + 1;
        return acc;
      }, {}),
    )
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([year, count]) => ({ year: Number(year), count })),
  }))
  .sort((a, b) => JOURNAL_PRIORITY.indexOf(a.journal) - JOURNAL_PRIORITY.indexOf(b.journal));

const payload = {
  generated_at: new Date().toISOString(),
  method: {
    description:
      "Title-based first-round selection across 2018-2026 inventories. The output is a screening shortlist, not final target confirmation.",
    candidate_threshold: 30,
    per_journal_year_cap: 5,
    yearly_display_cap: 12,
    yearly_journal_cap: 2,
    themes: PATTERNS.map(({ theme }) => theme),
  },
  inventory_summary: inventorySummaries,
  candidate_count: allCandidates.length,
  shortlisted_count: topPerJournalYear.length,
  top_per_journal_year: topPerJournalYear,
  top_per_year: topPerYear,
  top_per_theme: topPerTheme,
  journal_selection_summary: journalSelectionSummary,
};

await fs.mkdir(OUTPUT_DIR, { recursive: true });
await fs.writeFile(FULL_JSON, JSON.stringify(payload, null, 2), "utf8");

const suspiciousYears = inventorySummaries
  .filter((item) => item.suspicious_cap)
  .sort((a, b) => a.year - b.year || a.journal.localeCompare(b.journal));

const lines = [];
lines.push("# 2018-2026 第一轮目标筛选表");
lines.push("");
lines.push("说明：");
lines.push("- 这一版是基于 inventory 标题字段的首轮筛选，不是最终目标文献确认。");
lines.push("- 当前用于把全量元数据压缩成可操作候选池，后续再进入 PDF / HTML / 图片获取。");
lines.push("- `P1 / P2 / P3` 只是获取优先级，不等于最终论文质量结论。");
lines.push("");
lines.push("## 筛选规则");
lines.push("");
lines.push("- 研究主线：城市气候与热风险、城市形态与建成环境、城市碳排放与减排、适应与韧性治理、遥感监测与评估、城市可持续与系统转型。");
lines.push("- 标题出现明显负向信号（如 editorial、correction、reply、news）会降权。");
lines.push("- 第一轮只保留城市相关信号明确，或虽不直接含 urban/city 但与中国/东亚城市和核心主题强相关的条目。");
lines.push("- 每个 `期刊-年份` 最多保留 5 篇；每个年份的人读版主表最多展示 12 篇，且同刊最多 2 篇。");
lines.push("");
lines.push(`- 全量候选数：**${allCandidates.length}**`);
lines.push(`- 压缩后的首轮 shortlist 数：**${topPerJournalYear.length}**`);
lines.push(`- 机器结果文件：\`${FULL_JSON}\``);
lines.push("");
lines.push("## suspicious_cap 期刊年份");
lines.push("");
if (suspiciousYears.length === 0) {
  lines.push("- 当前无 suspicious_cap 条目。");
} else {
  for (const item of suspiciousYears) {
    lines.push(
      `- ${item.journal} / ${item.year}：${item.article_count} 条（疑似封顶，仅标记，不阻塞筛选）`,
    );
  }
}
lines.push("");

for (const year of Object.keys(topPerYear).sort()) {
  lines.push(`## ${year} 年度首批候选`);
  lines.push("");
  lines.push(toMdTable(topPerYear[year]));
  lines.push("");
}

lines.push("## 按主题的跨年高优先候选");
lines.push("");
for (const theme of PATTERNS.map((item) => item.theme)) {
  lines.push(`### ${theme}`);
  lines.push("");
  lines.push(toMdTable(topPerTheme[theme]));
  lines.push("");
}

lines.push("## 各期刊进入 shortlist 的条目数");
lines.push("");
lines.push("| 期刊 | shortlist 条目数 | 年份分布 |");
lines.push("|---|---:|---|");
for (const item of journalSelectionSummary) {
  const dist = item.by_year.map((row) => `${row.year}:${row.count}`).join(", ");
  lines.push(`| ${item.journal} | ${item.selected_count} | ${dist} |`);
}
lines.push("");
lines.push("## 下一步");
lines.push("");
lines.push("- 先从 `P1` 候选开始做资产获取。");
lines.push("- 获取顺序：PDF > HTML > 图片。");
lines.push("- 获取成功后，再逐步回写各 inventory 内的 `selected / access_level / asset_status / paper_root / deconstruction_md` 字段。");
lines.push("");

await fs.writeFile(MARKDOWN_OUT, lines.join("\n"), "utf8");

console.log(
  JSON.stringify(
    {
      inventoryFiles: inventoryFiles.length,
      allCandidates: allCandidates.length,
      shortlist: topPerJournalYear.length,
      markdown: MARKDOWN_OUT,
      json: FULL_JSON,
    },
    null,
    2,
  ),
);
