import fs from "node:fs";
import path from "node:path";

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function csvEscape(value) {
  const text = String(value ?? "");
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function walkInventoryFiles(root, out = []) {
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) {
      walkInventoryFiles(full, out);
    } else if (entry.isFile() && entry.name.endsWith("_inventory.json")) {
      out.push(full);
    }
  }
  return out;
}

function groupBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    const bucket = map.get(key);
    if (bucket) {
      bucket.push(item);
    } else {
      map.set(key, [item]);
    }
  }
  return map;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
}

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

const DOMAIN_PATTERNS = [
  {
    domain: "natural_geography",
    subtheme: "climate_meteorology",
    score: 10,
    regex:
      /\b(climate|meteorolog|temperature|precipitation|rainfall|monsoon|drought|heatwave|extreme heat|humidity|evapotranspiration|atmospheric|storm|cyclone|weather|warming)\b/i,
  },
  {
    domain: "natural_geography",
    subtheme: "hydrology_water",
    score: 10,
    regex:
      /\b(hydrolog|river basin|watershed|runoff|streamflow|groundwater|surface water|water quality|water resource|wetland|floodplain|river|delta|estuary|drainage)\b/i,
  },
  {
    domain: "natural_geography",
    subtheme: "ecology_biodiversity",
    score: 8,
    regex:
      /\b(ecolog|biodivers|vegetation|forest|tree cover|habitat\b|species|ecosystem|greening|carbon sink|phenology|biome)\b/i,
  },
  {
    domain: "natural_geography",
    subtheme: "land_surface_remote_sensing",
    score: 8,
    regex:
      /\b(remote sensing|satellite|earth observation|land cover|land surface|surface temperature|ndvi|nighttime light|lidar|imagery|mapping|spatiotemporal|spatial pattern)\b/i,
  },
  {
    domain: "natural_geography",
    subtheme: "hazards_environmental_change",
    score: 8,
    regex:
      /\b(disaster|hazard|wildfire|fire\b|erosion|landslide|desertification|environmental change|global change|exposure|risk)\b/i,
  },
  {
    domain: "natural_geography",
    subtheme: "cryosphere_coast_ocean",
    score: 8,
    regex:
      /\b(glacier|cryosphere|permafrost|sea level|coastal|coastline|marine|ocean|shoreline)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "population_migration",
    score: 8,
    regex:
      /\b(population|migration|demograph|aging|ageing|segregation|gentrification|resident|household|settler|mobility)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "governance_policy_institutions",
    score: 9,
    regex:
      /\b(governance|policy|institution|regulation|govern|planning|participation|management|adaptive governance|zoning)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "land_use_territory_development",
    score: 9,
    regex:
      /\b(land use|land-use|territor|spatial planning|regional development|urbanization|peri-urban|settlement|farmland|agricultural land)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "justice_vulnerability_wellbeing",
    score: 8,
    regex:
      /\b(inequal|equity|justice|vulnerab|wellbeing|well-being|poverty|social vulnerability|environmental justice|inclusion)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "economy_industry_transition",
    score: 8,
    regex:
      /\b(economic|industry|industrial|innovation|employment|labor|tourism|resource transition|energy transition|decarboni|net zero|carbon emission)\b/i,
  },
  {
    domain: "human_geography",
    subtheme: "rural_regional_development",
    score: 8,
    regex:
      /\b(rural|regional|village|county|small town|agricultur|food system|livelihood|agrarian)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_climate_heat",
    score: 12,
    regex:
      /\b(urban heat|heat island|urban climate|thermal comfort|heat exposure|street canyon|cooling|urban overheating)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_form_built_environment",
    score: 10,
    regex:
      /\b(urban form|built environment|density|densification|sprawl|compact city|urban morphology|building stock|land use mix|neighborhood|neighbourhood)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_planning_governance",
    score: 10,
    regex:
      /\b(urban planning|city planning|urban governance|urban policy|urban regeneration|redevelopment|municipal|smart city|city-region)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_transport_mobility",
    score: 9,
    regex:
      /\b(transport|transit|commut|traffic|walkability|bike|bicycle|metro|rail|mobility|public transport)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_sustainability_transition",
    score: 10,
    regex:
      /\b(sustainable city|sustainable cities|urban sustainability|circular city|green infrastructure|nature-based solution|urban metabolism)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_energy_emissions",
    score: 10,
    regex:
      /\b(urban emission|city emission|building energy|urban decarboni|city carbon|urban energy|building retrofit|building operation)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_resilience_risk",
    score: 10,
    regex:
      /\b(urban resilience|urban flood|urban risk|urban adaptation|resilient city|urban hazard|urban vulnerability)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "urban_remote_sensing_monitoring",
    score: 9,
    regex:
      /\b(urban remote sensing|urban mapping|urban growth|urban expansion|impervious surface|land surface temperature|nighttime light)\b/i,
  },
  {
    domain: "urban_studies",
    subtheme: "housing_community_settlement",
    score: 8,
    regex:
      /\b(housing|community|settlement|residential|informal settlement|public space|place-making|place making)\b/i,
  },
];

