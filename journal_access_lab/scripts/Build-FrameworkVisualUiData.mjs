import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const projectRoot = path.join(root, "AI-Auto-Paper-Framework");
const uiDir = path.join(projectRoot, "00_Governance", "framework_visual_ui");
const a1ManifestPath = path.join(root, "journal_access_lab", "manifests", "a1_acquisition_manifest_2018_2026.json");
const expandedQueuePath = path.join(root, "journal_access_lab", "selection", "expanded_acquisition_queue_2018_2026.json");
const inventory2018Dir = path.join(root, "journal_access_lab", "inventories", "2018_all", "2018");
const inventory2019to2026Dir = path.join(root, "journal_access_lab", "inventories", "2019_2026_all");
const goldRefinedDir = path.join(projectRoot, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_gold_refined");
const remainingPacketsDir = path.join(projectRoot, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_remaining_data_first_packets");
const formalDataCardsDir = path.join(projectRoot, "01_Data", "paper_derived_source_cards");
const a1IndexPath = path.join(projectRoot, "08_Case_Deconstruction", "A1_fulltext_round1", "INDEX.md");
const storyDir = path.join(projectRoot, "02_Story");
const methodsDir = path.join(projectRoot, "03_Methods");
const visualizationDir = path.join(projectRoot, "04_Visualization");
const writingDir = path.join(projectRoot, "05_Writing");
const standardsDir = path.join(projectRoot, "06_Standards");
const scoutingDir = path.join(projectRoot, "07_Scouting");
const visualizationTemplatesDir = path.join(projectRoot, "04_Visualization", "code_templates");
const scoutingExternalSkillDir = path.join(projectRoot, "07_Scouting", "external_skill_repos");
const scoutingSocialDir = path.join(projectRoot, "07_Scouting", "social_public_platforms");
const journalMasterTablePath = path.join(projectRoot, "06_Standards", "journal_master_table.md");
const paperLibraryRoot = "<PAPER_LIBRARY>";

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function countFiles(dirPath, predicate) {
  return fs.readdirSync(dirPath, { withFileTypes: true }).filter((entry) => {
    return entry.isFile() && predicate(entry.name);
  }).length;
}

function countDirectories(dirPath) {
  return fs.existsSync(dirPath)
    ? fs.readdirSync(dirPath, { withFileTypes: true }).filter((entry) => entry.isDirectory()).length
    : 0;
}

function walkFiles(dirPath, matcher) {
  const found = [];
  if (!fs.existsSync(dirPath)) return found;
  const queue = [dirPath];
  while (queue.length) {
    const current = queue.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        queue.push(fullPath);
      } else if (matcher(entry.name, fullPath)) {
        found.push(fullPath);
      }
    }
  }
  return found;
}

function extractExpandedQueueCount(filePath) {
  const raw = readText(filePath);
  const match = raw.match(/"total_selected"\s*:\s*(\d+)/);
  return match ? Number(match[1]) : null;
}

function extractManifestSlugs(filePath) {
  const raw = readText(filePath);
  const matches = [...raw.matchAll(/"slug"\s*:\s*"([^"]+)"/g)];
  return matches.map((match) => match[1]);
}

function detectInventoryRange() {
  const years = [];
  if (fs.existsSync(inventory2018Dir)) years.push(2018);
  if (fs.existsSync(inventory2019to2026Dir)) {
    for (const entry of fs.readdirSync(inventory2019to2026Dir, { withFileTypes: true })) {
      if (entry.isDirectory() && /^\d{4}$/.test(entry.name)) {
        years.push(Number(entry.name));
      }
    }
  }
  years.sort((a, b) => a - b);
  if (!years.length) return "unknown";
  return `${years[0]}-${years[years.length - 1]}`;
}

function extractA1CountsFromIndex(filePath) {
  const raw = readText(filePath);
  const total = raw.match(/总条目[^\d]*(\d+)/);
  const html = raw.match(/HTML[^\d]*(\d+)/);
  const pdf = raw.match(/PDF[^\d]*(\d+)/);
  return {
    total: total ? Number(total[1]) : null,
    html: html ? Number(html[1]) : null,
    pdf: pdf ? Number(pdf[1]) : null,
  };
}

function extractKeptJournalCount(filePath) {
  const raw = readText(filePath);
  const rows = raw.match(/^\|\s*\d+\s*\|.*\|\s*保留\s*\|/gm);
  return rows ? rows.length : 0;
}

function buildSummary() {
  const a1Slugs = extractManifestSlugs(a1ManifestPath);
  const a1IndexCounts = extractA1CountsFromIndex(a1IndexPath);

  const inventory2018Files = walkFiles(inventory2018Dir, (name) => name.endsWith("_inventory.json")).length;
  const inventory2019to2026Files = walkFiles(inventory2019to2026Dir, (name) => name.endsWith("_inventory.json")).length;

  return {
    generatedAt: new Date().toISOString(),
    inventoryRange: detectInventoryRange(),
    inventoryFiles: inventory2018Files + inventory2019to2026Files,
    expandedQueue: extractExpandedQueueCount(expandedQueuePath) ?? 206,
    a1ManifestCount: a1IndexCounts.total ?? a1Slugs.length,
    a1MatchedStatusCount: a1Slugs.length,
    a1HtmlCount: a1IndexCounts.html ?? 60,
    a1PdfCount: a1IndexCounts.pdf ?? 15,
    goldRefined: countFiles(goldRefinedDir, (name) => name.endsWith("_refined.md")),
    remainingPackets: countFiles(remainingPacketsDir, (name) => name.endsWith("_data_first.md")),
    formalDataCards: countFiles(formalDataCardsDir, (name) => /^PaperDerived_.*\.md$/.test(name)),
    modulesWithSubpages: 8,
  };
}

function buildPayload() {
  const summary = buildSummary();
  return {
    generatedAt: summary.generatedAt,
    summary,
    pages: {
      data: {
        formalDataCards: summary.formalDataCards,
      },
      story: {
        storyDirs: countDirectories(storyDir),
        goldRefined: summary.goldRefined,
      },
      methods: {
        methodDirs: countDirectories(methodsDir),
        goldRefined: summary.goldRefined,
      },
      visualization: {
        visualizationDirs: countDirectories(visualizationDir),
        templateFiles: walkFiles(visualizationTemplatesDir, () => true).length,
      },
      writing: {
        writingDirs: countDirectories(writingDir),
        goldRefined: summary.goldRefined,
      },
      standards: {
        standardsDirs: countDirectories(standardsDir),
        keptJournals: extractKeptJournalCount(journalMasterTablePath),
        inventoryRange: summary.inventoryRange,
      },
      scouting: {
        scoutingDirs: countDirectories(scoutingDir),
        externalSkillRepoFiles: fs.existsSync(scoutingExternalSkillDir)
          ? countFiles(scoutingExternalSkillDir, () => true)
          : 0,
        socialPlatformFiles: walkFiles(scoutingSocialDir, () => true).length,
      },
      deconstruction: {
        a1ManifestCount: summary.a1ManifestCount,
        a1HtmlCount: summary.a1HtmlCount,
        a1PdfCount: summary.a1PdfCount,
        goldRefined: summary.goldRefined,
        remainingPackets: summary.remainingPackets,
      },
    },
  };
}

const payload = buildPayload();
const outputPath = path.join(uiDir, "data.js");
const serialized = `window.FRAMEWORK_DATA = ${JSON.stringify(payload, null, 2)};\n`;
fs.writeFileSync(outputPath, serialized, "utf8");
console.log(JSON.stringify({ outputPath, summary: payload.summary }, null, 2));
