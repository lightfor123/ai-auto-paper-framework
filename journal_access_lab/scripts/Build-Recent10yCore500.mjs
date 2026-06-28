import fs from "node:fs";
import path from "node:path";

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const selectionDir = path.join(ROOT, "journal_access_lab", "selection");

const expandedQueuePath = path.join(selectionDir, "expanded_acquisition_queue_2018_2026.json");
const geographySelectionPath = path.join(selectionDir, "geography_theme_selection_2000_2026.json");

const supplementalJsonPath = path.join(selectionDir, "core440_recent10y_supplement_2017_2026.json");
const supplementalCsvPath = path.join(selectionDir, "core440_recent10y_supplement_2017_2026.csv");
const combinedJsonPath = path.join(selectionDir, "core500_recent10y_with_a1.json");
const combinedCsvPath = path.join(selectionDir, "core500_recent10y_with_a1.csv");
const summaryPath = path.join(selectionDir, "core500_recent10y_with_a1_summary.md");

const RECENT_START = 2017;
const RECENT_END = 2026;
const A1_COUNT = 60;
const SUPPLEMENT_COUNT = 440;

const DOMAIN_LABELS = {
  natural_geography: "Natural Geography",
  human_geography: "Human Geography",
  urban_studies: "Urban Studies",
};

const SUBTHEME_LABELS = {
  climate_meteorology: "Climate and Meteorology",
  hydrology_water: "Hydrology and Water",
  ecology_biodiversity: "Ecology and Biodiversity",
  land_surface_remote_sensing: "Land Surface and Remote Sensing",
  hazards_environmental_change: "Hazards and Environmental Change",
  cryosphere_coast_ocean: "Cryosphere, Coast and Ocean",
  population_migration: "Population and Migration",
  governance_policy_institutions: "Governance and Policy",
  land_use_territory_development: "Land Use and Territorial Development",
  justice_vulnerability_wellbeing: "Justice, Vulnerability and Wellbeing",
  economy_industry_transition: "Economy, Industry and Transition",
  rural_regional_development: "Rural and Regional Development",
  urban_climate_heat: "Urban Climate and Heat",
  urban_form_built_environment: "Urban Form and Built Environment",
  urban_planning_governance: "Urban Planning and Governance",
  urban_transport_mobility: "Urban Transport and Mobility",
  urban_sustainability_transition: "Urban Sustainability and Transition",
  urban_energy_emissions: "Urban Energy and Emissions",
  urban_resilience_risk: "Urban Resilience and Risk",
  urban_remote_sensing_monitoring: "Urban Remote Sensing and Monitoring",
  housing_community_settlement: "Housing, Community and Settlement",
};

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""));
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function paperKey(item) {
  const doi = normalizeText(item.doi);
  if (doi) return `doi:${doi}`;
  return `title:${normalizeText(item.title)}|year:${item.year || ""}|journal:${normalizeText(item.journal)}`;
}

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? value.join(" | ") : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function writeCsv(filePath, rows, columns) {
  const lines = [columns.join(",")];
  for (const row of rows) {
    lines.push(columns.map((col) => csvEscape(row[col])).join(","));
  }
  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
}

function topCounts(items, field, limit = 12) {
  const counter = new Map();
  for (const item of items) {
    const value = item[field];
    if (!value) continue;
    counter.set(value, (counter.get(value) || 0) + 1);
  }
  return [...counter.entries()]
    .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
    .slice(0, limit);
}

function cloneA1Item(item) {
  return {
    title: item.title,
    doi: item.doi || "",
    article_url: item.article_url || "",
    journal: item.journal || "",
    year: item.year || "",
    month: item.month || "",
    day: item.day || "",
    volume: item.volume || "",
    issue: item.issue || "",
    page: item.page || "",
    author_names: Array.isArray(item.author_names) ? item.author_names : [],
    primary_domain: "",
    primary_domain_label: "",
    all_domains: [],
    primary_subtheme: "",
    primary_subtheme_label: "",
    all_subthemes: [],
    method_tags: [],
    region_tags: [],
    selection_score: item.selection_score || "",
    scope_basis: "a1_queue",
    inventory_path: item.inventory_path || "",
    source_group: "A1",
    source_priority: item.acquisition_priority || "A1",
    inclusion_reason: "existing_A1_core",
    matched_themes: Array.isArray(item.matched_themes) ? item.matched_themes : [],
  };
}

