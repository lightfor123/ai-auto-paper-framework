# Nature Cities Latest 3 PDF Link Inventory

- Generated on: 2026-06-15
- Source: `citation_pdf_url` meta tags from direct Edge full-access HTML snapshots
- Note: link extraction is verified. True PDF download is also verified via direct Edge PDF viewer save automation, followed by `%PDF` header validation.

| Title | DOI | PDF URL |
|---|---|---|
| Digging into the costs of urban soil rehabilitation | `10.1038/s44284-026-00452-w` | https://www.nature.com/articles/s44284-026-00452-w.pdf |
| Geographic proximity dampens ideological policy disagreement in urban politics | `10.1038/s44284-026-00450-y` | https://www.nature.com/articles/s44284-026-00450-y.pdf |
| Strong demand for clean air policies in Majority World cities | `10.1038/s44284-026-00451-x` | https://www.nature.com/articles/s44284-026-00451-x.pdf |

## Verified True PDF Saves

These URLs were tested through a direct Edge CDP session with `--no-proxy-server`.
The successful path was:

1. open the PDF URL in Edge PDF viewer;
2. focus the embedded PDF page;
3. send `Ctrl+S`;
4. save to a controlled download directory;
5. copy to the article asset directory as `.true.pdf`;
6. verify the file header starts with `%PDF`.

| Title | Saved PDF | Header | Pages |
|---|---|---|---:|
| Digging into the costs of urban soil rehabilitation | `digging_into_the_costs_of_urban_soil_rehabilitation.true.pdf` | `%PDF-1.4` | 19 |
| Geographic proximity dampens ideological policy disagreement in urban politics | `geographic_proximity_dampens_ideological_policy_disagreement_in_urban_politics.true.pdf` | `%PDF-1.4` | 12 |
| Strong demand for clean air policies in Majority World cities | `strong_demand_for_clean_air_policies_in_majority_world_cities.true.pdf` | `%PDF-1.4` | 23 |

## Scripted Batch Validation

Reusable helper:

- `journal_access_lab/scripts/Download-NaturePdfsViaEdgeViewer.mjs`

Batch command:

```powershell
node journal_access_lab/scripts/Download-NaturePdfsViaEdgeViewer.mjs `
  --manifest journal_access_lab/manifests/nature_cities_latest3_test_2026-06-15.json `
  --library-root journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct `
  --port 9334 `
  --suffix .script.pdf `
  --method auto
```

The script produced three validated `.script.pdf` files. A second `pypdf` check confirmed parser-readable PDFs:

| Title | Script PDF | Header | Pages | Extracted text chars | Bytes |
|---|---|---|---:|---:|---:|
| Digging into the costs of urban soil rehabilitation | `digging_into_the_costs_of_urban_soil_rehabilitation.script.pdf` | `%PDF-1.4` | 19 | 86,471 | 3,174,157 |
| Geographic proximity dampens ideological policy disagreement in urban politics | `geographic_proximity_dampens_ideological_policy_disagreement_in_urban_politics.script.pdf` | `%PDF-1.4` | 12 | 63,237 | 1,307,317 |
| Strong demand for clean air policies in Majority World cities | `strong_demand_for_clean_air_policies_in_majority_world_cities.script.pdf` | `%PDF-1.4` | 23 | 96,622 | 2,533,355 |

Implementation note: for this Nature/Edge combination, direct `Network.getResponseBody` can capture the Edge PDF viewer HTML shell rather than the PDF bytes. The helper therefore validates `%PDF` before promotion and falls back to Edge PDF viewer `Ctrl+S`; stable `.pdf.crdownload` files are accepted only after binary validation.
