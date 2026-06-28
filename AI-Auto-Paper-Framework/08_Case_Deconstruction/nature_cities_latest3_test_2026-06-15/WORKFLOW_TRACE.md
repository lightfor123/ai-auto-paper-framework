# Workflow Trace

## Batch

- Batch ID: `nature_cities_latest3_test_2026-06-15`
- User instruction: acquire and deconstruct the latest three Nature Cities articles, checking with the user after each phase.
- Current status: acquisition-script integration completed; awaiting user review before gold-promotion refinement or broader queue rollout.

## Phase Checklist

| Phase | Status | Evidence |
|---|---|---|
| Candidate discovery | passed after correction | official Nature Cities research-articles page, local Edge DOM extraction |
| User candidate confirmation | passed | user confirmed the corrected three titles |
| HTML acquisition | passed | direct Edge full-access HTML snapshots under `journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct` |
| PDF URL extraction | passed | `PDF_LINKS.md` |
| True PDF download | passed | `.true.pdf` files validated with `%PDF-1.4` headers and page counts |
| Scripted PDF fallback | passed | `journal_access_lab/scripts/Download-NaturePdfsViaEdgeViewer.mjs` generated three `.script.pdf` files; pypdf validated 19/12/23 pages |
| High-resolution figure assets | passed | `journal_access_lab/scripts/Download-NatureFiguresViaEdgeCdp.mjs` saved 13/13 main figures as local `full` PNGs; every selected URL matches its own article ID |
| Structured deconstruction drafts | passed | three `2026_Nature_Cities_*.md` files and `STRUCTURED_INDEX.md` |
| Candidate backfill indexing | passed | `CANDIDATE_BACKFILL_INDEX.md` |
| Formal backfill | passed | see `FORMAL_BACKFILL_INDEX.md` |
| UI/index refresh | passed | `00_Governance/framework_visual_ui/nature_cities_latest3_status.html`, refreshed `data.js`, regenerated 18-card data index, updated console/module entry points |
| Acquisition-script integration | passed | `Acquire-PaperPackage.ps1` now validates `%PDF`, exposes `-UseNaturePdfFallback` and `-DownloadNatureHighResFigures`, and passed the three-paper Nature Cities regression |

## Key Lessons

1. Latest article discovery must be official-page based.
2. Nature access must use direct Edge (`--no-proxy-server`) to preserve IP authorization.
3. HTML full access and PDF URL extraction are reliable under direct Edge.
4. Plain shell PDF download is not reliable in this environment.
5. Edge PDF viewer save automation works as a fallback for true PDF acquisition.
6. Scripted PDF acquisition must validate the file header before promotion; Edge network capture can return the PDF viewer HTML shell (`<!doctype`) rather than the PDF body.
7. The acquisition script now validates `%PDF` before declaring PDF success.
8. Figure manifests are not enough: Nature pages expose `lw685`, `lw1200` and `full` media links. The integrated downloader rejects unrelated recommendation thumbnails, keeps only URLs matching the current article ID, probes dimensions, and saves the largest valid image.

## Recommended Next Gate

Before gold promotion or broader queue rollout, review:

- whether the new medium-confidence formal cards should later be upgraded to `gold_refined` after replication-package and supplementary-material inspection.
- whether all three papers should stay as a test batch or enter an `A3`/latest-article round.
- whether the Nature-specific switches should be enabled by default for future Nature Portfolio queues.
