[Backfill]
- backfill_id: BF-2026-NCITIES-SOIL-03METHODS
- source_paper: Digging into the costs of urban soil rehabilitation
- source_year: 2026
- source_journal: Nature Cities
- source_doi: 10.1038/s44284-026-00452-w
- source_asset_depth: full HTML + validated PDF
- source_deconstruction_level: structured_test_draft
- target_module: 03_Methods
- target_file: 03_Methods/general_research/component_cost_chain_and_pathway_recomposition.md
- backfill_type: method_card
- status: formal_backfilled
- confidence: medium
- updated_on: 2026-06-15
- supporting_scope: component cost databases; intervention pathways; ecological rehabilitation
- key_variables: step; technique; cost observation; statistic; cost driver; pathway
- evidence_note: extracted from latest-three Nature Cities workflow test
- followup_action: refine after inspecting the original dataset schema and supplementary pathway definitions
[/Backfill]

# Method Card: Component Cost Chain And Pathway Recomposition

## When To Use

Use this method when a complex intervention is too heterogeneous to price as a single object, but can be decomposed into repeatable steps and techniques.

Suitable examples:

- soil rehabilitation;
- brownfield remediation;
- green infrastructure retrofitting;
- urban adaptation infrastructure;
- public-space renewal with multiple technical stages.

## Method Logic

1. Define the operating chain.
2. Split the chain into steps.
3. For each step, define techniques or operations.
4. Collect cost evidence for each technique from experts, documents or observed projects.
5. Mark whether each cost record is an observation or a statistic.
6. Identify cost drivers for each step.
7. Recompose typical pathways by summing selected component costs.
8. Compare pathway-level distributions and driver explanations.

## Minimum Data Requirements

- a stable step/technique typology;
- cost units and unit harmonization;
- source type and evidence quality tag;
- pathway definitions;
- rules for combining component costs;
- uncertainty or distribution summaries.

## Output Types

- technique-level cost distribution;
- driver map or driver frequency display;
- pathway-level lollipop, range or waterfall plot;
- component contribution table.

## Common Failure Modes

- treating expert estimates and observed project costs as equivalent;
- losing the unit basis of cost records;
- recomposing pathways without documenting assumptions;
- presenting a median pathway cost without showing which components dominate it.

