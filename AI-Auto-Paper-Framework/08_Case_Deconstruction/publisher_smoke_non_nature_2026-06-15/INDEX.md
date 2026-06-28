# Non-Nature Publisher Smoke Test Index

- Date: 2026-06-15 to 2026-06-16
- Scope: publisher-family smoke tests after the Nature Cities latest3 chain.
- Rule: do not promote a publisher family to end-to-end unless HTML, true `%PDF`, high-resolution original figures, and a minimal deconstruction are all present for at least one current reproducible sample.

| Publisher family | Journal | Article | HTML | PDF | High-res figures | Deconstruction | Current status |
|---|---|---|---:|---:|---:|---|---|
| Elsevier / ScienceDirect | Cities | Cool planning: How urban planning can mainstream responses to climate change | Y | Y, `%PDF-1.7`, 14 pages | 11/11 `_lrg.jpg` | `2021_Cities_cool_planning_mainstream_climate_change.md` | L5-ready single-sample chain |
| PNAS | PNAS | Global urban population exposure to extreme heat | Y | Y, `%PDF-1.4`, 1,494,394 bytes | N, 4 official `assets/images/large/...figXX.jpg` URLs found but image files not saved | Pending | HTML + true PDF only; not end-to-end |
| AGU / Wiley | Earth's Future | Urbanization Impacts on Evapotranspiration Across Various Spatio-Temporal Scales | Y | N, official `citation_pdf_url` and `/doi/epdf/` link found; command-line requests return 403/HTML or TLS errors | N, figure candidates found in `cms/asset/...eft2869-fig-....jpg`; not saved in this run | Pending | HTML/open/license confirmed; PDF and figures blocked at download/session layer |

## Current Blocker

The new non-Nature tests now distinguish article access from automation stability:

- PNAS page and PDF fallback are usable, but high-resolution image downloads fail outside a stable browser session.
- AGU/Wiley page access is confirmed as open/licensed in the saved HTML, and official PDF/figure URLs are discoverable, but PDF and image bytes are not yet reproducibly saved.
- Fresh Edge CDP instances launched with `--no-proxy-server` and `--remote-debugging-port` expose `/json/version` briefly, but `/json/new`, `/json/list`, or WebSocket CDP commands become unstable or time out in this environment.
- `curl.exe` and direct Node/PowerShell HTTP requests to PNAS/Wiley assets fail with Schannel credential/TLS errors or return HTML/403, so they cannot replace the browser-session route.

Therefore, as of 2026-06-16:

- Nature Portfolio: proven by Nature Cities latest3.
- Elsevier / ScienceDirect: proven by the Cities sample.
- PNAS: not yet proven end-to-end; PDF is proven, high-res figures are not.
- AGU / Wiley: not yet proven end-to-end in the current smoke script; HTML access is proven, PDF/figures need a stable Edge session fallback.
