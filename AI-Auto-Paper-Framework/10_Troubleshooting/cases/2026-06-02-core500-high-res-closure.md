# Core500 High-Res Closure: Final 481 to 500

## 1. Basic Info

- Date: `2026-06-02`
- Module: `04_Visualization` + `journal_access_lab`
- Scope: final closure of `core500_recent10y_with_a1` under the stricter high-res-original validation regime
- Final Status: `Closed`

## 2. Final Outcome

The Core500 figure library is now fully closed again after the stricter revalidation pass:

- `downloaded = 500`
- `review_required = 0`
- `not_started = 0`
- `partial = 0`
- `manifest_only = 0`
- `acquired_papers = 489`
- `raw_downloaded_total = 3824`
- `raw_failed_total = 0`

Authoritative evidence:

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\04_Visualization\figure_library\05_indexes\paper_manifest_core500.csv`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\core500_figure_progress_data.js`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\CURRENT_STATE.md`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\WORKLOG.md`

## 3. Final Blockers That Had To Be Cleared

The last stage collapsed into a small set of concrete blockers:

- `core500_447`
  - live inspect showed a real ScienceDirect article
  - package capture had to be rerun on the verified CDP port
- `core500_batch21`
  - 18 remaining rows, mostly Elsevier / ScienceDirect challenge signatures
- `core500_405`
  - the last remaining row after batch21 partial success
  - initially still looked like a challenge in capture, but live inspect later proved the article page was valid

## 4. What Worked Reliably

### A. Inspect live page truth before trusting saved package state

The most reliable diagnostic order was:

1. inspect the live article on `9333`
2. inspect the same article on `9332`
3. only then decide which CDP route to use for capture

Reason:

- stale `page_snapshot.html`
- stale `image_manifest.json`
- stale `acquisition_status.json`

can all continue to say "challenge" even when the live browser session already has a real article open.

### B. For Elsevier, use a strict sequence

Best repeatable chain:

1. `Inspect-ElsevierPageViaCdp.mjs`
2. `Capture-ElsevierPaperPackageViaCdp.mjs`
3. unrestricted raw download via `Download-ImageManifestToFigureLibrary.ps1`
4. rebuild index + UI immediately

If step 1 shows a real article but step 2 fails, the problem is usually capture stability or port choice, not the paper itself.

### C. Reuse the current-user Edge CDP session when possible

`9333` was often the most effective path for authenticated / warmed-up article pages.

When `9333` failed and `9332` worked, the right move was to switch ports instead of assuming the paper was dead.

### D. Separate publisher families early

- Elsevier / ScienceDirect:
  - capture refreshed package
  - then use unrestricted raw download
- Wiley / GRL:
  - prefer `Download-WileyImagesViaCdp.mjs --port 9333`
- ERL / IOP:
  - use `Download-ErlImagesViaCdp.mjs`
  - if browser-side fetch still fails, fall back to unrestricted raw download from the refreshed manifest

### E. Rebuild after every meaningful repair batch

Do not trust "work performed" as proof of progress.

Only trust:

- rebuilt `paper_manifest_core500.csv`
- rebuilt `core500_figure_progress_data.js`

Without rebuild, the visible progress can stay stale even when real package work has already happened.

## 5. Key Lessons and Failure Patterns

### Lesson 1: "Challenge page" is often a stale artifact, not current truth

Do not treat an old package snapshot as authoritative if live inspect shows a real article.

### Lesson 2: Capture failure does not automatically mean paper failure

If inspect proves the article is real and capture still says `challenge_or_empty_snapshot`, retry on the verified CDP port before escalating.

### Lesson 3: Progress files can lie if rebuild was skipped

This chain has three separate states:

- package truth
- raw-download truth
- index / UI truth

The last one is what the dashboard reads. If it is stale, the visible progress is stale.

### Lesson 4: Raw download environment matters

Some figure URLs that failed inside the restricted environment succeeded once raw download was run with unrestricted network access.

That means "download failed" is not enough to conclude "figure link is dead".

### Lesson 5: Zero-figure completion must be allowed

Some papers are full valid articles but have no useful paper figures.

Those should be treated as completed zero-figure papers, not permanently `review_required`.

### Lesson 6: JSON parsing via ad hoc PowerShell is fragile on this machine

For these package files, especially when paths contain Chinese characters or escape-heavy content:

- ad hoc `ConvertFrom-Json` inspection in PowerShell can mislead
- prefer existing scripts, rebuilt CSV truth, and targeted structured reads

## 6. Script / Workflow Changes That Proved Useful

The following paths became part of the stable repair toolkit:

- `<PROJECT_ROOT>/journal_access_lab\scripts\Capture-ElsevierPaperPackageViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Inspect-ElsevierPageViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-WileyImagesViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-ErlImagesViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-ImageManifestToFigureLibrary.ps1`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-Core500FigureLibraryIndexes.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-Core500FigureProgressUiData.mjs`

Most important practical improvements already baked into the chain:

- port-aware Wiley / ERL CDP download
- stronger Elsevier full-article acceptance heuristics
- high-res-preferred raw download
- dedup of `.sml` and larger originals
- junk asset filtering
- stale `img_*` cleanup before rewrite

## 7. Minimal Reusable Playbook

For any future figure-library tail of the same kind:

1. Read live `paper_manifest_core500.csv`
2. Separate the remaining rows by publisher family
3. Inspect live page on `9333` and `9332`
4. Capture / reacquire package on the port that actually exposes the article
5. Run the publisher-appropriate downloader
6. Rebuild index + UI immediately
7. Recheck remaining rows from rebuilt CSV, not from memory

## 8. Closure Note

This case is the final closure case for the high-res-original Core500 repair incident.

Older cases remain useful as step-level history, but this file should be treated as the main reusable summary of:

- what finally worked
- what repeatedly failed
- what evidence must be trusted
- what sequence is safest to replay
