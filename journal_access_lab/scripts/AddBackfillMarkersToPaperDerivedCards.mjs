import fs from "node:fs";
import path from "node:path";

import { FRAMEWORK_ROOT as repoRoot, requirePaperLibrary } from './paths.mjs';
const cardsDir = path.join(repoRoot, "01_Data", "paper_derived_source_cards");
const paperLibrary = requirePaperLibrary();

const items = [
  {
    card: "PaperDerived_Urban_Climate_Scenario_Adaptation_Data_Chain.md",
    sourcePaper: "Diurnal interaction between urban expansion, climate change and adaptation in US cities",
    sourceYear: "2018",
    sourceJournal: "Nature Climate Change",
    sourceSlug: "diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_us_cities",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Urban_Climate_Scenario_Adaptation_Data_Chain.md",
    keyVariables: "urban expansion intensity; daytime warming; nighttime warming; adaptation option response; interaction effect",
    supportingScope: "urban climate; adaptation; scenario analysis",
  },
  {
    card: "PaperDerived_China_Carbon_Pricing_Cobenefit_Data_Chain.md",
    sourcePaper: "Air quality co-benefits of carbon pricing in China",
    sourceYear: "2018",
    sourceJournal: "Nature Climate Change",
    sourceSlug: "air_quality_co_benefits_of_carbon_pricing_in_china",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_China_Carbon_Pricing_Cobenefit_Data_Chain.md",
    keyVariables: "policy stringency; emissions reductions; health co-benefits; policy costs",
    supportingScope: "China; carbon pricing; air quality; co-benefits",
  },
  {
    card: "PaperDerived_Urban_Climate_Governance_Data_Materials.md",
    sourcePaper: "Accountability and data-driven urban climate governance",
    sourceYear: "2020",
    sourceJournal: "Nature Climate Change",
    sourceSlug: "accountability_and_data_driven_urban_climate_governance",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Urban_Climate_Governance_Data_Materials.md",
    keyVariables: "standardization; transparency; accountability audiences; reporting platforms",
    supportingScope: "urban governance; climate governance; reporting platforms",
  },
  {
    card: "PaperDerived_Urban_Thermal_RemoteSensing_LCZ_Data_Chain.md",
    sourcePaper: "Exploring the relationship between urban form, land surface temperature and vegetation indices in a subtropical megacity",
    sourceYear: "2019",
    sourceJournal: "Urban Climate",
    sourceSlug: "exploring_the_relationship_between_urban_form_land_surface_temperature_and_vegetation_indices_in_a_subtropical_megacity",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Urban_Thermal_RemoteSensing_LCZ_Data_Chain.md",
    keyVariables: "LST; NDVI; EVI; LCZ; urban form metrics",
    supportingScope: "urban thermal environment; remote sensing; LCZ",
  },
  {
    card: "PaperDerived_China_LandUse_SSP_RCP_GCAM_FLUS_Chain.md",
    sourcePaper: "Land use projections in China under global socioeconomic and emission scenarios utilizing a scenario-based land use change assessment framework",
    sourceYear: "2018",
    sourceJournal: "Global Environmental Change",
    sourceSlug: "land_use_projections_in_china_under_global_socioeconomic_and_emission_scenarios_utilizing_a_scenario_based_land_use_chan",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_China_LandUse_SSP_RCP_GCAM_FLUS_Chain.md",
    keyVariables: "crop; forest; bioenergy; carbon regime; socioeconomic drivers",
    supportingScope: "China; land use; SSP-RCP; scenario modelling",
  },
  {
    card: "PaperDerived_Urban_Climate_CaseStudy_EvidenceMap_Chain.md",
    sourcePaper: "Learning about urban climate solutions from case studies",
    sourceYear: "2019",
    sourceJournal: "Nature Climate Change",
    sourceSlug: "learning_about_urban_climate_solutions_from_case_studies",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Urban_Climate_CaseStudy_EvidenceMap_Chain.md",
    keyVariables: "solution type; city type; outcome evidence; evidence gaps",
    supportingScope: "urban climate solutions; case studies; evidence map",
  },
  {
    card: "PaperDerived_GI_Planning_Multisource_GIS_Chain.md",
    sourcePaper: "A green infrastructure spatial planning model for evaluating ecosystem service tradeoffs and synergies across three coastal megacities",
    sourceYear: "2019",
    sourceJournal: "Environmental Research Letters",
    sourceSlug: "a_green_infrastructure_spatial_planning_model_for_evaluating_ecosystem_service_tradeoffs_and_synergies_across_three_coas",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_GI_Planning_Multisource_GIS_Chain.md",
    keyVariables: "ecosystem service indicators; stakeholder weights; hotspot scores",
    supportingScope: "green infrastructure; GIS layers; ecosystem services; hotspot planning",
  },
  {
    card: "PaperDerived_China_Urban_AirQuality_Form_Data_Chain.md",
    sourcePaper: "Effects of urban form on air quality in China: An analysis based on the spatial autoregressive model",
    sourceYear: "2019",
    sourceJournal: "Cities",
    sourceSlug: "effects_of_urban_form_on_air_quality_in_china_an_analysis_based_on_the_spatial_autoregressive_model",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_China_Urban_AirQuality_Form_Data_Chain.md",
    keyVariables: "AQI; PM2.5; PM10; CO; SO2; NO2; O3; urban form metrics",
    supportingScope: "China; urban form; air quality; spatial econometrics",
  },
  {
    card: "PaperDerived_JingJinJi_MRIO_Carbon_Water_Network_Chain.md",
    sourcePaper: "Mapping carbon and water networks in the North China urban agglomeration",
    sourceYear: "2019",
    sourceJournal: "One Earth",
    sourceSlug: "mapping_carbon_and_water_networks_in_the_north_china_urban_agglomeration",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_JingJinJi_MRIO_Carbon_Water_Network_Chain.md",
    keyVariables: "embodied carbon flows; embodied water flows; upstream-downstream roles; economic-environmental imbalance",
    supportingScope: "North China; MRIO; carbon-water network; urban agglomeration",
  },
  {
    card: "PaperDerived_China_Rural_Energy_Transition_Emission_Impact_Chain.md",
    sourcePaper: "Impacts of air pollutants from rural Chinese households under the rapid residential energy transition",
    sourceYear: "2019",
    sourceJournal: "Nature Communications",
    sourceSlug: "impacts_of_air_pollutants_from_rural_chinese_households_under_the_rapid_residential_energy_transition",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_China_Rural_Energy_Transition_Emission_Impact_Chain.md",
    keyVariables: "fuel structure; pollutant emissions; population-weighted PM2.5 exposure; avoided deaths; climate forcing",
    supportingScope: "China; rural households; energy transition; emissions impact",
  },
  {
    card: "PaperDerived_China_Agriculture_LandUse_Environmental_Intensity_Chain.md",
    sourcePaper: "Progress towards sustainable intensification in China challenged by land-use change",
    sourceYear: "2018",
    sourceJournal: "Nature Sustainability",
    sourceSlug: "progress_towards_sustainable_intensification_in_china_challenged_by_land_use_change",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_China_Agriculture_LandUse_Environmental_Intensity_Chain.md",
    keyVariables: "crop production; cropland area; irrigation water; nitrogen surplus; phosphorus surplus; greenhouse gas emissions",
    supportingScope: "China; agriculture; land use; environmental intensity",
  },
  {
    card: "PaperDerived_Global_Urban_Transformation_Governance_Material_Chain.md",
    sourcePaper: "Sustainability and resilience for transformation in the urban century",
    sourceYear: "2019",
    sourceJournal: "Nature Sustainability",
    sourceSlug: "sustainability_and_resilience_for_transformation_in_the_urban_century",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Global_Urban_Transformation_Governance_Material_Chain.md",
    keyVariables: "urbanization scale; sustainability; resilience; transformation; policy alignment",
    supportingScope: "global urbanization; governance; sustainability; resilience",
  },
  {
    card: "PaperDerived_HongKong_LULC_LST_RemoteSensing_GWR_Chain.md",
    sourcePaper: "Effects of land use and land cover pattern on urban temperature variations: A case study in Hong Kong",
    sourceYear: "2020",
    sourceJournal: "Urban Climate",
    sourceSlug: "effects_of_land_use_and_land_cover_pattern_on_urban_temperature_variations_a_case_study_in_hong_kong",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_HongKong_LULC_LST_RemoteSensing_GWR_Chain.md",
    keyVariables: "LST; hotspot pattern; LULC classes; NDBI; NDVI; NDWI; NDBaI; elevation; wind speed",
    supportingScope: "Hong Kong; urban temperature; LULC; GWR",
  },
  {
    card: "PaperDerived_Microclimate_Monitoring_Urban_Morphology_Chain.md",
    sourcePaper: "Study on correlation between air temperature and urban morphology parameters in built environment in northern China",
    sourceYear: "2018",
    sourceJournal: "Building and Environment",
    sourceSlug: "study_on_correlation_between_air_temperature_and_urban_morphology_parameters_in_built_environment_in_northern_china",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Microclimate_Monitoring_Urban_Morphology_Chain.md",
    keyVariables: "Tmax; Tmin; Tavg; Tavg-day; Tavg-night; GnPR; SVF; PAVE; BDG",
    supportingScope: "microclimate monitoring; urban morphology; built environment",
  },
  {
    card: "PaperDerived_Wetland_Cooling_RemoteSensing_Chain.md",
    sourcePaper: "Quantifying the cooling-effects of urban and peri-urban wetlands using remote sensing data: Case study of cities of Northeast China",
    sourceYear: "2019",
    sourceJournal: "Landscape and Urban Planning",
    sourceSlug: "quantifying_the_cooling_effects_of_urban_and_peri_urban_wetlands_using_remote_sensing_data_case_study_of_cities_of_north",
    targetFile: "01_Data/paper_derived_source_cards/PaperDerived_Wetland_Cooling_RemoteSensing_Chain.md",
    keyVariables: "NCCI; NCEI; wetland area; shape complexity; hydrologic connectivity; surrounding building density; surrounding building height",
    supportingScope: "wetland cooling; remote sensing; blue-green infrastructure",
  },
];

