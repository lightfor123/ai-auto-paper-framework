[Backfill]
- backfill_id: BF-2026-NCITIES-PROXIMITY-01DATA
- source_paper: Geographic proximity dampens ideological policy disagreement in urban politics
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00450-y
- source_url: https://www.nature.com/articles/s44284-026-00450-y
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Canadian_Municipal_Policy_Proximity_Survey_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: Canadian municipal politics; urban/suburban survey respondents; policy preferences; ideology; geographic proximity
- key_variables: policy issue; issue support; ideological self-placement; geographic framing; neighborhood proximity; respondent attributes
- evidence_note: latest-three Nature Cities workflow test; data and code availability point to a shared replication package
- followup_action: inspect replication package at `10.5683/SP3/RUEI42` before upgrading to gold_refined
[/Backfill]

# Paper-Derived Data Card: Municipal Policy Proximity Survey Chain

## Source

- Paper: Geographic proximity dampens ideological policy disagreement in urban politics
- Journal: Nature Cities
- Year: 2026
- DOI: 10.1038/s44284-026-00450-y
- Data/code availability signal: replication data and code are available at `10.5683/SP3/RUEI42`.

## Data Chain

This card records a reusable data pattern for measuring whether ideological disagreement changes when policy questions are moved from a general municipal frame to a geographically proximate neighborhood frame.

Core data objects:

- survey respondents from urban or suburban settings;
- a sampled set of municipal policy issues;
- issue-level support responses;
- ideological self-placement;
- treatment or framing variables that distinguish general policy statements from own-neighborhood statements;
- respondent and issue identifiers that permit issue-level and respondent-level modelling.

## Reuse Value

Use this card when a project needs to:

- test whether spatial proximity changes policy attitudes;
- connect political ideology to concrete urban service or land-use questions;
- compare general policy preferences with local or neighborhood-level preferences;
- model many policy items while preserving issue-specific heterogeneity.

## Variables To Preserve

- respondent ID and survey weight, if available;
- policy issue ID and policy domain;
- wording condition or geographic frame;
- binary/ordinal support outcome;
- ideological self-placement;
- neighborhood or proximity indicator;
- demographic and place-based controls.

## Method Link

Related method card:

- `03_Methods/general_research/spatial_proximity_topic_sampling_survey_design.md`

## Cautions

- Keep issue wording and geographic frame attached to every response; otherwise the central proximity comparison is lost.
- Separate ideology effects, policy-domain heterogeneity and respondent-level clustering.
- Treat "local" as a measured scale condition, not as a generic adjective.

