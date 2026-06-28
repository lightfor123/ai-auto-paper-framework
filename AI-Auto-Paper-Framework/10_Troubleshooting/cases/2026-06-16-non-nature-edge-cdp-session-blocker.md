# Non-Nature Edge CDP Session Blocker

- Date: 2026-06-16
- Scope: non-Nature publisher smoke tests after Nature Portfolio and Elsevier/ScienceDirect were proven on single samples.
- Status: Open

## What Was Confirmed

1. PNAS sample:
   - Article: `Global urban population exposure to extreme heat`
   - HTML is saved.
   - True PDF is saved:
     - `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/PNAS/pnas_global_urban_population_extreme_heat/pnas_global_urban_population_extreme_heat.script.pdf`
     - Header: `%PDF-1.4`
     - Size: `1,494,394` bytes
   - Official high-resolution figure URLs are present in `image_manifest.json`:
     - `https://www.pnas.org/cms/10.1073/pnas.2024792118/.../assets/images/large/pnas.2024792118fig01.jpg`
     - `fig02`, `fig03`, `fig04`
   - Figure files were not saved; the raw figure directory contains only a failed `download_manifest.json`.

2. AGU / Wiley sample:
   - Article: `Urbanization Impacts on Evapotranspiration Across Various Spatio-Temporal Scales`
   - Saved HTML confirms:
     - `access: open`
     - `auth-type: license`
     - `citation_pdf_url=https://onlinelibrary.wiley.com/doi/pdf/10.1029/2021EF002045`
     - `/doi/epdf/10.1029/2021EF002045`
   - Figure candidates are present in `image_manifest.json`, for example:
     - `cms/asset/.../eft2869-fig-0001-m.jpg`
     - `eft2869-fig-0002-m.jpg`
   - PDF and figure bytes were not saved in this run.

## Failed Paths

1. Direct command-line HTTP:
   - Node `fetch` against PNAS large images returns `403 text/html`.
   - Node `fetch` against Wiley PDF returns `403 text/html`.
   - PowerShell `Invoke-WebRequest` and `curl.exe --noproxy "*"` fail against PNAS/Wiley assets with TLS/Schannel errors such as:
     - `SEC_E_NO_CREDENTIALS`
     - connection closed during receive
   - `curl --ssl-no-revoke` did not resolve it.

2. Fresh Edge CDP sessions:
   - Launching Edge with `--no-proxy-server`, `--remote-debugging-port`, and `--remote-allow-origins=*` can briefly expose `/json/version`.
   - Subsequent `/json/new`, `/json/list`, or WebSocket CDP commands frequently fail, close, or time out.
   - Page-level and browser-level WebSocket probes both failed to receive command responses reliably.

## Current Interpretation

The blocker is not article existence or article-level access for PNAS/AGU. It is the automation transport layer for browser-session downloads.

Do not mark PNAS or AGU/Wiley as L5-ready until a stable Edge session can save:

1. a true `%PDF` file,
2. high-resolution original figure files,
3. a minimal deconstruction packet.

PNAS currently has item 1 only. AGU/Wiley currently has HTML/open/license evidence and official asset URLs, but not saved PDF/figure bytes in this smoke path.

## Next Repair Direction

1. Stabilize current-user Edge CDP instead of launching short-lived fresh profiles, or determine why fresh CDP instances close DevTools connections.
2. Reuse the known working Edge/CDP pattern from the Nature and ScienceDirect paths where possible.
3. After CDP is stable, rerun:
   - PNAS high-resolution image save for the four `assets/images/large` figures.
   - AGU/Wiley PDF save from `citation_pdf_url` or `/doi/epdf`.
   - AGU/Wiley high-resolution figure save from `cms/asset/...fig...jpg`.
4. Only then update the smoke index from partial to L5-ready.
