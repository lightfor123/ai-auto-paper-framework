import fs from "node:fs";
import path from "node:path";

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

const PHASE_DEFS = [
  {
    id: "phase_1_foundation",
    label: "Phase 1 Foundation",
    start_year: 2000,
    end_year: 2007,
  },
  {
    id: "phase_2_observation_risk_turn",
    label: "Phase 2 Observation and Risk Turn",
    start_year: 2008,
    end_year: 2014,
  },
  {
    id: "phase_3_urban_sustainability_expansion",
    label: "Phase 3 Urban Sustainability Expansion",
    start_year: 2015,
    end_year: 2019,
  },
  {
    id: "phase_4_resilience_decarbonization_convergence",
    label: "Phase 4 Resilience Decarbonization Convergence",
    start_year: 2020,
    end_year: 2026,
  },
];

const RESEARCH_CLUSTER_DEFS = [
  {
    id: "climate_extremes_heat_stress",
    label: "Climate Extremes and Heat Stress",
    parent_subtheme: "climate_meteorology",
    tags: ["heatwave", "extreme heat", "heat stress", "temperature", "warming", "climate"],
    regex: /\b(heatwave|extreme heat|heat stress|hot extremes|temperature rise|warming|climate extreme)\b/i,
  },
  {
    id: "precipitation_drought_hydroclimate",
    label: "Precipitation, Drought and Hydroclimate",
    parent_subtheme: "climate_meteorology",
    tags: ["rainfall", "precipitation", "drought", "hydroclimate", "monsoon"],
    regex: /\b(rainfall|precipitation|drought|hydroclimate|monsoon|aridity|dry spell)\b/i,
  },
  {
    id: "storm_atmosphere_weather_systems",
    label: "Storms, Atmosphere and Weather Systems",
    parent_subtheme: "climate_meteorology",
    tags: ["storm", "cyclone", "weather", "atmosphere"],
    regex: /\b(storm|cyclone|typhoon|hurricane|weather system|atmospheric circulation|humidity)\b/i,
  },
  {
    id: "river_basin_runoff_streamflow",
    label: "River Basin, Runoff and Streamflow",
    parent_subtheme: "hydrology_water",
    tags: ["river basin", "watershed", "runoff", "streamflow"],
    regex: /\b(river basin|watershed|runoff|streamflow|drainage basin|catchment)\b/i,
  },
  {
    id: "groundwater_water_quality_supply",
    label: "Groundwater, Water Quality and Supply",
    parent_subtheme: "hydrology_water",
    tags: ["groundwater", "water quality", "water supply"],
    regex: /\b(groundwater|water quality|water supply|surface water|drinking water|aquifer)\b/i,
  },
  {
    id: "wetland_delta_estuary_systems",
    label: "Wetland, Delta and Estuary Systems",
    parent_subtheme: "hydrology_water",
    tags: ["wetland", "delta", "estuary"],
    regex: /\b(wetland|delta|estuary|marsh|floodplain)\b/i,
  },
  {
    id: "forest_vegetation_dynamics",
    label: "Forest and Vegetation Dynamics",
    parent_subtheme: "ecology_biodiversity",
    tags: ["forest", "vegetation", "tree cover", "greening"],
    regex: /\b(forest|vegetation|tree cover|greening|canopy|leaf area|phenology)\b/i,
  },
  {
    id: "biodiversity_habitat_species",
    label: "Biodiversity, Habitat and Species",
    parent_subtheme: "ecology_biodiversity",
    tags: ["biodiversity", "habitat", "species"],
    regex: /\b(biodivers|habitat|species|ecosystem|biome|fauna|flora)\b/i,
  },
  {
    id: "carbon_sink_ecosystem_function",
    label: "Carbon Sink and Ecosystem Function",
    parent_subtheme: "ecology_biodiversity",
    tags: ["carbon sink", "ecosystem function"],
    regex: /\b(carbon sink|ecosystem function|productivity|ecosystem service)\b/i,
  },
  {
    id: "satellite_mapping_observation",
    label: "Satellite Mapping and Observation",
    parent_subtheme: "land_surface_remote_sensing",
    tags: ["satellite", "remote sensing", "imagery", "mapping"],
    regex: /\b(remote sensing|satellite|imagery|mapping|earth observation)\b/i,
  },
  {
    id: "land_cover_land_surface_temperature",
    label: "Land Cover and Surface Temperature",
    parent_subtheme: "land_surface_remote_sensing",
    tags: ["land cover", "land surface", "surface temperature", "lst"],
    regex: /\b(land cover|land surface|surface temperature|land surface temperature|lst)\b/i,
  },
  {
    id: "nighttime_lights_spatial_monitoring",
    label: "Nighttime Lights and Spatial Monitoring",
    parent_subtheme: "land_surface_remote_sensing",
    tags: ["nighttime light", "lidar", "spatiotemporal"],
    regex: /\b(nighttime light|night light|lidar|spatiotemporal|spatial monitoring)\b/i,
  },
  {
    id: "disaster_exposure_and_losses",
    label: "Disaster Exposure and Losses",
    parent_subtheme: "hazards_environmental_change",
    tags: ["disaster", "exposure", "losses"],
    regex: /\b(disaster|hazard|exposure|losses|damage)\b/i,
  },
  {
    id: "wildfire_erosion_landslide",
    label: "Wildfire, Erosion and Landslide",
    parent_subtheme: "hazards_environmental_change",
    tags: ["wildfire", "erosion", "landslide"],
    regex: /\b(wildfire|fire regime|erosion|landslide|desertification)\b/i,
  },
  {
    id: "environmental_change_global_change",
    label: "Environmental Change and Global Change",
    parent_subtheme: "hazards_environmental_change",
    tags: ["environmental change", "global change"],
    regex: /\b(environmental change|global change|change detection|anthropocene)\b/i,
  },
  {
    id: "glacier_permafrost_cryosphere",
    label: "Glacier, Permafrost and Cryosphere",
    parent_subtheme: "cryosphere_coast_ocean",
    tags: ["glacier", "permafrost", "cryosphere"],
    regex: /\b(glacier|permafrost|cryosphere|ice sheet|snow cover)\b/i,
  },
  {
    id: "sea_level_coastal_change",
    label: "Sea Level and Coastal Change",
    parent_subtheme: "cryosphere_coast_ocean",
    tags: ["sea level", "coastal", "shoreline"],
    regex: /\b(sea level|coastal|coastline|shoreline|shore|coastal erosion)\b/i,
  },
  {
    id: "marine_ocean_systems",
    label: "Marine and Ocean Systems",
    parent_subtheme: "cryosphere_coast_ocean",
    tags: ["marine", "ocean"],
    regex: /\b(marine|ocean|pelagic|sea surface)\b/i,
  },
  {
    id: "population_change_demography",
    label: "Population Change and Demography",
    parent_subtheme: "population_migration",
    tags: ["population", "demography", "aging"],
    regex: /\b(population|demograph|aging|ageing|household)\b/i,
  },
  {
    id: "migration_mobility_flows",
    label: "Migration and Mobility Flows",
    parent_subtheme: "population_migration",
    tags: ["migration", "mobility", "flows"],
    regex: /\b(migration|migrant|mobility|commuting flow|migration flow)\b/i,
  },
  {
    id: "segregation_gentrification_settlement",
    label: "Segregation, Gentrification and Settlement",
    parent_subtheme: "population_migration",
    tags: ["segregation", "gentrification", "settlement"],
    regex: /\b(segregation|gentrification|settler|settlement pattern|residential sorting)\b/i,
  },
  {
    id: "governance_institutions_regulation",
    label: "Governance, Institutions and Regulation",
    parent_subtheme: "governance_policy_institutions",
    tags: ["governance", "institution", "regulation"],
    regex: /\b(governance|institution|regulation|govern|institutional)\b/i,
  },
  {
    id: "policy_planning_intervention",
    label: "Policy, Planning and Intervention",
    parent_subtheme: "governance_policy_institutions",
    tags: ["policy", "planning", "intervention"],
    regex: /\b(policy|planning|intervention|strateg(y|ies)|implementation)\b/i,
  },
  {
    id: "participation_management_adaptation",
    label: "Participation, Management and Adaptation",
    parent_subtheme: "governance_policy_institutions",
    tags: ["participation", "management", "adaptation"],
    regex: /\b(participation|management|adaptive governance|adaptation governance|co-management)\b/i,
  },
  {
    id: "land_use_change_expansion",
    label: "Land Use Change and Expansion",
    parent_subtheme: "land_use_territory_development",
    tags: ["land use", "urbanization", "expansion"],
    regex: /\b(land use|land-use|urbanization|urbanisation|expansion|sprawl)\b/i,
  },
  {
    id: "spatial_planning_territoriality",
    label: "Spatial Planning and Territoriality",
    parent_subtheme: "land_use_territory_development",
    tags: ["spatial planning", "territory", "territorial"],
    regex: /\b(spatial planning|territor|territorial|regional planning|zoning)\b/i,
  },
  {
    id: "farmland_periurban_development",
    label: "Farmland and Peri-urban Development",
    parent_subtheme: "land_use_territory_development",
    tags: ["farmland", "peri-urban", "agricultural land"],
    regex: /\b(farmland|agricultural land|peri-urban|cropland conversion)\b/i,
  },
  {
    id: "equity_justice_inclusion",
    label: "Equity, Justice and Inclusion",
    parent_subtheme: "justice_vulnerability_wellbeing",
    tags: ["equity", "justice", "inclusion"],
    regex: /\b(equity|justice|inclusion|environmental justice|distributional justice)\b/i,
  },
  {
    id: "vulnerability_risk_capacity",
    label: "Vulnerability, Risk and Capacity",
    parent_subtheme: "justice_vulnerability_wellbeing",
    tags: ["vulnerability", "capacity"],
    regex: /\b(vulnerab|adaptive capacity|coping capacity|sensitivity)\b/i,
  },
  {
    id: "wellbeing_poverty_livelihood",
    label: "Wellbeing, Poverty and Livelihood",
    parent_subtheme: "justice_vulnerability_wellbeing",
    tags: ["wellbeing", "poverty", "livelihood"],
    regex: /\b(wellbeing|well-being|poverty|livelihood|deprivation)\b/i,
  },
  {
    id: "industrial_transition_decarbonization",
    label: "Industrial Transition and Decarbonization",
    parent_subtheme: "economy_industry_transition",
    tags: ["industry", "transition", "decarbonization"],
    regex: /\b(industry|industrial|transition|decarboni|net zero|carbon emission|low-carbon)\b/i,
  },
  {
    id: "innovation_employment_economy",
    label: "Innovation, Employment and Economy",
    parent_subtheme: "economy_industry_transition",
    tags: ["innovation", "employment", "economy"],
    regex: /\b(innovation|employment|labor|economic|productivity|firm)\b/i,
  },
  {
    id: "tourism_resource_transition",
    label: "Tourism and Resource Transition",
    parent_subtheme: "economy_industry_transition",
    tags: ["tourism", "resource transition"],
    regex: /\b(tourism|resource transition|resource-based)\b/i,
  },
  {
    id: "rural_livelihood_agriculture",
    label: "Rural Livelihood and Agriculture",
    parent_subtheme: "rural_regional_development",
    tags: ["rural", "agriculture", "livelihood"],
    regex: /\b(rural|agricultur|agrarian|farm household|livelihood)\b/i,
  },
  {
    id: "regional_inequality_small_towns",
    label: "Regional Inequality and Small Towns",
    parent_subtheme: "rural_regional_development",
    tags: ["regional", "small town", "county"],
    regex: /\b(regional|small town|county|regional disparity|peripheral)\b/i,
  },
  {
    id: "food_systems_village_change",
    label: "Food Systems and Village Change",
    parent_subtheme: "rural_regional_development",
    tags: ["food system", "village"],
    regex: /\b(food system|food security|village|village revitalization)\b/i,
  },
  {
    id: "urban_heat_exposure_comfort",
    label: "Urban Heat, Exposure and Comfort",
    parent_subtheme: "urban_climate_heat",
    tags: ["urban heat", "heat exposure", "thermal comfort"],
    regex: /\b(urban heat|heat island|heat exposure|thermal comfort|urban overheating)\b/i,
  },
  {
    id: "street_canyon_cooling_design",
    label: "Street Canyon and Cooling Design",
    parent_subtheme: "urban_climate_heat",
    tags: ["street canyon", "cooling", "shade"],
    regex: /\b(street canyon|cooling|shade|cool roof|ventilation corridor)\b/i,
  },
  {
    id: "urban_climate_process_monitoring",
    label: "Urban Climate Process and Monitoring",
    parent_subtheme: "urban_climate_heat",
    tags: ["urban climate", "monitoring"],
    regex: /\b(urban climate|microclimate|urban boundary layer|climate monitoring)\b/i,
  },
  {
    id: "urban_form_density_sprawl",
    label: "Urban Form, Density and Sprawl",
    parent_subtheme: "urban_form_built_environment",
    tags: ["urban form", "density", "sprawl"],
    regex: /\b(urban form|density|densification|sprawl|compact city|urban morphology)\b/i,
  },
  {
    id: "built_environment_neighbourhood_effects",
    label: "Built Environment and Neighbourhood Effects",
    parent_subtheme: "urban_form_built_environment",
    tags: ["built environment", "neighborhood"],
    regex: /\b(built environment|neighbou?rhood|land use mix|streetscape|walkable environment)\b/i,
  },
  {
    id: "building_stock_morphology",
    label: "Building Stock and Morphology",
    parent_subtheme: "urban_form_built_environment",
    tags: ["building stock", "morphology"],
    regex: /\b(building stock|morphology|block form|plot pattern|building typology)\b/i,
  },
  {
    id: "urban_governance_regeneration",
    label: "Urban Governance and Regeneration",
    parent_subtheme: "urban_planning_governance",
    tags: ["urban governance", "regeneration"],
    regex: /\b(urban governance|urban regeneration|redevelopment|municipal|city-region)\b/i,
  },
  {
    id: "smart_city_digital_planning",
    label: "Smart City and Digital Planning",
    parent_subtheme: "urban_planning_governance",
    tags: ["smart city", "digital planning"],
    regex: /\b(smart city|digital twin|urban digital|digital planning)\b/i,
  },
  {
    id: "planning_policy_city_strategies",
    label: "Planning Policy and City Strategies",
    parent_subtheme: "urban_planning_governance",
    tags: ["city planning", "urban policy"],
    regex: /\b(urban planning|city planning|urban policy|master plan|city strateg(y|ies))\b/i,
  },
  {
    id: "public_transport_transit_systems",
    label: "Public Transport and Transit Systems",
    parent_subtheme: "urban_transport_mobility",
    tags: ["transit", "metro", "rail"],
    regex: /\b(transit|public transport|metro|rail|bus rapid transit|subway)\b/i,
  },
  {
    id: "walkability_active_mobility",
    label: "Walkability and Active Mobility",
    parent_subtheme: "urban_transport_mobility",
    tags: ["walkability", "bike", "bicycle"],
    regex: /\b(walkability|walkable|bike|bicycle|cycling|active mobility)\b/i,
  },
  {
    id: "traffic_commuting_accessibility",
    label: "Traffic, Commuting and Accessibility",
    parent_subtheme: "urban_transport_mobility",
    tags: ["traffic", "commuting", "accessibility"],
    regex: /\b(traffic|commut|accessibility|travel time|congestion)\b/i,
  },
  {
    id: "urban_sustainability_frameworks",
    label: "Urban Sustainability Frameworks",
    parent_subtheme: "urban_sustainability_transition",
    tags: ["urban sustainability", "sustainable city"],
    regex: /\b(urban sustainability|sustainable city|sustainable cities|urban transition)\b/i,
  },
  {
    id: "green_infrastructure_nbs",
    label: "Green Infrastructure and Nature-based Solutions",
    parent_subtheme: "urban_sustainability_transition",
    tags: ["green infrastructure", "nature-based solution"],
    regex: /\b(green infrastructure|nature-based solution|nature based solution|urban greening|blue-green)\b/i,
  },
  {
    id: "circular_city_urban_metabolism",
    label: "Circular City and Urban Metabolism",
    parent_subtheme: "urban_sustainability_transition",
    tags: ["circular city", "urban metabolism"],
    regex: /\b(circular city|urban metabolism|resource efficiency|material flow)\b/i,
  },
  {
    id: "building_energy_retrofit_operations",
    label: "Building Energy, Retrofit and Operations",
    parent_subtheme: "urban_energy_emissions",
    tags: ["building energy", "retrofit", "operation"],
    regex: /\b(building energy|building retrofit|building operation|energy demand)\b/i,
  },
  {
    id: "city_carbon_emissions_accounting",
    label: "City Carbon and Emissions Accounting",
    parent_subtheme: "urban_energy_emissions",
    tags: ["city carbon", "emission accounting"],
    regex: /\b(city carbon|urban emission|city emission|carbon accounting|emissions inventory)\b/i,
  },
  {
    id: "urban_energy_transition_systems",
    label: "Urban Energy Transition Systems",
    parent_subtheme: "urban_energy_emissions",
    tags: ["urban energy", "energy transition"],
    regex: /\b(urban energy|district energy|energy transition|low-carbon city energy)\b/i,
  },
  {
    id: "urban_resilience_adaptation",
    label: "Urban Resilience and Adaptation",
    parent_subtheme: "urban_resilience_risk",
    tags: ["urban resilience", "adaptation"],
    regex: /\b(urban resilience|resilient city|urban adaptation|adaptation planning)\b/i,
  },
  {
    id: "urban_flood_hazard_vulnerability",
    label: "Urban Flood, Hazard and Vulnerability",
    parent_subtheme: "urban_resilience_risk",
    tags: ["urban flood", "urban hazard", "urban vulnerability"],
    regex: /\b(urban flood|urban hazard|urban vulnerability|stormwater risk)\b/i,
  },
  {
    id: "urban_mapping_growth_expansion",
    label: "Urban Mapping, Growth and Expansion",
    parent_subtheme: "urban_remote_sensing_monitoring",
    tags: ["urban mapping", "urban growth", "urban expansion"],
    regex: /\b(urban mapping|urban growth|urban expansion|built-up area)\b/i,
  },
  {
    id: "impervious_surface_landsat_monitoring",
    label: "Impervious Surface and Landsat Monitoring",
    parent_subtheme: "urban_remote_sensing_monitoring",
    tags: ["impervious surface", "landsat"],
    regex: /\b(impervious surface|landsat|urban land cover|built-up extraction)\b/i,
  },
  {
    id: "housing_affordability_residential_change",
    label: "Housing Affordability and Residential Change",
    parent_subtheme: "housing_community_settlement",
    tags: ["housing", "residential"],
    regex: /\b(housing|residential|affordability|tenure|rental)\b/i,
  },
  {
    id: "community_public_space_place",
    label: "Community, Public Space and Place",
    parent_subtheme: "housing_community_settlement",
    tags: ["community", "public space", "place-making"],
    regex: /\b(community|public space|place-making|place making|sense of place)\b/i,
  },
  {
    id: "informal_settlement_urban_living",
    label: "Informal Settlement and Urban Living",
    parent_subtheme: "housing_community_settlement",
    tags: ["informal settlement", "urban living"],
    regex: /\b(informal settlement|slum|urban living|dwelling environment)\b/i,
  },
];