const JOURNAL_PRIORS = {
  "Nature Cities": { urban_studies: 10, human_geography: 3, natural_geography: 2 },
  "npj Urban Sustainability": { urban_studies: 10, human_geography: 3, natural_geography: 2 },
  Cities: { urban_studies: 9, human_geography: 5 },
  "Urban Climate": { urban_studies: 10, natural_geography: 3 },
  "Sustainable Cities and Society": { urban_studies: 9, human_geography: 4 },
  "Habitat International": { urban_studies: 8, human_geography: 6 },
  "Landscape and Urban Planning": { urban_studies: 8, human_geography: 5, natural_geography: 4 },
  "Land Use Policy": { human_geography: 9, urban_studies: 4 },
  "Global Environmental Change": { human_geography: 8, natural_geography: 6 },
  "Environmental Research Letters": { natural_geography: 8, human_geography: 5 },
  "Earth's Future": { natural_geography: 9, human_geography: 4 },
  "Geophysical Research Letters": { natural_geography: 9, human_geography: 3, urban_studies: 1 },
  "Communications Earth & Environment": { natural_geography: 9, human_geography: 3 },
  "Nature Climate Change": { natural_geography: 8, human_geography: 5, urban_studies: 2 },
  "Nature Sustainability": { human_geography: 7, urban_studies: 5, natural_geography: 4 },
  "Remote Sensing of Environment": { natural_geography: 8, urban_studies: 4, human_geography: 2 },
  "Building and Environment": { urban_studies: 6, human_geography: 2 },
  "Energy and Buildings": { urban_studies: 6, human_geography: 2 },
  "Applied Energy": { urban_studies: 4, human_geography: 3 },
  "Resources Conservation and Recycling": { urban_studies: 4, human_geography: 4 },
  "Environmental Science & Technology": { natural_geography: 5, human_geography: 4, urban_studies: 3 },
  "One Earth": { natural_geography: 5, human_geography: 5, urban_studies: 3 },
  Nature: { natural_geography: 1, human_geography: 1, urban_studies: 1 },
  Science: { natural_geography: 1, human_geography: 1, urban_studies: 1 },
  PNAS: { natural_geography: 1, human_geography: 1, urban_studies: 1 },
  "Nature Communications": { natural_geography: 1, human_geography: 1, urban_studies: 1 },
};

const ALWAYS_SCOPE_JOURNALS = new Set([
  "Nature Cities",
  "npj Urban Sustainability",
  "Cities",
  "Urban Climate",
  "Sustainable Cities and Society",
  "Habitat International",
  "Landscape and Urban Planning",
  "Land Use Policy",
  "Global Environmental Change",
  "Environmental Research Letters",
  "Earth's Future",
  "Geophysical Research Letters",
  "Communications Earth & Environment",
  "Nature Climate Change",
  "Nature Sustainability",
  "Remote Sensing of Environment",
]);

const NEGATIVE_TITLE =
  /\b(editorial|guest editorial|correction|publisher correction|author correction|corrigendum|erratum|news in brief|book review|foreword|reply to|retraction|perspective on|commentary)\b/i;

const NEGATIVE_SCIENCE_TITLE =
  /\b(gene|genome|genomic|protein|proteomic|enzyme|cell\b|cells\b|cancer|tumou?r|tumor|neuron|neuronal|synapse|mouse|mice|rat\b|bacterial|bacteri|viral|virus|immune|immun|antibody|disease|clinical|therapy|drug|pharmac|crystal|quantum|photon|electron|semiconductor|catalyst|nanoparticle|nanotube|polymer|synthesis|lithium|battery chemistry)\b/i;

const TITLE_SIGNAL =
  /\b(geograph|climate|environment|sustainab|land|urban|city|cities|rural|regional|planning|policy|governance|population|migration|housing|transport|mobility|energy|carbon|building|water|flood|drought|heat|remote sensing|satellite|ecolog|biodivers|ecosystem|coast|ocean|forest|vegetation|resilience|risk|justice)\b/i;