function cloneRecentItem(item) {
  return {
    title: item.title,
    doi: item.doi || "",
    article_url: item.article_url || "",
    journal: item.journal || "",
    year: item.year || "",
    month: item.month || "",
    day: item.day || "",
    volume: item.volume || "",
    issue: item.issue || "",
    page: item.page || "",
    author_names: Array.isArray(item.author_names) ? item.author_names : [],
    primary_domain: item.primary_domain || "",
    primary_domain_label: DOMAIN_LABELS[item.primary_domain] || item.primary_domain || "",
    all_domains: Array.isArray(item.all_domains) ? item.all_domains : [],
    primary_subtheme: item.primary_subtheme || "",
    primary_subtheme_label: SUBTHEME_LABELS[item.primary_subtheme] || item.primary_subtheme || "",
    all_subthemes: Array.isArray(item.all_subthemes) ? item.all_subthemes : [],
    method_tags: Array.isArray(item.method_tags) ? item.method_tags : [],
    region_tags: Array.isArray(item.region_tags) ? item.region_tags : [],
    selection_score: item.selection_score || "",
    scope_basis: item.scope_basis || "",
    inventory_path: item.inventory_path || "",
    source_group: "RECENT10Y_SUPPLEMENT",
    source_priority: "R10",
    inclusion_reason: "recent10y_balanced_high_score",
    matched_themes: [],
  };
}

const expandedQueue = readJson(expandedQueuePath);
const geographySelection = readJson(geographySelectionPath);
const geographySelectedCount = Number(
  geographySelection.selected_count || (geographySelection.items || []).length || 0,
);

const a1Items = expandedQueue.items.filter((item) => item.acquisition_priority === "A1");
if (a1Items.length !== A1_COUNT) {
  throw new Error(`Expected ${A1_COUNT} A1 items, got ${a1Items.length}`);
}

const existingKeys = new Set(a1Items.map(paperKey));

const recentPool = Object.values(geographySelection.items || {})
  .filter((item) => Number(item.year) >= RECENT_START && Number(item.year) <= RECENT_END)
  .filter((item) => !existingKeys.has(paperKey(item)))
  .sort((a, b) => {
    const scoreDiff = Number(b.selection_score || 0) - Number(a.selection_score || 0);
    if (scoreDiff !== 0) return scoreDiff;
    const yearDiff = Number(b.year || 0) - Number(a.year || 0);
    if (yearDiff !== 0) return yearDiff;
    return String(a.title).localeCompare(String(b.title));
  });

const years = Array.from({ length: RECENT_END - RECENT_START + 1 }, (_, index) => RECENT_START + index);
const domainQuotas = [
  ["natural_geography", 19],
  ["urban_studies", 14],
  ["human_geography", 11],
];

const selected = [];
const selectedKeys = new Set();

for (const year of years) {
  const yearRows = recentPool.filter((item) => Number(item.year) === year);

  for (const [domain, quota] of domainQuotas) {
    const domainRows = yearRows.filter((item) => item.primary_domain === domain);
    const chosenForDomain = [];
    const journalCounts = new Map();
    const subthemeCounts = new Map();

    for (const item of domainRows) {
      const key = paperKey(item);
      if (selectedKeys.has(key)) continue;
      const journal = item.journal || "";
      const subtheme = item.primary_subtheme || "";
      if ((journalCounts.get(journal) || 0) >= 3) continue;
      if ((subthemeCounts.get(subtheme) || 0) >= 2) continue;
      chosenForDomain.push(item);
      selectedKeys.add(key);
      journalCounts.set(journal, (journalCounts.get(journal) || 0) + 1);
      subthemeCounts.set(subtheme, (subthemeCounts.get(subtheme) || 0) + 1);
      if (chosenForDomain.length >= quota) break;
    }

    if (chosenForDomain.length < quota) {
      for (const item of domainRows) {
        const key = paperKey(item);
        if (selectedKeys.has(key)) continue;
        chosenForDomain.push(item);
        selectedKeys.add(key);
        if (chosenForDomain.length >= quota) break;
      }
    }

    selected.push(...chosenForDomain);
  }
}

