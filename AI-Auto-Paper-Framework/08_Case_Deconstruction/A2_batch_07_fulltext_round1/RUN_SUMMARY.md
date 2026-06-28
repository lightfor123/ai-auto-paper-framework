# A2 Batch 07 / Acquisition + Fulltext Round 1 / 2026-05-22

## Outcome

- Used the existing `Acquire-PaperPackage.ps1` CDP + local library path to run `A2_batch_07`.
- Saved assets under `<PAPER_LIBRARY>`.
- Generated a new deconstruction round at:
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\A2_batch_07_fulltext_round1`

## Batch Status

- Batch manifest:
  - `<PROJECT_ROOT>/journal_access_lab\manifests\a2_batches\A2_batch_07.json`
- Papers in batch: `10`
- HTML saved: `10`
- PDF saved: `6`
- Markdown deconstruction packets generated: `10`

## Important Runtime Fixes

- Patched `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
  - launch Edge hidden
  - fix empty `ConfigPath` bug that previously blocked HTML snapshot acquisition
- Added reusable manifest/batch helpers:
  - `journal_access_lab/scripts/Build-AcquisitionManifestByPriority.mjs`
  - `journal_access_lab/scripts/Split-ManifestByBatch.mjs`
- Added a clean generic fulltext packet builder:
  - `journal_access_lab/scripts/Build-FulltextRoundFromManifest.mjs`

## Quality Notes

- Usable HTML snapshots were saved for all 10 items, but at least 1 item is not real正文:
  - `2022_Environmental_Research_Letters_observational_evidence_of_intensified_nocturnal_urban_heat_island_during_heatwaves_in_european_cities.md`
  - current snapshot is a `Radware Bot Manager Captcha` page
- PDF discovery still failed for some DOI/Elsevier-like items even though HTML and image manifests were saved:
  - `Global Environmental Change`
  - `Building and Environment`
  - `Remote Sensing of Environment`

## High-Value Captures In This Batch

- `Nature Cities`
  - `Quantifying the decrease in heat exposure through adaptation and mitigation in twenty-first-century US cities`
- `Nature Climate Change`
  - `Regenerative living cities and the urban climate–biodiversity–wellbeing nexus`
- `npj Urban Sustainability`
  - `Decarbonization scenarios and carbon reduction potential for China’s road transportation by 2060`

## Next Step

- Prefer a second pass focused on:
  - filtering out captcha / consent / non-article snapshots
  - promoting the strongest items in this batch into data-first refined packets
  - continuing with `A2_batch_08`, which is also strongly aligned with urban climate / heat / adaptation
