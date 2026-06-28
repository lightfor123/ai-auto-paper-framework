[Backfill]
- backfill_id: BF-2026-NCITIES-CLEANAIR-01DATA
- source_paper: Strong demand for clean air policies in Majority World cities
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00451-x
- source_url: https://www.nature.com/articles/s44284-026-00451-x
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_MajorityWorld_CleanAirPolicy_Survey_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: clean air policy demand; Accra; Delhi; Jakarta; Johannesburg; Majority World cities
- key_variables: issue salience; concern; policy support; growth-air tradeoff; perceived behavioral control; trust; PM2.5 exposure
- evidence_note: latest-three Nature Cities workflow test; preregistration, data and code availability identified
- followup_action: inspect OSF preregistration and Zenodo replication archive `10.5281/zenodo.19063120` before upgrading to gold_refined
[/Backfill]

# Paper-Derived Data Card: Majority World Clean-Air Policy Survey Chain

## Source

- Paper: Strong demand for clean air policies in Majority World cities
- Journal: Nature Cities
- Year: 2026
- DOI: 10.1038/s44284-026-00451-x
- Data/code availability signal: project preregistered at OSF; replication data and code archived at Zenodo `10.5281/zenodo.19063120`.

## Data Chain

This card records a reusable multi-city survey pattern for measuring public demand for air-pollution mitigation in high-exposure urban contexts.

Core data objects:

- respondents from Accra, Delhi, Jakarta and Johannesburg;
- city-level background characteristics, including population, exposure and governance context;
- issue salience rankings;
- concern about air pollution and perceived recent air quality;
- support for multiple mitigation policies;
- growth-versus-clean-air tradeoff preference;
- individual predictors, including trust, perceived behavioral control and socio-demographic attributes.

## Reuse Value

Use this card when a project needs to:

- measure environmental policy demand rather than only environmental exposure;
- compare policy support across cities with different economic and governance contexts;
- test whether residents treat clean air as a development tradeoff;
- connect environmental perception, trust and policy preferences.

## Variables To Preserve

- city identifier and respondent ID;
- sampling source and survey mode;
- issue salience choices;
- concern and perceived air-quality measures;
- support scale for each policy proposal;
- binary or categorical clean-air versus growth tradeoff;
- trust variables, perceived behavioral control and exposure proxies.

## Method Link

Related method card:

- `03_Methods/general_research/multi_city_public_demand_survey_design.md`

## Cautions

- Keep policy items separate; pooled support can hide item-level tradeoffs.
- Preserve city-specific sampling and weighting decisions before cross-city comparison.
- Avoid inferring policy adoption from demand alone; demand is one political feasibility input.

