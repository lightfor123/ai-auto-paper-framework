[Backfill]
- backfill_id: BF-2026-NCITIES-PROXIMITY-03METHODS
- source_paper: Geographic proximity dampens ideological policy disagreement in urban politics
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00450-y
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 03_Methods
- target_file: 03_Methods/general_research/spatial_proximity_topic_sampling_survey_design.md
- backfill_type: method_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: survey experiment; topic sampling; municipal policy; geographic proximity; ideology
- key_variables: policy issue; wording condition; ideology; support outcome; respondent ID; issue ID
- evidence_note: extracted from latest-three Nature Cities workflow test
- followup_action: refine after inspecting replication package and model specification
[/Backfill]

# Method Card: Spatial-Proximity Topic Sampling Survey Design

## When To Use

Use this method when the research question asks whether a broad political or social driver changes under a more proximate spatial frame.

Suitable examples:

- general city policy versus own-neighborhood policy;
- citywide infrastructure support versus nearby siting support;
- climate adaptation support at city versus district scale;
- ideological or partisan disagreement across local service issues.

## Method Logic

1. Build a set of policy issues broad enough to cover the municipal agenda.
2. Randomize or systematically vary the wording frame, such as general policy versus own-neighborhood policy.
3. Measure respondent ideology or the broad cleavage of interest.
4. Record support for each issue and wording condition.
5. Estimate the driver-outcome relationship in the general frame.
6. Estimate whether the relationship changes under geographic proximity.
7. Preserve issue-level heterogeneity rather than reporting only one pooled effect.

## Minimum Data Requirements

- issue ID and policy domain;
- respondent ID;
- wording condition or treatment assignment;
- support outcome;
- ideological self-placement or equivalent driver;
- respondent covariates and survey design information.

## Output Types

- issue-level coefficient plot for general ideological disagreement;
- distribution of treatment or interaction effects across issues;
- pooled dampening estimate with uncertainty interval;
- issue-domain subgroup comparison.

## Common Failure Modes

- calling something "local" without changing or measuring spatial frame;
- pooling all policy issues before checking heterogeneity;
- treating issue wording as a nuisance field rather than the design core;
- ignoring repeated responses from the same respondent.