const REGION_TAGS = [
  { tag: "china", regex: /\b(china|chinese|beijing|shanghai|guangzhou|shenzhen|hong kong|wuhan|tibet|xinjiang)\b/i },
  { tag: "east_asia", regex: /\b(japan|korea|east asia|taiwan|tokyo|seoul)\b/i },
  { tag: "global", regex: /\b(global|world|worldwide|cross-country|cross national|international)\b/i },
  { tag: "us", regex: /\b(united states|u\.s\.|us cities|america|american)\b/i },
  { tag: "europe", regex: /\b(europe|european|eu\b|uk\b|united kingdom|london|germany|france|italy|spain)\b/i },
];

const METHOD_TAGS = [
  { tag: "review", regex: /\b(review|survey|meta-analysis|systematic review)\b/i },
  { tag: "remote_sensing", regex: /\b(remote sensing|satellite|lidar|earth observation|imagery|nighttime light)\b/i },
  { tag: "modeling", regex: /\b(model|modelling|modeling|scenario|simulation|forecast|projection)\b/i },
  { tag: "policy", regex: /\b(policy|governance|planning|institution|regulation)\b/i },
  { tag: "case_study", regex: /\b(case study|case of|evidence from|empirical|comparative)\b/i },
];

const FALLBACK_SUBTHEME_BY_JOURNAL = {
  "Nature Cities": "urban_sustainability_transition",
  "npj Urban Sustainability": "urban_sustainability_transition",
  Cities: "urban_planning_governance",
  "Urban Climate": "urban_climate_heat",
  "Sustainable Cities and Society": "urban_sustainability_transition",
  "Habitat International": "housing_community_settlement",
  "Landscape and Urban Planning": "urban_form_built_environment",
  "Land Use Policy": "land_use_territory_development",
  "Global Environmental Change": "governance_policy_institutions",
  "Environmental Research Letters": "climate_meteorology",
  "Earth's Future": "hazards_environmental_change",
  "Geophysical Research Letters": "climate_meteorology",
  "Communications Earth & Environment": "climate_meteorology",
  "Nature Climate Change": "climate_meteorology",
  "Nature Sustainability": "governance_policy_institutions",
  "Remote Sensing of Environment": "land_surface_remote_sensing",
};

function dedupe(values) {
  return [...new Set(values)];
}

function classifyArticle(article, inventoryFile) {
  const title = String(article.title || "").trim();
  const journal = String(article.journal || "");
  if (!title || NEGATIVE_TITLE.test(title)) {
    return null;
  }

  const journalPriors = JOURNAL_PRIORS[journal] || {};
  const domainScores = {
    natural_geography: journalPriors.natural_geography || 0,
    human_geography: journalPriors.human_geography || 0,
    urban_studies: journalPriors.urban_studies || 0,
  };

  const matchedSubthemes = [];
  for (const pattern of DOMAIN_PATTERNS) {
    if (pattern.regex.test(title)) {
      domainScores[pattern.domain] += pattern.score;
      matchedSubthemes.push(pattern.subtheme);
    }
  }

  const titleSignal = TITLE_SIGNAL.test(title);
  const alwaysScope = ALWAYS_SCOPE_JOURNALS.has(journal);
  const strongNegative = NEGATIVE_SCIENCE_TITLE.test(title);

  if (!alwaysScope && !titleSignal && matchedSubthemes.length === 0) {
    return null;
  }

  if (strongNegative && matchedSubthemes.length === 0) {
    return null;
  }

  if (strongNegative) {
    domainScores.natural_geography -= 6;
    domainScores.human_geography -= 6;
    domainScores.urban_studies -= 6;
  }

  const domains = Object.entries(domainScores)
    .filter(([, score]) => score >= 8)
    .sort((a, b) => b[1] - a[1])
    .map(([domain]) => domain);

  if (domains.length === 0) {
    return null;
  }

  if (matchedSubthemes.length === 0) {
    const fallback = FALLBACK_SUBTHEME_BY_JOURNAL[journal];
    if (fallback) {
      matchedSubthemes.push(fallback);
    }
  }

  const uniqueSubthemes = dedupe(matchedSubthemes);
  const primaryDomain = domains[0];
  const primarySubtheme =
    uniqueSubthemes.find((subtheme) =>
      DOMAIN_PATTERNS.some(
        (pattern) => pattern.domain === primaryDomain && pattern.subtheme === subtheme,
      ),
    ) || uniqueSubthemes[0];

  const methodTags = METHOD_TAGS.filter((item) => item.regex.test(title)).map((item) => item.tag);
  const regionTags = REGION_TAGS.filter((item) => item.regex.test(title)).map((item) => item.tag);

  const pageMatch = String(article.page || "").match(/^(\d+)-(\d+)$/);
  let pageBonus = 0;
  if (pageMatch) {
    const span = Number(pageMatch[2]) - Number(pageMatch[1]);
    if (span >= 6) pageBonus += 2;
    if (span <= 1) pageBonus -= 3;
  }

  const selectionScore =
    domains.reduce((sum, domain) => sum + domainScores[domain], 0) +
    uniqueSubthemes.length * 2 +
    methodTags.length +
    regionTags.length +
    pageBonus;

  return {
    title,
    doi: String(article.doi || ""),
    article_url: String(article.article_url || ""),
    journal,
    year: Number(article.year || 0),
    month: article.month ?? "",
    day: article.day ?? "",
    volume: String(article.volume || ""),
    issue: String(article.issue || ""),
    page: String(article.page || ""),
    author_names: Array.isArray(article.author_names) ? article.author_names : [],
    primary_domain: primaryDomain,
    all_domains: domains,
    primary_subtheme: primarySubtheme,
    all_subthemes: uniqueSubthemes,
    method_tags: methodTags,
    region_tags: regionTags,
    selection_score: selectionScore,
    scope_basis:
      alwaysScope && titleSignal
        ? "journal_and_title"
        : alwaysScope
          ? "journal_scope"
          : "title_scope",
    inventory_path: inventoryFile,
  };
}

