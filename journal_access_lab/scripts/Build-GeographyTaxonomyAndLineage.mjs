import fs from "node:fs";
import path from "node:path";

function csvEscape(value) {
  const text = String(value ?? "");
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function writeCsv(filePath, rows, headers) {
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${lines.join("\r\n")}\r\n`, "utf8");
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

const CORRIDOR_DEFS = [
  {
    id: "earth_observation_climate",
    label: "Earth Observation, Climate and Water",
    subthemes: [
      "climate_meteorology",
      "hydrology_water",
      "land_surface_remote_sensing",
      "cryosphere_coast_ocean",
    ],
  },
  {
    id: "ecology_land_change",
    label: "Ecology, Land and Environmental Change",
    subthemes: [
      "ecology_biodiversity",
      "hazards_environmental_change",
      "land_use_territory_development",
    ],
  },
  {
    id: "territory_population_governance",
    label: "Territory, Population and Governance",
    subthemes: [
      "population_migration",
      "governance_policy_institutions",
      "rural_regional_development",
      "economy_industry_transition",
    ],
  },
  {
    id: "urban_built_form_mobility",
    label: "Urban Built Form, Housing and Mobility",
    subthemes: [
      "urban_form_built_environment",
      "urban_planning_governance",
      "urban_transport_mobility",
      "housing_community_settlement",
    ],
  },
  {
    id: "urban_climate_energy_transition",
    label: "Urban Climate, Energy and Sustainability Transition",
    subthemes: [
      "urban_climate_heat",
      "urban_sustainability_transition",
      "urban_energy_emissions",
      "urban_remote_sensing_monitoring",
    ],
  },
  {
    id: "risk_resilience_justice",
    label: "Risk, Resilience and Justice",
    subthemes: [
      "urban_resilience_risk",
      "justice_vulnerability_wellbeing",
    ],
  },
];

const PHASES = [
  {
    id: "phase_1_foundation",
    label: "Phase 1 Foundation",
    start: 2000,
    end: 2007,
  },
  {
    id: "phase_2_observation_risk_turn",
    label: "Phase 2 Observation and Risk Turn",
    start: 2008,
    end: 2014,
  },
  {
    id: "phase_3_urban_sustainability_expansion",
    label: "Phase 3 Urban Sustainability Expansion",
    start: 2015,
    end: 2019,
  },
  {
    id: "phase_4_resilience_decarbonization_convergence",
    label: "Phase 4 Resilience Decarbonization Convergence",
    start: 2020,
    end: 2026,
  },
];

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const INPUT_JSON = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "geography_theme_selection_2000_2026.json",
);
const OUTPUT_DIR = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "geography_taxonomy_2000_2026",
);
const FRAMEWORK_REPORT = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "07_Scouting",
  "geography_lineage_map_2000_2026.md",
);

const payload = JSON.parse(fs.readFileSync(INPUT_JSON, "utf8"));
const items = payload.items || [];

const corridorBySubtheme = new Map();
for (const corridor of CORRIDOR_DEFS) {
  for (const subtheme of corridor.subthemes) {
    corridorBySubtheme.set(subtheme, corridor.id);
  }
}

function phaseForYear(year) {
  return PHASES.find((phase) => year >= phase.start && year <= phase.end)?.id || "unknown";
}

function primaryCorridor(item) {
  for (const subtheme of item.all_subthemes || []) {
    if (corridorBySubtheme.has(subtheme)) {
      return corridorBySubtheme.get(subtheme);
    }
  }
  return "uncategorized";
}

const normalizedItems = items.map((item) => ({
  ...item,
  primary_corridor: primaryCorridor(item),
  phase_id: phaseForYear(Number(item.year)),
}));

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
  "primary_corridor",
  "method_tags",
  "region_tags",
  "selection_score",
  "scope_basis",
  "inventory_path",
];

const csvRows = normalizedItems.map((item) => ({
  ...item,
  all_domains: (item.all_domains || []).join("; "),
  all_subthemes: (item.all_subthemes || []).join("; "),
  method_tags: (item.method_tags || []).join("; "),
  region_tags: (item.region_tags || []).join("; "),
}));

const subthemeDir = path.join(OUTPUT_DIR, "subthemes");
const corridorDir = path.join(OUTPUT_DIR, "corridors");
const domainDir = path.join(OUTPUT_DIR, "domains");
fs.mkdirSync(subthemeDir, { recursive: true });
fs.mkdirSync(corridorDir, { recursive: true });
fs.mkdirSync(domainDir, { recursive: true });

for (const [subtheme, label] of Object.entries(SUBTHEME_LABELS)) {
  const rows = csvRows.filter((item) => item.all_subthemes.split("; ").includes(subtheme));
  writeCsv(
    path.join(subthemeDir, `${slugify(label)}.csv`),
    rows,
    csvHeaders,
  );
}

for (const [domain, label] of Object.entries(DOMAIN_LABELS)) {
  const rows = csvRows.filter((item) => item.all_domains.split("; ").includes(domain));
  writeCsv(
    path.join(domainDir, `${slugify(label)}.csv`),
    rows,
    csvHeaders,
  );
}

for (const corridor of CORRIDOR_DEFS) {
  const rows = csvRows.filter((item) => item.primary_corridor === corridor.id);
  writeCsv(
    path.join(corridorDir, `${slugify(corridor.label)}.csv`),
    rows,
    csvHeaders,
  );
}

const domainSummary = Object.entries(DOMAIN_LABELS).map(([domain, label]) => ({
  domain,
  label,
  count: normalizedItems.filter((item) => (item.all_domains || []).includes(domain)).length,
  primary_count: normalizedItems.filter((item) => item.primary_domain === domain).length,
}));

const subthemeSummary = Object.entries(SUBTHEME_LABELS)
  .map(([subtheme, label]) => {
    const rows = normalizedItems.filter((item) => (item.all_subthemes || []).includes(subtheme));
    return {
      subtheme,
      label,
      count: rows.length,
      primary_count: rows.filter((item) => item.primary_subtheme === subtheme).length,
      first_year: rows.length ? Math.min(...rows.map((row) => Number(row.year))) : "",
      last_year: rows.length ? Math.max(...rows.map((row) => Number(row.year))) : "",
    };
  })
  .filter((row) => row.count > 0)
  .sort((a, b) => b.count - a.count || a.subtheme.localeCompare(b.subtheme));

const corridorSummary = CORRIDOR_DEFS.map((corridor) => {
  const rows = normalizedItems.filter((item) => item.primary_corridor === corridor.id);
  return {
    corridor: corridor.id,
    label: corridor.label,
    count: rows.length,
    subthemes: corridor.subthemes.join("; "),
  };
}).sort((a, b) => b.count - a.count || a.corridor.localeCompare(b.corridor));

const yearDomainSummary = [];
for (let year = 2000; year <= 2026; year += 1) {
  const rows = normalizedItems.filter((item) => Number(item.year) === year);
  yearDomainSummary.push({
    year,
    total: rows.length,
    natural_geography: rows.filter((item) => (item.all_domains || []).includes("natural_geography")).length,
    human_geography: rows.filter((item) => (item.all_domains || []).includes("human_geography")).length,
    urban_studies: rows.filter((item) => (item.all_domains || []).includes("urban_studies")).length,
  });
}

const yearSubthemeSummary = [];
for (let year = 2000; year <= 2026; year += 1) {
  const rows = normalizedItems.filter((item) => Number(item.year) === year);
  for (const [subtheme, label] of Object.entries(SUBTHEME_LABELS)) {
    const count = rows.filter((item) => (item.all_subthemes || []).includes(subtheme)).length;
    if (count > 0) {
      yearSubthemeSummary.push({
        year,
        subtheme,
        label,
        count,
      });
    }
  }
}

const phaseSummary = PHASES.map((phase) => {
  const rows = normalizedItems.filter(
    (item) => Number(item.year) >= phase.start && Number(item.year) <= phase.end,
  );
  const topSubthemes = subthemeSummary
    .map((summary) => ({
      subtheme: summary.subtheme,
      label: summary.label,
      count: rows.filter((item) => (item.all_subthemes || []).includes(summary.subtheme)).length,
    }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || a.subtheme.localeCompare(b.subtheme))
    .slice(0, 8);
  return {
    phase: phase.id,
    label: phase.label,
    start_year: phase.start,
    end_year: phase.end,
    count: rows.length,
    natural_geography: rows.filter((item) => (item.all_domains || []).includes("natural_geography")).length,
    human_geography: rows.filter((item) => (item.all_domains || []).includes("human_geography")).length,
    urban_studies: rows.filter((item) => (item.all_domains || []).includes("urban_studies")).length,
    top_subthemes: topSubthemes,
  };
});

const cooccurrenceMap = new Map();
for (const item of normalizedItems) {
  const subthemes = [...(item.all_subthemes || [])].sort();
  for (let i = 0; i < subthemes.length; i += 1) {
    for (let j = i + 1; j < subthemes.length; j += 1) {
      const key = `${subthemes[i]}__${subthemes[j]}`;
      cooccurrenceMap.set(key, (cooccurrenceMap.get(key) || 0) + 1);
    }
  }
}

const subthemeCooccurrence = [...cooccurrenceMap.entries()]
  .map(([key, count]) => {
    const [left, right] = key.split("__");
    return {
      left_subtheme: left,
      left_label: SUBTHEME_LABELS[left],
      right_subtheme: right,
      right_label: SUBTHEME_LABELS[right],
      count,
    };
  })
  .sort((a, b) => b.count - a.count || a.left_subtheme.localeCompare(b.left_subtheme))
  .slice(0, 120);

const bridgeSubthemes = subthemeSummary
  .map((summary) => {
    const rows = normalizedItems.filter((item) => (item.all_subthemes || []).includes(summary.subtheme));
    return {
      subtheme: summary.subtheme,
      label: summary.label,
      count: rows.length,
      domain_span: Object.keys(DOMAIN_LABELS).filter((domain) =>
        rows.some((item) => (item.all_domains || []).includes(domain)),
      ).length,
      domains: Object.keys(DOMAIN_LABELS)
        .filter((domain) => rows.some((item) => (item.all_domains || []).includes(domain)))
        .join("; "),
    };
  })
  .sort((a, b) => b.domain_span - a.domain_span || b.count - a.count)
  .slice(0, 15);

writeCsv(
  path.join(OUTPUT_DIR, "domain_summary.csv"),
  domainSummary,
  ["domain", "label", "count", "primary_count"],
);
writeCsv(
  path.join(OUTPUT_DIR, "subtheme_summary.csv"),
  subthemeSummary,
  ["subtheme", "label", "count", "primary_count", "first_year", "last_year"],
);
writeCsv(
  path.join(OUTPUT_DIR, "corridor_summary.csv"),
  corridorSummary,
  ["corridor", "label", "count", "subthemes"],
);
writeCsv(
  path.join(OUTPUT_DIR, "year_domain_summary.csv"),
  yearDomainSummary,
  ["year", "total", "natural_geography", "human_geography", "urban_studies"],
);
writeCsv(
  path.join(OUTPUT_DIR, "year_subtheme_summary.csv"),
  yearSubthemeSummary,
  ["year", "subtheme", "label", "count"],
);
writeCsv(
  path.join(OUTPUT_DIR, "phase_summary.csv"),
  phaseSummary.map((row) => ({
    phase: row.phase,
    label: row.label,
    start_year: row.start_year,
    end_year: row.end_year,
    count: row.count,
    natural_geography: row.natural_geography,
    human_geography: row.human_geography,
    urban_studies: row.urban_studies,
    top_subthemes: row.top_subthemes.map((item) => `${item.label}:${item.count}`).join("; "),
  })),
  [
    "phase",
    "label",
    "start_year",
    "end_year",
    "count",
    "natural_geography",
    "human_geography",
    "urban_studies",
    "top_subthemes",
  ],
);
writeCsv(
  path.join(OUTPUT_DIR, "subtheme_cooccurrence_top120.csv"),
  subthemeCooccurrence,
  ["left_subtheme", "left_label", "right_subtheme", "right_label", "count"],
);
writeCsv(
  path.join(OUTPUT_DIR, "bridge_subthemes.csv"),
  bridgeSubthemes,
  ["subtheme", "label", "count", "domain_span", "domains"],
);

const taxonomyOverview = {
  generated_at: new Date().toISOString(),
  source_json: INPUT_JSON,
  selected_count: normalizedItems.length,
  domain_summary: domainSummary,
  subtheme_summary: subthemeSummary,
  corridor_summary: corridorSummary,
  year_domain_summary: yearDomainSummary,
  phase_summary: phaseSummary,
  subtheme_cooccurrence_top120: subthemeCooccurrence,
  bridge_subthemes: bridgeSubthemes,
};
fs.writeFileSync(
  path.join(OUTPUT_DIR, "taxonomy_overview.json"),
  JSON.stringify(taxonomyOverview, null, 2),
  "utf8",
);

const topSubthemeByPhase = Object.fromEntries(
  phaseSummary.map((phase) => [
    phase.phase,
    phase.top_subthemes.map((item) => item.label),
  ]),
);

const lineageLines = [];
lineageLines.push("# Geography Research Lineage Map 2000-2026");
lineageLines.push("");
lineageLines.push(`- Selected records: ${normalizedItems.length}`);
lineageLines.push("- Scope: title-metadata thematic corpus derived from the 2000-2026 full inventory");
lineageLines.push("");
lineageLines.push("## Phase structure");
lineageLines.push("");
for (const phase of phaseSummary) {
  lineageLines.push(
    `- ${phase.label} (${phase.start_year}-${phase.end_year}): ${phase.count} records | natural=${phase.natural_geography}, human=${phase.human_geography}, urban=${phase.urban_studies}`,
  );
  lineageLines.push(
    `  - leading subthemes: ${phase.top_subthemes.map((item) => `${item.label} (${item.count})`).join("; ")}`,
  );
}
lineageLines.push("");
lineageLines.push("## Bridge subthemes");
lineageLines.push("");
for (const item of bridgeSubthemes.slice(0, 10)) {
  lineageLines.push(
    `- ${item.label}: ${item.count} records | domains=${item.domains} | span=${item.domain_span}`,
  );
}
lineageLines.push("");
lineageLines.push("## Mermaid lineage map");
lineageLines.push("");
lineageLines.push("```mermaid");
lineageLines.push("flowchart LR");
lineageLines.push('  NG["Natural Geography"] --> P1["Phase 1 Foundation\\n2000-2007"]');
lineageLines.push('  HG["Human Geography"] --> P1');
lineageLines.push('  US["Urban Studies"] --> P1');
lineageLines.push('  P1 --> P2["Phase 2 Observation and Risk Turn\\n2008-2014"]');
lineageLines.push('  P2 --> P3["Phase 3 Urban Sustainability Expansion\\n2015-2019"]');
lineageLines.push('  P3 --> P4["Phase 4 Resilience Decarbonization Convergence\\n2020-2026"]');
lineageLines.push(
    `  P1 --> S11["${topSubthemeByPhase.phase_1_foundation.slice(0, 3).join("\\n")}"]`,
  );
lineageLines.push(
    `  P2 --> S22["${topSubthemeByPhase.phase_2_observation_risk_turn.slice(0, 4).join("\\n")}"]`,
  );
lineageLines.push(
    `  P3 --> S33["${topSubthemeByPhase.phase_3_urban_sustainability_expansion.slice(0, 4).join("\\n")}"]`,
  );
lineageLines.push(
    `  P4 --> S44["${topSubthemeByPhase.phase_4_resilience_decarbonization_convergence.slice(0, 4).join("\\n")}"]`,
  );
lineageLines.push('  B1["Governance and Policy"] --- HG');
lineageLines.push('  B1 --- US');
lineageLines.push('  B1 --- NG');
lineageLines.push('  B2["Land Surface and Remote Sensing"] --- NG');
lineageLines.push('  B2 --- US');
lineageLines.push('  B3["Hazards and Environmental Change"] --- NG');
lineageLines.push('  B3 --- HG');
lineageLines.push('  B3 --- US');
lineageLines.push('  B4["Urban Sustainability and Transition"] --- US');
lineageLines.push('  B4 --- HG');
lineageLines.push('  B5["Justice, Vulnerability and Wellbeing"] --- HG');
lineageLines.push('  B5 --- US');
lineageLines.push("```");
lineageLines.push("");
lineageLines.push("## Output package");
lineageLines.push("");
lineageLines.push(`- taxonomy overview: ${path.join(OUTPUT_DIR, "taxonomy_overview.json")}`);
lineageLines.push(`- subtheme summaries: ${path.join(OUTPUT_DIR, "subtheme_summary.csv")}`);
lineageLines.push(`- corridor summaries: ${path.join(OUTPUT_DIR, "corridor_summary.csv")}`);
lineageLines.push(`- phase summaries: ${path.join(OUTPUT_DIR, "phase_summary.csv")}`);
lineageLines.push(`- bridge subthemes: ${path.join(OUTPUT_DIR, "bridge_subthemes.csv")}`);
lineageLines.push(`- per-subtheme CSV folder: ${subthemeDir}`);

fs.writeFileSync(path.join(OUTPUT_DIR, "geography_lineage_map_2000_2026.md"), `${lineageLines.join("\n")}\n`, "utf8");
fs.mkdirSync(path.dirname(FRAMEWORK_REPORT), { recursive: true });
fs.writeFileSync(FRAMEWORK_REPORT, `${lineageLines.join("\n")}\n`, "utf8");

console.log(
  JSON.stringify(
    {
      output_dir: OUTPUT_DIR,
      framework_report: FRAMEWORK_REPORT,
      selected_count: normalizedItems.length,
      domain_summary: domainSummary,
      corridor_summary: corridorSummary,
      phase_summary: phaseSummary.map((row) => ({
        phase: row.phase,
        label: row.label,
        count: row.count,
      })),
    },
    null,
    2,
  ),
);