function inferAssetDepth(item) {
  const dir = path.join(paperLibrary, item.sourceYear, item.sourceJournal, item.sourceSlug);
  if (!fs.existsSync(dir)) return "HTML only";
  const files = fs.readdirSync(dir);
  const hasHtml = files.includes("page_snapshot.html");
  const hasPdf = files.some((name) => name.toLowerCase().endsWith(".pdf"));
  if (hasHtml && hasPdf) return "HTML+PDF";
  if (hasHtml) return "HTML only";
  return "image-assisted";
}

function buildMarker(item) {
  const journalShort = item.sourceJournal
    .replace(/[^A-Za-z0-9]+/g, "")
    .toUpperCase()
    .slice(0, 12);
  const slugShort = item.card
    .replace(/^PaperDerived_/, "")
    .replace(/_Data_Chain\.md$|_Materials\.md$|_Chain\.md$/g, "")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .toUpperCase()
    .slice(0, 28);
  return [
    "[Backfill]",
    `- backfill_id: BF-${item.sourceYear}-${journalShort}-${slugShort}-01DATA`,
    `- source_paper: ${item.sourcePaper}`,
    `- source_year: ${item.sourceYear}`,
    `- source_journal: ${item.sourceJournal}`,
    `- source_asset_depth: ${inferAssetDepth(item)}`,
    "- source_deconstruction_level: gold_refined",
    "- target_module: 01_Data",
    `- target_file: ${item.targetFile}`,
    "- backfill_type: data_source_card",
    "- status: formal_backfilled",
    "- confidence: high",
    "- updated_on: 2026-05-19",
    `- supporting_scope: ${item.supportingScope}`,
    `- key_variables: ${item.keyVariables}`,
    "- evidence_note: derived from gold refined packet and gold data provenance pass",
    "- followup_action: may later split into narrower variable cards or method cards if repeated across more papers",
    "[/Backfill]",
    "",
  ].join("\n");
}

let updated = 0;

for (const item of items) {
  const filePath = path.join(cardsDir, item.card);
  if (!fs.existsSync(filePath)) continue;
  const original = fs.readFileSync(filePath, "utf8");
  if (original.includes("[Backfill]")) continue;
  const next = `${buildMarker(item)}${original}`;
  fs.writeFileSync(filePath, next, "utf8");
  updated += 1;
}

console.log(JSON.stringify({ updated }, null, 2));