function compareItems(a, b) {
  return (
    a.year - b.year ||
    String(a.journal).localeCompare(String(b.journal)) ||
    b.selection_score - a.selection_score ||
    String(a.title).localeCompare(String(b.title))
  );
}

function writeCsv(filePath, rows, headers) {
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  }
  fs.writeFileSync(filePath, `${lines.join("\r\n")}\r\n`, "utf8");
}

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const INVENTORY_ROOTS = [
  path.join(ROOT, "journal_access_lab", "inventories", "2000_2017_all"),
  path.join(ROOT, "journal_access_lab", "inventories", "2018_all"),
  path.join(ROOT, "journal_access_lab", "inventories", "2019_2026_all"),
];
const OUTPUT_DIR = path.join(ROOT, "journal_access_lab", "selection");

const outputBase = path.join(OUTPUT_DIR, "geography_theme_selection_2000_2026");
const jsonOut = `${outputBase}.json`;
const csvOut = `${outputBase}.csv`;
const mdOut = `${outputBase}.md`;
const naturalCsvOut = path.join(OUTPUT_DIR, "natural_geography_selection_2000_2026.csv");
const humanCsvOut = path.join(OUTPUT_DIR, "human_geography_selection_2000_2026.csv");
const urbanCsvOut = path.join(OUTPUT_DIR, "urban_studies_selection_2000_2026.csv");

const inventoryFiles = INVENTORY_ROOTS.flatMap((root) => walkInventoryFiles(root)).sort();
const selectedItems = [];
const inventorySummary = [];

for (const file of inventoryFiles) {
  const inventory = JSON.parse(stripBom(fs.readFileSync(file, "utf8")));
  inventorySummary.push({
    journal: String(inventory.journal || ""),
    year: Number(inventory.year || 0),
    article_count: Number(inventory.article_count || 0),
    suspicious_cap: Boolean(inventory.suspicious_cap || false),
    inventory_path: file,
  });

  for (const article of inventory.articles || []) {
    const classified = classifyArticle(article, file);
    if (classified) {
      selectedItems.push(classified);
    }
  }
}

selectedItems.sort(compareItems);

const domainSummary = Object.entries(DOMAIN_LABELS).map(([domain, label]) => {
  const rows = selectedItems.filter((item) => item.all_domains.includes(domain));
  return {
    domain,
    label,
    count: rows.length,
  };
});

const subthemeSummary = Object.entries(SUBTHEME_LABELS)
  .map(([subtheme, label]) => ({
    subtheme,
    label,
    count: selectedItems.filter((item) => item.all_subthemes.includes(subtheme)).length,
  }))
  .filter((row) => row.count > 0)
  .sort((a, b) => b.count - a.count || a.subtheme.localeCompare(b.subtheme));

const byJournal = [...groupBy(selectedItems, (item) => item.journal).entries()]
  .map(([journal, rows]) => ({
    journal,
    count: rows.length,
    primary_domain_mix: Object.keys(DOMAIN_LABELS).reduce((acc, domain) => {
      acc[domain] = rows.filter((row) => row.primary_domain === domain).length;
      return acc;
    }, {}),
  }))
  .sort((a, b) => b.count - a.count || a.journal.localeCompare(b.journal));