const CLUSTERS_BY_SUBTHEME = new Map();
for (const cluster of RESEARCH_CLUSTER_DEFS) {
  const list = CLUSTERS_BY_SUBTHEME.get(cluster.parent_subtheme) || [];
  list.push(cluster);
  CLUSTERS_BY_SUBTHEME.set(cluster.parent_subtheme, list);
}

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
}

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

function topJournals(rows, limit = 8) {
  const map = new Map();
  for (const row of rows) {
    map.set(row.journal, (map.get(row.journal) || 0) + 1);
  }
  return [...map.entries()]
    .map(([journal, count]) => ({ journal, count }))
    .sort((a, b) => b.count - a.count || a.journal.localeCompare(b.journal))
    .slice(0, limit);
}

function samplePapers(rows, limit = 6) {
  return rows
    .slice()
    .sort(
      (a, b) =>
        (b.selection_score || 0) - (a.selection_score || 0) ||
        Number(b.year || 0) - Number(a.year || 0) ||
        String(a.title || "").localeCompare(String(b.title || "")),
    )
    .slice(0, limit)
    .map((row) => ({
      title: row.title,
      journal: row.journal,
      year: row.year,
      doi: row.doi || "",
      article_url: row.article_url || "",
      selection_score: row.selection_score,
    }));
}

