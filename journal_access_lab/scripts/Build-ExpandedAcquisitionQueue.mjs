import fs from "node:fs/promises";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const ROUND1_JSON = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "target_selection_round1_scored.json",
);
const OUT_DIR = path.join(ROOT, "journal_access_lab", "selection");
const OUT_JSON = path.join(
  OUT_DIR,
  "expanded_acquisition_queue_2018_2026.json",
);
const OUT_MANIFEST = path.join(
  ROOT,
  "journal_access_lab",
  "manifests",
  "expanded_acquisition_manifest_2018_2026.json",
);
const OUT_MD = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "08_Case_Deconstruction",
  "expanded_acquisition_queue_2018_2026.md",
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

const JOURNAL_RANK = new Map(
  JOURNAL_PRIORITY.map((journal, index) => [journal, index + 1]),
);

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function compareItems(a, b) {
  return (
    a.year - b.year ||
    b.selection_score - a.selection_score ||
    (JOURNAL_RANK.get(a.journal) || 999) - (JOURNAL_RANK.get(b.journal) || 999) ||
    a.title.localeCompare(b.title)
  );
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120);
}

function dedupeKey(item) {
  return item.doi || `${item.journal}__${item.year}__${item.title}`;
}

function pickExpanded(items) {
  const yearCap = 28;
  const journalYearCap = 3;
  const journalOverallCap = 12;

  const picked = [];
  const seen = new Set();
  const journalOverall = new Map();

  const groupedByYear = Object.entries(
    Object.groupBy(items, (item) => String(item.year)),
  ).sort((a, b) => Number(a[0]) - Number(b[0]));

  for (const [year, yearItems] of groupedByYear) {
    const journalYear = new Map();
    let yearCount = 0;
    for (const item of yearItems.sort(compareItems)) {
      const key = dedupeKey(item);
      if (seen.has(key)) continue;
      const overallCount = journalOverall.get(item.journal) || 0;
      const sameYearCount = journalYear.get(item.journal) || 0;
      if (overallCount >= journalOverallCap) continue;
      if (sameYearCount >= journalYearCap) continue;
      picked.push(item);
      seen.add(key);
      journalOverall.set(item.journal, overallCount + 1);
      journalYear.set(item.journal, sameYearCount + 1);
      yearCount += 1;
      if (yearCount >= yearCap) break;
    }
  }

  return picked.sort(compareItems);
}

function mdTable(rows) {
  return [
    "| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |",
    "|---|---:|---|---|---|---:|---|",
    ...rows.map(
      (row) =>
        `| ${row.acquisition_priority} | ${row.year} | ${row.journal} | ${row.title.replaceAll(
          "|",
          "\\|",
        )} | ${row.matched_themes.join(" / ")} | ${row.selection_score} | ${row.doi} |`,
    ),
  ].join("\n");
}

const round1 = JSON.parse(stripBom(await fs.readFile(ROUND1_JSON, "utf8")));

const basePool = round1.top_per_journal_year
  .filter((item) => item.selection_score >= 42)
  .sort(compareItems);

const selected = pickExpanded(basePool).map((item, index) => ({
  ...item,
  acquisition_priority: index < 60 ? "A1" : index < 140 ? "A2" : "A3",
  selected_for_acquisition: true,
  acquisition_status: "not_started",
  planned_assets: ["pdf", "html", "images"],
  paper_library_root: path.join(
    "<PAPER_LIBRARY>",
    String(item.year),
    item.journal,
    slugify(item.title),
  ),
  deconstruction_md: "",
  notes: "",
}));

const byYear = Object.entries(
  selected.reduce((acc, item) => {
    acc[item.year] = acc[item.year] || [];
    acc[item.year].push(item);
    return acc;
  }, {}),
).sort((a, b) => Number(a[0]) - Number(b[0]));

const byJournal = Object.entries(
  selected.reduce((acc, item) => {
    acc[item.journal] = acc[item.journal] || 0;
    acc[item.journal] += 1;
    return acc;
  }, {}),
)
  .map(([journal, count]) => ({ journal, count }))
  .sort(
    (a, b) =>
      b.count - a.count ||
      (JOURNAL_RANK.get(a.journal) || 999) - (JOURNAL_RANK.get(b.journal) || 999),
  );

const manifest = {
  generated_at: new Date().toISOString(),
  source_round1: ROUND1_JSON,
  selection_rule: {
    base_pool: "selection_score >= 42 (P1 + strong P2)",
    year_cap: 28,
    journal_year_cap: 3,
    journal_overall_cap: 12,
    acquisition_priority_bands: {
      A1: "top 60",
      A2: "61-140",
      A3: "141+",
    },
  },
  total_selected: selected.length,
  items: selected,
};

await fs.mkdir(OUT_DIR, { recursive: true });
await fs.writeFile(OUT_JSON, JSON.stringify(manifest, null, 2), "utf8");
await fs.writeFile(OUT_MANIFEST, JSON.stringify(manifest, null, 2), "utf8");

const lines = [];
lines.push("# 扩容正式获取队列（2018-2026）");
lines.push("");
lines.push("说明：");
lines.push("- 这是一版 200+ 的正式获取队列，用来支撑 D 盘论文库的批量建设。");
lines.push("- 基础池不是只看 P1，而是采用 `selection_score >= 42`，即 `P1 + 强 P2`。");
lines.push("- 仍保留分布控制，避免队列被少数期刊完全淹没。");
lines.push("");
lines.push("## 当前规则");
lines.push("");
lines.push("- 基础池：`selection_score >= 42`");
lines.push("- 每年最多 `28` 篇");
lines.push("- 同刊同年最多 `3` 篇");
lines.push("- 同刊全阶段最多 `12` 篇");
lines.push("- 获取顺序：`A1 -> A2 -> A3`");
lines.push("");
lines.push(`- 总条目数：**${selected.length}**`);
lines.push(`- 机器清单：\`${OUT_JSON}\``);
lines.push(`- manifest：\`${OUT_MANIFEST}\``);
lines.push("");
lines.push("## 获取优先级");
lines.push("");
lines.push("- `A1`：前 60 篇，立即获取");
lines.push("- `A2`：第 61-140 篇，A1 后继续");
lines.push("- `A3`：其余扩展队列");
lines.push("");

for (const [year, items] of byYear) {
  lines.push(`## ${year} 年获取队列`);
  lines.push("");
  lines.push(mdTable(items));
  lines.push("");
}

lines.push("## 各期刊入选数量");
lines.push("");
lines.push("| 期刊 | 条目数 |");
lines.push("|---|---:|");
for (const item of byJournal) {
  lines.push(`| ${item.journal} | ${item.count} |`);
}
lines.push("");
lines.push("## 执行规则");
lines.push("");
lines.push("- 每篇论文优先尝试保存 PDF。");
lines.push("- 若 PDF 不可得，则保存 HTML 页面快照。");
lines.push("- 若 HTML 也不完整，则尽量保存图表图片和页面截图。");
lines.push("- 获取完成后，再进入拆解。");
lines.push("");

await fs.writeFile(OUT_MD, lines.join("\n"), "utf8");

console.log(
  JSON.stringify(
    {
      selected: selected.length,
      outJson: OUT_JSON,
      outManifest: OUT_MANIFEST,
      outMarkdown: OUT_MD,
    },
    null,
    2,
  ),
);