const byYear = [...groupBy(selectedItems, (item) => String(item.year)).entries()]
  .map(([year, rows]) => ({
    year: Number(year),
    count: rows.length,
    natural_geography: rows.filter((row) => row.all_domains.includes("natural_geography")).length,
    human_geography: rows.filter((row) => row.all_domains.includes("human_geography")).length,
    urban_studies: rows.filter((row) => row.all_domains.includes("urban_studies")).length,
  }))
  .sort((a, b) => a.year - b.year);

const payload = {
  generated_at: new Date().toISOString(),
  source_inventory_roots: INVENTORY_ROOTS,
  method: {
    description:
      "Full-scope geography screening across 2000-2026 inventories. The output is a title-metadata thematic corpus covering natural geography, human geography and urban studies, with multi-label classification by research domain and subtheme.",
    note:
      "This is still title-metadata screening, not abstract/full-text coding. Broadly scoped geography journals are included journal-wide after editorial filtering; general science and applied journals still require title evidence.",
    always_scope_journals: [...ALWAYS_SCOPE_JOURNALS].sort(),
    domains: DOMAIN_LABELS,
    subthemes: SUBTHEME_LABELS,
  },
  inventory_file_count: inventoryFiles.length,
  selected_count: selectedItems.length,
  inventory_summary: inventorySummary,
  domain_summary: domainSummary,
  subtheme_summary: subthemeSummary,
  journal_summary: byJournal,
  year_summary: byYear,
  items: selectedItems,
};

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(jsonOut, JSON.stringify(payload, null, 2), "utf8");

const csvHeaders = [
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
  "primary_domain",
  "all_domains",
  "primary_subtheme",
  "all_subthemes",
  "method_tags",
  "region_tags",
  "selection_score",
  "scope_basis",
  "inventory_path",
];

const csvRows = selectedItems.map((item) => ({
  ...item,
  all_domains: item.all_domains.join("; "),
  all_subthemes: item.all_subthemes.join("; "),
  method_tags: item.method_tags.join("; "),
  region_tags: item.region_tags.join("; "),
}));

writeCsv(csvOut, csvRows, csvHeaders);

writeCsv(
  naturalCsvOut,
  csvRows.filter((item) => item.all_domains.includes("natural_geography")),
  csvHeaders,
);
writeCsv(
  humanCsvOut,
  csvRows.filter((item) => item.all_domains.includes("human_geography")),
  csvHeaders,
);
writeCsv(
  urbanCsvOut,
  csvRows.filter((item) => item.all_domains.includes("urban_studies")),
  csvHeaders,
);

const markdownLines = [];
markdownLines.push("# Geography Theme Selection 2000-2026");
markdownLines.push("");
markdownLines.push(`- Generated at: ${payload.generated_at}`);
markdownLines.push(`- Inventory files: ${payload.inventory_file_count}`);
markdownLines.push(`- Selected articles: ${payload.selected_count}`);
markdownLines.push("");
markdownLines.push("## Domain summary");
markdownLines.push("");
for (const row of domainSummary) {
  markdownLines.push(`- ${row.label}: ${row.count}`);
}
markdownLines.push("");
markdownLines.push("## Top subthemes");
markdownLines.push("");
for (const row of subthemeSummary.slice(0, 15)) {
  markdownLines.push(`- ${row.label}: ${row.count}`);
}
markdownLines.push("");
markdownLines.push("## Top journals");
markdownLines.push("");
for (const row of byJournal.slice(0, 20)) {
  markdownLines.push(
    `- ${row.journal}: ${row.count} (natural=${row.primary_domain_mix.natural_geography}, human=${row.primary_domain_mix.human_geography}, urban=${row.primary_domain_mix.urban_studies})`,
  );
}
markdownLines.push("");
markdownLines.push("## Output files");
markdownLines.push("");
markdownLines.push(`- JSON: ${jsonOut}`);
markdownLines.push(`- CSV: ${csvOut}`);
markdownLines.push(`- Natural geography CSV: ${naturalCsvOut}`);
markdownLines.push(`- Human geography CSV: ${humanCsvOut}`);
markdownLines.push(`- Urban studies CSV: ${urbanCsvOut}`);
fs.writeFileSync(mdOut, `${markdownLines.join("\n")}\n`, "utf8");

console.log(
  JSON.stringify(
    {
      inventory_file_count: inventoryFiles.length,
      selected_count: selectedItems.length,
      json_out: jsonOut,
      csv_out: csvOut,
      natural_csv_out: naturalCsvOut,
      human_csv_out: humanCsvOut,
      urban_csv_out: urbanCsvOut,
      md_out: mdOut,
      domain_summary: domainSummary,
    },
    null,
    2,
  ),
);
