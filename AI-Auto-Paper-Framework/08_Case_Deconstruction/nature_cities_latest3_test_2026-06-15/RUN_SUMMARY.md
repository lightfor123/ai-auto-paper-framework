# Nature Cities Latest 3 / Workflow Test / 2026-06-15

## Purpose

This test validates whether the framework can follow a user instruction end to end:

1. identify the latest Nature Cities research articles,
2. verify candidates with the user,
3. acquire authorized article assets through local Edge,
4. generate first-pass deconstruction packets,
5. pause for review before any formal backfill.

## Candidate Correction Note

The first candidate attempt was invalid because titles were given without stable official-page evidence.
The workflow was restarted with an explicit rule:

- no official page title/date/link evidence, no candidate promotion.

The final three candidates were extracted from the official Nature Cities research-articles page through the local Edge CDP session.

## Confirmed Articles

| Article | URL | DOI | Official List Date |
|---|---|---|---|
| Digging into the costs of urban soil rehabilitation | https://www.nature.com/articles/s44284-026-00452-w | 10.1038/s44284-026-00452-w | 10 Jun 2026 |
| Geographic proximity dampens ideological policy disagreement in urban politics | https://www.nature.com/articles/s44284-026-00450-y | 10.1038/s44284-026-00450-y | 05 Jun 2026 |
| Strong demand for clean air policies in Majority World cities | https://www.nature.com/articles/s44284-026-00451-x | 10.1038/s44284-026-00451-x | 28 May 2026 |

## Acquisition Inputs

- Manifest:
  - `journal_access_lab/manifests/nature_cities_latest3_test_2026-06-15.json`
- Acquisition script:
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
- Verified PDF fallback script:
  - `journal_access_lab/scripts/Download-NaturePdfsViaEdgeViewer.mjs`
- Verified high-resolution figure script:
  - `journal_access_lab/scripts/Download-NatureFiguresViaEdgeCdp.mjs`
- Configs:
  - first attempted: `journal_access_lab/config_current_user_edge.json`
  - corrected direct-access test: `journal_access_lab/config_direct_edge_9334.json`
- Asset output roots:
  - first attempted: `journal_access_lab/output/nature_cities_latest3_test_2026-06-15`
  - corrected direct-access test: `journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct`
- Deconstruction output:
  - `AI-Auto-Paper-Framework/08_Case_Deconstruction/nature_cities_latest3_test_2026-06-15`

## Acquisition Results

| Article | Full HTML via direct Edge | Script PDF file | True PDF via Edge viewer save | Image Manifest Count | Errors |
|---|---|---|---:|---|
| Digging into the costs of urban soil rehabilitation | Y | false positive: HTML saved as `.pdf` | Y, 19 pages | 17 | none |
| Geographic proximity dampens ideological policy disagreement in urban politics | Y | false positive: HTML saved as `.pdf` | Y, 12 pages | 16 | none |
| Strong demand for clean air policies in Majority World cities | Y | false positive: HTML saved as `.pdf` | Y, 23 pages | 22 | none |

## Figure Asset Validation

Initial inspection found that `image_manifest.json` contained only image candidates and selected `lw685` page-display images. A dedicated high-resolution downloader was then added and verified:

```powershell
node journal_access_lab/scripts/Download-NatureFiguresViaEdgeCdp.mjs `
  --manifest journal_access_lab/manifests/nature_cities_latest3_test_2026-06-15.json `
  --library-root journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct `
  --port 9334 `
  --overwrite
```

Validation rules:

- only figure URLs matching the current article DOI/article ID are accepted;
- unrelated recommendation thumbnails are rejected even if their URL contains `Fig1_HTML.png`;
- `full`, `lw1200`, `m685` and `lw685` candidates are probed through direct Edge CDP;
- the largest valid image by pixel area is saved;
- PNG/JPEG/GIF headers and pixel dimensions are validated.

Result summary:

| Article | Figures saved | Selected prefix | Size range |
|---|---:|---|---|
| Digging into the costs of urban soil rehabilitation | 3/3 | `full` | 1816 x 894 to 2165 x 1344 |
| Geographic proximity dampens ideological policy disagreement in urban politics | 2/2 | `full` | 1058 x 678 to 2169 x 1647 |
| Strong demand for clean air policies in Majority World cities | 8/8 | `full` | 1053 x 584 to 2167 x 1234 / 1646 x 1938 |

Local outputs are under each article directory:

- `figures_highres/fig01_highres.png`, `fig02_highres.png`, etc.
- `figures_highres/highres_figure_manifest.json`

Conclusion: high-resolution figure acquisition is now verified for all 13 main figures in the batch.

## Scripted PDF Fallback Validation

The PDF fallback was then formalized as:

```powershell
node journal_access_lab/scripts/Download-NaturePdfsViaEdgeViewer.mjs `
  --manifest journal_access_lab/manifests/nature_cities_latest3_test_2026-06-15.json `
  --library-root journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct `
  --port 9334 `
  --suffix .script.pdf `
  --method auto