function authorKey(name) {
  return String(name || "").trim().replace(/\s+/g, " ");
}

function titleKey(title) {
  return String(title || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function unique(values) {
  return [...new Set(values)];
}

function inferClusters(item) {
  const title = String(item.title || "");
  const matched = [];
  for (const subtheme of item.all_subthemes || []) {
    const defs = CLUSTERS_BY_SUBTHEME.get(subtheme) || [];
    for (const cluster of defs) {
      if (cluster.regex.test(title)) {
        matched.push(cluster.id);
      }
    }
  }
  if (matched.length > 0) {
    return unique(matched);
  }

  const fallback = [];
  for (const subtheme of item.all_subthemes || []) {
    const defs = CLUSTERS_BY_SUBTHEME.get(subtheme) || [];
    if (defs[0]) {
      fallback.push(defs[0].id);
    }
  }
  return unique(fallback);
}

function phaseForYear(year) {
  return (
    PHASE_DEFS.find((phase) => Number(year) >= phase.start_year && Number(year) <= phase.end_year)?.id || ""
  );
}

function phaseLabel(phaseId) {
  return PHASE_DEFS.find((phase) => phase.id === phaseId)?.label || phaseId;
}

function yearSeries(rows) {
  const years = [];
  for (let year = 2000; year <= 2026; year += 1) {
    years.push({
      year,
      count: rows.filter((row) => Number(row.year) === year).length,
    });
  }
  return years;
}

function phaseCounts(rows) {
  return PHASE_DEFS.map((phase) => ({
    phase: phase.id,
    label: phase.label,
    count: rows.filter(
      (row) => Number(row.year) >= phase.start_year && Number(row.year) <= phase.end_year,
    ).length,
  }));
}

import { PROJECT_ROOT as ROOT } from './paths.mjs';
const selectionJson = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "geography_theme_selection_2000_2026.json",
);
const taxonomyJson = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "geography_taxonomy_2000_2026",
  "taxonomy_overview.json",
);
const outputPath = path.join(
  ROOT,
  "AI-Auto-Paper-Framework",
  "00_Governance",
  "framework_visual_ui",
  "geography_lineage_data.js",
);
const taxonomyDir = path.join(
  ROOT,
  "journal_access_lab",
  "selection",
  "geography_taxonomy_2000_2026",
);

