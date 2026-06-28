# Core500 Overnight Status - 2026-05-28 01:45

## Current result

- Full 500-paper image download: not finished yet
- Confirmed completed paper-package acquisition batches:
  - `core500_batch01`
  - `core500_batch02`
  - `core500_batch03`
- Confirmed acquired papers so far: `60 / 500`

## Current paper manifest snapshot

- `acquired + partial`: `41`
- `acquired + downloaded`: `17`
- `acquired + manifest_only`: `2`
- `not_started`: `440`

This means the first 60 papers already have `acquisition_status.json` and `image_manifest.json`, but a large share of raw figure downloads are still partial.

## Batch-level confirmed status

### `core500_batch01`

- `html_saved = 20`
- `pdf_saved = 2`
- `image_manifest_saved = 20`
- `image_count_total = 237`

### `core500_batch02`

- `html_saved = 20`
- `pdf_saved = 8`
- `image_manifest_saved = 20`
- `image_count_total = 308`

### `core500_batch03`

- `html_saved = 20`
- `pdf_saved = 0`
- `image_manifest_saved = 20`
- `image_count_total = 196`
- Latest pipeline log confirms:
  - `DONE core500_batch03`
  - `PIPELINE_COMPLETE`

## Fixes landed tonight

- Fixed `Run-Core500FigureDownloadPipeline.ps1` root-path resolution so it no longer depends on the broken hard-coded path.
- Fixed pipeline range logic so `StartIndex + TotalCount` works correctly for resuming mid-stream.
- Enhanced `Build-Core500FigureLibraryIndexes.mjs` to backfill real progress into `paper_manifest_core500.csv`.
- Enhanced `Download-ImageManifestToFigureLibrary.ps1` with:
  - retry logic
  - `Referer` / `Accept` headers
  - `data:image/...;base64,...` decoding
  - extra skipping for logos / tiny assets

## Overnight continuation

- A new background continuation run for the remaining `440` papers was launched from:
  - `StartIndex = 60`
  - `BatchSize = 20`
  - `TotalCount = 440`
- Background PID at launch:
  - `53592`

## Where to inspect in the morning

- Progress log directory:
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\04_Visualization\figure_library\06_review_sheets`
- Main manifest:
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\04_Visualization\figure_library\05_indexes\paper_manifest_core500.csv`

## Morning rule

If the remaining 440 papers do not finish cleanly overnight:

1. inspect the latest `core500_pipeline_*.log`
2. rebuild `paper_manifest_core500.csv`
3. identify the first unfinished batch
4. continue from that batch instead of restarting from zero