if (selected.length < SUPPLEMENT_COUNT) {
  for (const item of recentPool) {
    const key = paperKey(item);
    if (selectedKeys.has(key)) continue;
    selected.push(item);
    selectedKeys.add(key);
    if (selected.length >= SUPPLEMENT_COUNT) break;
  }
}

if (selected.length > SUPPLEMENT_COUNT) {
  selected.length = SUPPLEMENT_COUNT;
}

if (selected.length !== SUPPLEMENT_COUNT) {
  throw new Error(`Expected ${SUPPLEMENT_COUNT} supplemental items, got ${selected.length}`);
}

const supplementalItems = selected.map(cloneRecentItem);
const combinedItems = [...a1Items.map(cloneA1Item), ...supplementalItems];

const columns = [
  "source_group",
  "source_priority",
  "inclusion_reason",
  "title",
  "doi",
  "article_url",
  "journal",
  "year",
  "month",
  "day",
  "volume",
  "issue",
  "page",
  "selection_score",
  "primary_domain",
  "primary_domain_label",
  "all_domains",
  "primary_subtheme",
  "primary_subtheme_label",
  "all_subthemes",
  "author_names",
  "method_tags",
  "region_tags",
  "scope_basis",
  "inventory_path",
  "matched_themes",
];

writeCsv(supplementalCsvPath, supplementalItems, columns);
writeCsv(combinedCsvPath, combinedItems, columns);

fs.writeFileSync(
  supplementalJsonPath,
  JSON.stringify(
    {
      generated_at: new Date().toISOString(),
      source: geographySelectionPath,
      rule: {
        years: `${RECENT_START}-${RECENT_END}`,
        selected_count: SUPPLEMENT_COUNT,
        excluded_existing_group: "A1",
        year_quota: 44,
        domain_quota_per_year: {
          natural_geography: 19,
          urban_studies: 14,
          human_geography: 11,
        },
        within_domain_caps: {
          journal_per_year: 3,
          primary_subtheme_per_year: 2,
        },
        fallback: "score-desc backfill within recent pool",
      },
      items: supplementalItems,
    },
    null,
    2
  ),
  "utf8"
);

fs.writeFileSync(
  combinedJsonPath,
  JSON.stringify(
    {
      generated_at: new Date().toISOString(),
      source_groups: {
        a1: expandedQueuePath,
        recent10y_supplement: supplementalJsonPath,
      },
      rule: {
        years: `${RECENT_START}-${RECENT_END}`,
        total_count: A1_COUNT + SUPPLEMENT_COUNT,
        a1_count: A1_COUNT,
        recent10y_supplement_count: SUPPLEMENT_COUNT,
      },
      items: combinedItems,
    },
    null,
    2
  ),
  "utf8"
);

const summary = [
  "# Core500 Recent10Y With A1",
  "",
  `- generated_at: ${new Date().toISOString()}`,
  `- years: ${RECENT_START}-${RECENT_END}`,
  `- A1 carried over: ${A1_COUNT}`,
  `- supplemental selected from geography ${geographySelectedCount} pool: ${SUPPLEMENT_COUNT}`,
  `- combined total: ${A1_COUNT + SUPPLEMENT_COUNT}`,
  "",
  "## Supplemental top journals",
  ...topCounts(supplementalItems, "journal", 15).map(([journal, count]) => `- ${journal}: ${count}`),
  "",
  "## Supplemental top domains",
  ...topCounts(supplementalItems, "primary_domain_label", 10).map(([domain, count]) => `- ${domain}: ${count}`),
  "",
  "## Supplemental top subthemes",
  ...topCounts(supplementalItems, "primary_subtheme_label", 15).map(([subtheme, count]) => `- ${subtheme}: ${count}`),
].join("\n");

fs.writeFileSync(summaryPath, summary, "utf8");

console.log(
  JSON.stringify(
    {
      recent_pool_size: recentPool.length,
      supplemental_selected: supplementalItems.length,
      combined_total: combinedItems.length,
      supplemental_top_journals: topCounts(supplementalItems, "journal", 10),
      supplemental_top_domains: topCounts(supplementalItems, "primary_domain_label", 10),
      outputs: {
        supplemental_json: supplementalJsonPath,
        supplemental_csv: supplementalCsvPath,
        combined_json: combinedJsonPath,
        combined_csv: combinedCsvPath,
        summary_md: summaryPath,
      },
    },
    null,
    2
  )
);