const selection = JSON.parse(stripBom(fs.readFileSync(selectionJson, "utf8")));
const taxonomy = JSON.parse(stripBom(fs.readFileSync(taxonomyJson, "utf8")));
const items = selection.items || [];

const corridorBySubtheme = new Map();
for (const corridor of CORRIDOR_DEFS) {
  for (const subtheme of corridor.subthemes) {
    corridorBySubtheme.set(subtheme, corridor.id);
  }
}

function primaryCorridor(item) {
  for (const subtheme of item.all_subthemes || []) {
    if (corridorBySubtheme.has(subtheme)) {
      return corridorBySubtheme.get(subtheme);
    }
  }
  return "uncategorized";
}

const normalized = items.map((item) => {
  const researchClusters = inferClusters(item);
  return {
    ...item,
    primary_corridor: primaryCorridor(item),
    phase_id: phaseForYear(item.year),
    research_clusters: researchClusters,
    primary_cluster: researchClusters[0] || "",
  };
});

const relativeBase = "../../../journal_access_lab/selection/geography_taxonomy_2000_2026";

const domainNodes = Object.entries(DOMAIN_LABELS).map(([id, label]) => {
  const rows = normalized.filter((item) => (item.all_domains || []).includes(id));
  const summary = taxonomy.domain_summary.find((item) => item.domain === id) || {};
  const corridorLinks = CORRIDOR_DEFS.filter((corridor) =>
    rows.some((row) => corridor.subthemes.some((subtheme) => (row.all_subthemes || []).includes(subtheme))),
  ).map((corridor) => corridor.id);
  return {
    id,
    label,
    count: summary.count || rows.length,
    primary_count: summary.primary_count || 0,
    corridors: corridorLinks,
    href: `${relativeBase}/domains/${slugify(label)}.csv`,
    top_journals: topJournals(rows),
    sample_papers: samplePapers(rows),
  };
});

