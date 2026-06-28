# Nature Cities Latest 3 Candidate Backfill Index

This index records candidate backfill opportunities from the 2026-06-15 Nature Cities latest-three workflow test.
Nothing in this file is formal backfill yet.

## Shared Status

- Source batch: `nature_cities_latest3_test_2026-06-15`
- Evidence depth: direct Edge full-access HTML + validated `.true.pdf`
- Deconstruction level: structured first-pass draft
- Backfill status: `candidate`
- Confidence: `medium`
- Required next step: human review before writing into formal module files

## 1. Digging into the costs of urban soil rehabilitation

[Backfill]
- backfill_id: BF-2026-NCITIES-SOIL-01DATA-CANDIDATE
- source_paper: Digging into the costs of urban soil rehabilitation
- source_year: 2026
- source_journal: Nature Cities
- source_asset_depth: HTML+PDF
- source_deconstruction_level: structured_test_draft
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Urban_Soil_Rehabilitation_Cost_Data_Chain.md
- backfill_type: data_source_card
- status: candidate
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: urban soil rehabilitation, ecological restoration economics, France
- key_variables: rehabilitation cost, soil type, rehabilitation technique, pathway step, cost driver
- evidence_note: full HTML and true PDF acquired; Data availability points to Zenodo dataset
- followup_action: verify dataset structure and variable fields before formal data card creation
[/Backfill]

Candidate module routing:

- `01_Data`: urban soil rehabilitation cost database and Zenodo dataset.
- `03_Methods`: cost database construction, rehabilitation pathway typology and cost distribution analysis.
- `04_Visualization`: technique cost distribution, cost drivers and pathway-cost progression.
- `05_Writing`: compact cost-evidence abstract style for urban ecological rehabilitation.
- `06_Standards`: latest Nature Cities Article structure and Data availability format.

## 2. Geographic proximity dampens ideological policy disagreement in urban politics

[Backfill]
- backfill_id: BF-2026-NCITIES-PROXIMITY-02STORY-CANDIDATE
- source_paper: Geographic proximity dampens ideological policy disagreement in urban politics
- source_year: 2026
- source_journal: Nature Cities
- source_asset_depth: HTML+PDF
- source_deconstruction_level: structured_test_draft
- target_module: 02_Story
- target_file: 02_Story/question_design/spatial_scale_policy_disagreement_framing.md
- backfill_type: story_pattern
- status: candidate
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: urban politics, spatial proximity, ideological disagreement, municipal policy
- key_variables: policy issue, ideological disagreement, geographic proximity, neighborhood scale
- evidence_note: full HTML and true PDF acquired; Methods include data sources, measures and estimation strategy
- followup_action: extract exact policy issue dataset and estimation design before method-card promotion
[/Backfill]

Candidate module routing:

- `02_Story`: spatial-scale challenge to broad political assumptions; "local politics" framing pattern.
- `03_Methods`: geographic proximity and ideological disagreement measurement.
- `04_Visualization`: disagreement-by-scale figure sequence, if figures support it.
- `05_Writing`: strong title pattern and abstract compression.
- `06_Standards`: Nature Cities social-science article structure.

## 3. Strong demand for clean air policies in Majority World cities

[Backfill]
- backfill_id: BF-2026-NCITIES-CLEANAIR-01DATA-CANDIDATE
- source_paper: Strong demand for clean air policies in Majority World cities
- source_year: 2026
- source_journal: Nature Cities
- source_asset_depth: HTML+PDF
- source_deconstruction_level: structured_test_draft
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_MajorityWorld_CleanAirPolicy_Survey_Data_Chain.md
- backfill_type: data_source_card
- status: candidate
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: clean air policy demand, Majority World cities, survey data, urban public opinion
- key_variables: policy support, concern, perceived behavioral control, trust, economic-growth trade-off, PM2.5 exposure
- evidence_note: full HTML and true PDF acquired; Data and Code availability point to Zenodo replication package
- followup_action: inspect Zenodo package and supplementary materials before formal data/method cards
[/Backfill]

Candidate module routing:

- `01_Data`: multi-city survey data chain and Zenodo replication package.
- `02_Story`: public-demand framing for environmental policy feasibility.
- `03_Methods`: multi-city survey design and analytic strategy.
- `04_Visualization`: survey-response figure progression and policy-preference plots.
- `05_Writing`: direct public-demand title and discussion transition from evidence to policy feasibility.
- `06_Standards`: Data, Code and AI-use reporting signals in a latest Nature Cities Article.

## Batch-Level Backfill Opportunities

[Backfill]
- backfill_id: BF-2026-NCITIES-LATEST3-06STANDARDS-CANDIDATE
- source_paper: Nature Cities latest-three Article workflow test
- source_year: 2026
- source_journal: Nature Cities
- source_asset_depth: HTML+PDF
- source_deconstruction_level: structured_test_draft
- target_module: 06_Standards
- target_file: 06_Standards/nature_portfolio/nature_cities_article_template.md
- backfill_type: journal_standard_note
- status: candidate
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: latest Nature Cities Article structure, declarations, data/code statements
- key_variables: article structure, figure count, data availability, code availability, reporting summary, supplementary files
- evidence_note: three latest articles acquired through direct Edge full access and true PDF fallback
- followup_action: compare against existing Nature Cities template before formal update
[/Backfill]

Batch-level candidates:

- `06_Standards`: update or annotate Nature Cities Article template using current 2026 samples.
- `10_Troubleshooting`: document the PDF false-positive and Edge viewer save fallback if it becomes reusable.
- `journal_access_lab/scripts`: future patch to validate `%PDF` and add Nature PDF viewer fallback.
