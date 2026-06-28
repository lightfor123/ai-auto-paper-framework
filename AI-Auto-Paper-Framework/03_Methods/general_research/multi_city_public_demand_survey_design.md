[Backfill]
- backfill_id: BF-2026-NCITIES-CLEANAIR-03METHODS
- source_paper: Strong demand for clean air policies in Majority World cities
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00451-x
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 03_Methods
- target_file: 03_Methods/general_research/multi_city_public_demand_survey_design.md
- backfill_type: method_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: multi-city survey; policy demand; environmental preferences; tradeoff measurement
- key_variables: city; issue salience; concern; policy support; trust; perceived behavioral control; growth-environment tradeoff
- evidence_note: extracted from latest-three Nature Cities workflow test
- followup_action: refine after inspecting preregistration, code and weighting decisions
[/Backfill]

# Method Card: Multi-City Public-Demand Survey Design

## When To Use

Use this method when exposure or technical risk is known, but public demand for mitigation is uncertain.

Suitable examples:

- air pollution mitigation;
- heat adaptation;
- flood adaptation;
- transport emissions policy;
- waste and sanitation policy;
- water-quality regulation.

## Method Logic

1. Select cities that share the policy problem but vary in context.
2. Measure background exposure and city characteristics.
3. Ask respondents to rank or select the most important local problems.
4. Measure concern and perception of the risk.
5. Measure support for multiple concrete policy options.
6. Add a tradeoff item that makes cost, growth or inconvenience visible.
7. Model support using individual predictors such as concern, trust and perceived behavioral control.
8. Report pooled and city-specific patterns.

## Minimum Data Requirements

- city ID and respondent ID;
- sampling source and recruitment mode;
- issue salience measure;
- concern and perceived risk;
- policy support scales for each mitigation proposal;
- tradeoff item;
- individual-level predictors;
- city-level background variables.

## Output Types

- city context panel;
- issue salience ranking plot;
- concern/perception distribution;
- policy support stacked bars;
- city-specific support comparison;
- coefficient or simulated-change plot for predictors;
- clean-air versus growth tradeoff plot.

## Common Failure Modes

- relying only on concern without asking about policy support;
- asking about support without making tradeoffs visible;
- pooling cities without checking city-specific differences;
- interpreting demand as sufficient proof of political implementation.