const corridorNodes = CORRIDOR_DEFS.map((corridor) => {
  const rows = normalized.filter((item) => item.primary_corridor === corridor.id);
  const summary = taxonomy.corridor_summary.find((item) => item.corridor === corridor.id) || {};
  const domains = Object.keys(DOMAIN_LABELS).filter((domain) =>
    rows.some((row) => (row.all_domains || []).includes(domain)),
  );
  return {
    id: corridor.id,
    label: corridor.label,
    count: summary.count || rows.length,
    domains,
    subthemes: corridor.subthemes,
    href: `${relativeBase}/corridors/${slugify(corridor.label)}.csv`,
    top_journals: topJournals(rows),
    sample_papers: samplePapers(rows),
  };
});

const subthemeNodes = Object.entries(SUBTHEME_LABELS).map(([id, label]) => {
  const rows = normalized.filter((item) => (item.all_subthemes || []).includes(id));
  const summary = taxonomy.subtheme_summary.find((item) => item.subtheme === id) || {};
  const domains = Object.keys(DOMAIN_LABELS).filter((domain) =>
    rows.some((row) => (row.all_domains || []).includes(domain)),
  );
  return {
    id,
    label,
    count: summary.count || rows.length,
    primary_count: summary.primary_count || 0,
    first_year: summary.first_year || "",
    last_year: summary.last_year || "",
    corridor: corridorBySubtheme.get(id) || "",
    domains,
    href: `${relativeBase}/subthemes/${slugify(label)}.csv`,
    top_journals: topJournals(rows),
    sample_papers: samplePapers(rows),
  };
});

const phaseNodes = (taxonomy.phase_summary || []).map((phase) => ({
  id: phase.phase,
  label: phase.label,
  count: phase.count,
  start_year: phase.start_year,
  end_year: phase.end_year,
  natural_geography: phase.natural_geography,
  human_geography: phase.human_geography,
  urban_studies: phase.urban_studies,
  top_subthemes: phase.top_subthemes || [],
  href: `${relativeBase}/phase_summary.csv`,
}));