```

Result summary:

| Article | Script PDF | Header | Pages | Text chars | Bytes |
|---|---|---|---:|---:|---:|
| Digging into the costs of urban soil rehabilitation | `digging_into_the_costs_of_urban_soil_rehabilitation.script.pdf` | `%PDF-1.4` | 19 | 86,471 | 3,174,157 |
| Geographic proximity dampens ideological policy disagreement in urban politics | `geographic_proximity_dampens_ideological_policy_disagreement_in_urban_politics.script.pdf` | `%PDF-1.4` | 12 | 63,237 | 1,307,317 |
| Strong demand for clean air policies in Majority World cities | `strong_demand_for_clean_air_policies_in_majority_world_cities.script.pdf` | `%PDF-1.4` | 23 | 96,622 | 2,533,355 |

The script uses direct Edge CDP on port `9334`. It first attempts to capture the loaded response body and then falls back to Edge PDF viewer `Ctrl+S`. For these Nature pages, the response-body path returned the PDF viewer HTML shell, so the validated fallback was the viewer-save path. The script accepts stable `.pdf.crdownload` files only after verifying the `%PDF` header and PDF parser readability.

## Sanity Checks

- The first Edge attempt was not valid for full access because it did not force direct connection; Nature showed a subscription preview.
- The corrected Edge session used `--no-proxy-server` on CDP port `9334`.
- Direct Edge access showed institutional full access via Institute of Geographic Sciences and Natural Resources Research CAS.
- Corrected HTML snapshots include full article sections such as Main, Results, Discussion, Methods, Data availability and/or Code availability depending on the article.
- The script's `pdf_saved=true` is currently unreliable for Nature Cities because `.pdf` URLs were saved as HTML responses; true PDF validation must check the file header starts with `%PDF`.
- True PDFs were later saved successfully through direct Edge PDF viewer automation:
  - open the PDF URL;
  - focus the PDF viewer embed;
  - send `Ctrl+S`;
  - copy the downloaded file into the article asset directory as `.true.pdf`;
  - verify the `%PDF-1.4` header and parse page counts.
- The current structured deconstruction drafts were generated from full HTML before the true PDF fallback was proven; future refinement can use `.true.pdf` or `.script.pdf` as additional evidence sources.

## Generated Deconstruction Packets

- `2026_Nature_Cities_digging_into_the_costs_of_urban_soil_rehabilitation.md`
- `2026_Nature_Cities_geographic_proximity_dampens_ideological_policy_disagreement_in_urban_politics.md`
- `2026_Nature_Cities_strong_demand_for_clean_air_policies_in_majority_world_cities.md`
- `INDEX.md`
- `STRUCTURED_INDEX.md`

## Current Status

- Status: test-batch acquisition, structured deconstruction, formal module backfill and UI/index refresh completed.
- Deconstruction level: structured first-pass draft based on full HTML, validated PDF and high-resolution figure assets; not Gold refined.
- Backfill status: formal medium-confidence module backfill completed.
- UI status page: `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/nature_cities_latest3_status.html`.
- Acquisition-script integration: completed. `Acquire-PaperPackage.ps1` now validates `%PDF`, exposes `-UseNaturePdfFallback` and `-DownloadNatureHighResFigures`, and passed the three-paper regression.
- Next checkpoint: decide whether to refine the three papers toward `gold_refined`, move them into an `A3`/latest-article round, or enable the Nature-specific switches by default for future Nature Portfolio queues.

## Lessons For The Framework

1. Latest-article discovery must use official-page evidence and should not be inferred from search snippets alone.
2. For subscription journals, anonymous access checks are insufficient when the user's local Edge has institutional authorization.
3. For IP-authorized journal access, Edge must run direct (`--no-proxy-server`); proxy-routed access can degrade full access into a subscription preview.
4. Manifest generation should be separated from formal A1/A2 queues during tests.
5. The existing acquisition chain can successfully handle Nature Cities latest-article full HTML capture through the direct local Edge CDP profile.
6. `Acquire-PaperPackage.ps1` now verifies `%PDF` before marking `pdf_saved=true`.
7. A Nature PDF fallback has been implemented with Edge CDP:
   - direct Edge session with `--no-proxy-server`;
   - PDF viewer navigation;
   - focus/click the embedded viewer;
   - send `Ctrl+S`;
   - validate saved file with `%PDF` and page-count extraction.
8. Nature figure acquisition now has a validated helper integrated behind `Acquire-PaperPackage.ps1 -DownloadNatureHighResFigures`:
   - parse `lw1200` and `full` figure URLs from HTML snapshots;
   - reject unrelated recommendation thumbnails by requiring current article ID matches;
   - download through direct Edge/CDP;
   - save local figure files;
   - validate PNG/JPEG/GIF headers and pixel dimensions.
