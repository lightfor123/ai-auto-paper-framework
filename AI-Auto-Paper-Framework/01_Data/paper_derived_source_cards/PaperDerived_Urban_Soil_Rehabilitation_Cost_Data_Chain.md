[Backfill]
- backfill_id: BF-2026-NCITIES-SOIL-01DATA
- source_paper: Digging into the costs of urban soil rehabilitation
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00452-w
- source_url: https://www.nature.com/articles/s44284-026-00452-w
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Urban_Soil_Rehabilitation_Cost_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: urban soil rehabilitation; cost evidence; France; ecological restoration economics
- key_variables: rehabilitation step; rehabilitation technique; initial soil condition; final pathway; cost estimate; cost driver; expert/document source
- evidence_note: latest-three Nature Cities workflow test; full article HTML and script-validated PDF acquired through direct Edge
- followup_action: inspect Zenodo package and supplementary files before upgrading to gold_refined
[/Backfill]

# Paper-Derived Data Card: Urban Soil Rehabilitation Cost Chain

## Source

- Paper: Digging into the costs of urban soil rehabilitation
- Journal: Nature Cities
- Year: 2026
- DOI: 10.1038/s44284-026-00452-w
- Data availability signal: survey-generated and analysed datasets are available through Zenodo at `10.5281/zenodo.20303439`.

## Data Chain

This card records a reusable data pattern for turning urban ecological rehabilitation into a component-level cost database. The paper treats soil rehabilitation as an operating chain rather than as one aggregate project cost.

Core data objects:

- rehabilitation steps, from planning and land control through diagnostics, demolition, desealing, remediation, soil improvement and revegetation;
- techniques nested within each step;
- cost observations and summary statistics collected from experts and documents;
- cost drivers identified for each step and technique;
- recomposed pathway-level costs for typical rehabilitation scenarios.

## Reuse Value

Use this card when a project needs to:

- estimate costs for urban ecological restoration or brownfield/soil rehabilitation;
- decompose a complex intervention into modular cost components;
- compare alternative intervention pathways under incomplete cost evidence;
- translate ecological necessity into budget, planning and policy feasibility language.

## Variables To Preserve

- spatial setting and site type;
- initial soil state, including compacted, sealed, built-up or polluted soil;
- target final state or rehabilitation pathway;
- step identifier and technique identifier;
- unit cost and unit definition;
- source type, such as expert observation, expert statistic or document statistic;
- cost driver label and direction of expected cost impact.

## Method Link

Related method card:

- `03_Methods/general_research/component_cost_chain_and_pathway_recomposition.md`

## Cautions

- Do not reuse the cost ranges outside the original institutional and market context without recalibration.
- Distinguish observed costs from summary statistics before modelling.
- Keep pathway recomposition transparent: record which component costs are summed and which assumptions are used.