const clusterNodes = RESEARCH_CLUSTER_DEFS.map((cluster) => {
  const rows = normalized.filter((item) => (item.research_clusters || []).includes(cluster.id));
  const domains = unique(
    rows.flatMap((item) => item.all_domains || []),
  );
  const years = yearSeries(rows);
  const phases = phaseCounts(rows);
  const peakYear = years.slice().sort((a, b) => b.count - a.count || a.year - b.year)[0];
  const dominantPhase = phases.slice().sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))[0];
  return {
    id: cluster.id,
    label: cluster.label,
    parent_subtheme: cluster.parent_subtheme,
    parent_label: SUBTHEME_LABELS[cluster.parent_subtheme],
    count: rows.length,
    primary_count: rows.filter((row) => row.primary_cluster === cluster.id).length,
    domains,
    tags: cluster.tags,
    first_year: rows.length ? Math.min(...rows.map((row) => Number(row.year))) : "",
    last_year: rows.length ? Math.max(...rows.map((row) => Number(row.year))) : "",
    peak_year: peakYear?.year || "",
    peak_year_count: peakYear?.count || 0,
    dominant_phase: dominantPhase?.phase || "",
    dominant_phase_label: dominantPhase?.label || "",
    phase_counts: phases,
    year_series: years,
    href: `${relativeBase}/research_clusters/${slugify(cluster.label)}.csv`,
    top_journals: topJournals(rows),
    sample_papers: samplePapers(rows),
  };
}).filter((node) => node.count > 0);

const researchClusterDir = path.join(taxonomyDir, "research_clusters");
fs.mkdirSync(researchClusterDir, { recursive: true });
for (const cluster of clusterNodes) {
  const rows = normalized.filter((item) => (item.research_clusters || []).includes(cluster.id));
  writeCsv(
    path.join(researchClusterDir, `${slugify(cluster.label)}.csv`),
    rows.map((item) => ({
      title: item.title,
      doi: item.doi,
      article_url: item.article_url,
      journal: item.journal,
      year: item.year,
      primary_domain: item.primary_domain,
      all_domains: (item.all_domains || []).join("; "),
      primary_subtheme: item.primary_subtheme,
      all_subthemes: (item.all_subthemes || []).join("; "),
      primary_cluster: item.primary_cluster,
      research_clusters: (item.research_clusters || []).join("; "),
      author_names: (item.author_names || []).join("; "),
      selection_score: item.selection_score,
    })),
    [
      "title",
      "doi",
      "article_url",
      "journal",
      "year",
      "primary_domain",
      "all_domains",
      "primary_subtheme",
      "all_subthemes",
      "primary_cluster",
      "research_clusters",
      "author_names",
      "selection_score",
    ],
  );
}

const clusterSummaryRows = clusterNodes
  .slice()
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
  .map((cluster) => ({
    cluster: cluster.id,
    label: cluster.label,
    parent_subtheme: cluster.parent_subtheme,
    parent_label: cluster.parent_label,
    count: cluster.count,
    primary_count: cluster.primary_count,
    first_year: cluster.first_year,
    last_year: cluster.last_year,
    peak_year: cluster.peak_year,
    peak_year_count: cluster.peak_year_count,
    dominant_phase: cluster.dominant_phase,
    dominant_phase_label: cluster.dominant_phase_label,
    domains: cluster.domains.join("; "),
    tags: cluster.tags.join("; "),
  }));
writeCsv(
  path.join(taxonomyDir, "research_cluster_summary.csv"),
  clusterSummaryRows,
  [
    "cluster",
    "label",
    "parent_subtheme",
    "parent_label",
    "count",
    "primary_count",
    "first_year",
    "last_year",
    "peak_year",
    "peak_year_count",
    "dominant_phase",
    "dominant_phase_label",
    "domains",
    "tags",
  ],
);

const clusterCooccurrenceMap = new Map();
for (const item of normalized) {
  const clusters = unique(item.research_clusters || []);
  for (let i = 0; i < clusters.length; i += 1) {
    for (let j = i + 1; j < clusters.length; j += 1) {
      const a = clusters[i];
      const b = clusters[j];
      const key = [a, b].sort().join("::");
      clusterCooccurrenceMap.set(key, (clusterCooccurrenceMap.get(key) || 0) + 1);
    }
  }
}

const clusterCooccurrenceRows = [...clusterCooccurrenceMap.entries()]
  .map(([key, count]) => {
    const [left, right] = key.split("::");
    return {
      left_cluster: left,
      left_label: clusterNodes.find((node) => node.id === left)?.label || left,
      right_cluster: right,
      right_label: clusterNodes.find((node) => node.id === right)?.label || right,
      count,
    };
  })
  .filter((row) => row.count >= 25)
  .sort((a, b) => b.count - a.count || a.left_cluster.localeCompare(b.left_cluster))
  .slice(0, 140);

writeCsv(
  path.join(taxonomyDir, "research_cluster_cooccurrence_top140.csv"),
  clusterCooccurrenceRows,
  ["left_cluster", "left_label", "right_cluster", "right_label", "count"],
);

const metadataAvailability = {
  items: normalized.length,
  author_records: 0,
  authorless_records: 0,
  total_author_mentions: 0,
  unique_authors: 0,
  max_authors_per_record: 0,
  affiliation_available: false,
  affiliation_note:
    "Current inventory persists author_names only. Crossref affiliation or institution fields were not written into inventory JSON.",
};

const authorTotals = new Map();
const authorPapers = new Map();
const authorClusterMap = new Map();
const authorJournalMap = new Map();
const authorDomainMap = new Map();
const authorPhaseMap = new Map();
const authorYearMap = new Map();

for (const item of normalized) {
  const titleToken = titleKey(item.title);
  const authors = Array.isArray(item.author_names)
    ? item.author_names.map(authorKey).filter(Boolean)
    : [];
  if (authors.length > 0) {
    metadataAvailability.author_records += 1;
  } else {
    metadataAvailability.authorless_records += 1;
  }
  metadataAvailability.total_author_mentions += authors.length;
  metadataAvailability.max_authors_per_record = Math.max(
    metadataAvailability.max_authors_per_record,
    authors.length,
  );

  const uniqAuthors = [...new Set(authors)];
  for (const author of uniqAuthors) {
    authorTotals.set(author, (authorTotals.get(author) || 0) + 1);

    if (!authorPapers.has(author)) {
      authorPapers.set(author, []);
    }
    if (authorPapers.get(author).length < 24) {
      authorPapers.get(author).push({
        title: item.title,
        journal: item.journal,
        year: item.year,
        doi: item.doi,
        article_url: item.article_url,
        selection_score: item.selection_score,
        key: `${titleToken}__${item.year}__${item.journal}`,
      });
    }

    if (!authorClusterMap.has(author)) {
      authorClusterMap.set(author, new Map());
    }
    if (!authorJournalMap.has(author)) {
      authorJournalMap.set(author, new Map());
    }
    if (!authorDomainMap.has(author)) {
      authorDomainMap.set(author, new Map());
    }
    if (!authorPhaseMap.has(author)) {
      authorPhaseMap.set(author, new Map());
    }
    if (!authorYearMap.has(author)) {
      authorYearMap.set(author, new Map());
    }

    for (const cluster of item.research_clusters || []) {
      const map = authorClusterMap.get(author);
      map.set(cluster, (map.get(cluster) || 0) + 1);
    }
    const journalMap = authorJournalMap.get(author);
    journalMap.set(item.journal, (journalMap.get(item.journal) || 0) + 1);
    for (const domain of item.all_domains || []) {
      const domainMap = authorDomainMap.get(author);
      domainMap.set(domain, (domainMap.get(domain) || 0) + 1);
    }
    if (item.phase_id) {
      const phaseMap = authorPhaseMap.get(author);
      phaseMap.set(item.phase_id, (phaseMap.get(item.phase_id) || 0) + 1);
    }
    const yearMap = authorYearMap.get(author);
    yearMap.set(item.year, (yearMap.get(item.year) || 0) + 1);
  }
}

metadataAvailability.unique_authors = authorTotals.size;

const topAuthorNames = [...authorTotals.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 140)
  .map(([author]) => author);

function topEntries(map, labelMap, limit = 5) {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
    .slice(0, limit)
    .map(([key, count]) => ({
      id: key,
      label: labelMap ? labelMap[key] || key : key,
      count,
    }));
}

const clusterLabelMap = Object.fromEntries(clusterNodes.map((item) => [item.id, item.label]));

const authorNodes = topAuthorNames.map((author) => {
  const clusters = topEntries(authorClusterMap.get(author) || new Map(), clusterLabelMap, 8);
  const journals = topEntries(authorJournalMap.get(author) || new Map(), null, 6);
  const domains = topEntries(authorDomainMap.get(author) || new Map(), DOMAIN_LABELS, 3);
  const phases = topEntries(
    authorPhaseMap.get(author) || new Map(),
    Object.fromEntries(PHASE_DEFS.map((phase) => [phase.id, phase.label])),
    4,
  );
  const years = [...(authorYearMap.get(author) || new Map()).entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([year, count]) => ({ year, count }));
  const papers = (authorPapers.get(author) || [])
    .sort(
      (a, b) =>
        (b.selection_score || 0) - (a.selection_score || 0) ||
        Number(b.year || 0) - Number(a.year || 0) ||
        String(a.title).localeCompare(String(b.title)),
    )
    .filter((paper, index, arr) => arr.findIndex((x) => x.key === paper.key) === index)
    .slice(0, 6)
    .map(({ key, ...paper }) => paper);
  return {
    id: `author:${slugify(author)}`,
    author,
    count: authorTotals.get(author) || 0,
    top_clusters: clusters,
    top_journals: journals,
    top_domains: domains,
    top_phases: phases,
    year_series: years,
    sample_papers: papers,
  };
});

const authorClusterEdges = [];
const authorJournalEdges = [];
for (const author of topAuthorNames) {
  const clusterMap = authorClusterMap.get(author) || new Map();
  const journalMap = authorJournalMap.get(author) || new Map();
  for (const [cluster, count] of clusterMap.entries()) {
    if (count >= 4) {
      authorClusterEdges.push({
        source: `author:${slugify(author)}`,
        target: cluster,
        author,
        target_label: clusterLabelMap[cluster] || cluster,
        count,
      });
    }
  }
  for (const [journal, count] of journalMap.entries()) {
    if (count >= 4) {
      authorJournalEdges.push({
        source: `author:${slugify(author)}`,
        target: journal,
        author,
        target_label: journal,
        count,
      });
    }
  }
}

authorClusterEdges.sort((a, b) => b.count - a.count || a.author.localeCompare(b.author));
authorJournalEdges.sort((a, b) => b.count - a.count || a.author.localeCompare(b.author));

const journalNodes = [...new Set(authorJournalEdges.map((edge) => edge.target))]
  .map((journal) => ({
    id: `journal:${slugify(journal)}`,
    journal,
    count: authorJournalEdges
      .filter((edge) => edge.target === journal)
      .reduce((sum, edge) => sum + edge.count, 0),
  }))
  .sort((a, b) => b.count - a.count || a.journal.localeCompare(b.journal))
  .slice(0, 24);
const journalKeep = new Set(journalNodes.map((item) => item.journal));

const filteredAuthorJournalEdges = authorJournalEdges
  .filter((edge) => journalKeep.has(edge.target))
  .map((edge) => ({
    ...edge,
    target: `journal:${slugify(edge.target)}`,
  }))
  .slice(0, 360);

const filteredAuthorClusterEdges = authorClusterEdges.slice(0, 520);

const authorSummaryRows = authorNodes.map((node) => ({
  author: node.author,
  record_count: node.count,
  top_domains: node.top_domains.map((row) => row.label).join("; "),
  top_clusters: node.top_clusters.map((row) => `${row.label} (${row.count})`).join("; "),
  top_phases: node.top_phases.map((row) => `${row.label} (${row.count})`).join("; "),
  top_journals: node.top_journals.map((row) => `${row.label} (${row.count})`).join("; "),
}));

const authorClusterCsvRows = filteredAuthorClusterEdges.map((edge) => ({
  author: edge.author,
  research_cluster: edge.target,
  cluster_label: edge.target_label,
  count: edge.count,
}));

const authorJournalCsvRows = filteredAuthorJournalEdges.map((edge) => ({
  author: edge.author,
  journal: edge.target_label,
  count: edge.count,
}));

writeCsv(
  path.join(taxonomyDir, "author_summary_top140.csv"),
  authorSummaryRows,
  ["author", "record_count", "top_domains", "top_clusters", "top_phases", "top_journals"],
);
writeCsv(
  path.join(taxonomyDir, "author_cluster_edges_top520.csv"),
  authorClusterCsvRows,
  ["author", "research_cluster", "cluster_label", "count"],
);
writeCsv(
  path.join(taxonomyDir, "author_journal_edges_top360.csv"),
  authorJournalCsvRows,
  ["author", "journal", "count"],
);

const clusterNetworkNodes = clusterNodes
  .slice()
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
const clusterNetworkEdges = clusterCooccurrenceRows.slice(0, 100).map((edge) => ({
  source: edge.left_cluster,
  target: edge.right_cluster,
  source_label: edge.left_label,
  target_label: edge.right_label,
  count: edge.count,
}));

const data = {
  generated_at: new Date().toISOString(),
  source: {
    selection_json: "../../../journal_access_lab/selection/geography_theme_selection_2000_2026.json",
    taxonomy_json: `${relativeBase}/taxonomy_overview.json`,
    lineage_md: "../../07_Scouting/geography_lineage_map_2000_2026.md",
    full_csv: "../../../journal_access_lab/selection/geography_theme_selection_2000_2026.csv",
    author_summary_csv: `${relativeBase}/author_summary_top140.csv`,
    author_cluster_csv: `${relativeBase}/author_cluster_edges_top520.csv`,
    author_journal_csv: `${relativeBase}/author_journal_edges_top360.csv`,
    cluster_summary_csv: `${relativeBase}/research_cluster_summary.csv`,
    cluster_network_csv: `${relativeBase}/research_cluster_cooccurrence_top140.csv`,
  },
  overview: {
    selected_count: selection.selected_count || normalized.length,
    inventory_file_count: selection.inventory_file_count || 0,
    domain_summary: taxonomy.domain_summary || [],
    bridge_subthemes: (taxonomy.bridge_subthemes || []).slice(0, 15),
    cooccurrence_top: (taxonomy.subtheme_cooccurrence_top120 || []).slice(0, 25),
    year_domain_summary: taxonomy.year_domain_summary || [],
    metadata_availability: metadataAvailability,
    research_cluster_count: clusterNodes.length,
    phase_defs: PHASE_DEFS,
    domain_defs: Object.entries(DOMAIN_LABELS).map(([id, label]) => ({ id, label })),
    search_hints: clusterNodes
      .slice()
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
      .slice(0, 20)
      .map((item) => item.label),
  },
  domains: domainNodes,
  corridors: corridorNodes,
  subthemes: subthemeNodes,
  phases: phaseNodes,
  research_clusters: clusterNodes,
  network_views: {
    cluster_network: {
      nodes: clusterNetworkNodes,
      edges: clusterNetworkEdges,
    },
    author_network: {
      authors: authorNodes,
      journals: journalNodes,
      author_cluster_edges: filteredAuthorClusterEdges,
      author_journal_edges: filteredAuthorJournalEdges,
    },
  },
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(
  outputPath,
  `window.GEOGRAPHY_LINEAGE_DATA = ${JSON.stringify(data, null, 2)};\n`,
  "utf8",
);

console.log(
  JSON.stringify(
    {
      output_path: outputPath,
      domains: domainNodes.length,
      corridors: corridorNodes.length,
      subthemes: subthemeNodes.length,
      research_clusters: clusterNodes.length,
      phases: phaseNodes.length,
      top_authors: authorNodes.length,
      author_cluster_edges: filteredAuthorClusterEdges.length,
      author_journal_edges: filteredAuthorJournalEdges.length,
    },
    null,
    2,
  ),
);
