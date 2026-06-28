# Journal Pipeline State Update / 2026-06-16

## Strict Pass Rule

A publisher family is not L5-ready unless at least one current sample has reproducible:

1. full article HTML,
2. true `%PDF` file,
3. high-resolution original figure files,
4. minimal deconstruction packet.

## Current Single-Sample Status

| Publisher family | Sample | HTML | PDF | High-res figures | Status |
|---|---|---:|---:|---:|---|
| Nature Portfolio | Nature Cities latest3 | Y | Y | Y, 13/13 `full` figures | L5-ready, proven |
| Elsevier / ScienceDirect | Cities / Cool planning | Y | Y, `%PDF-1.7`, 14 pages | Y, 11/11 `_lrg.jpg` | L5-ready single sample |
| PNAS | Global urban population exposure to extreme heat | Y | Y, `%PDF-1.4`, 1,494,394 bytes | N, 4 official `assets/images/large/...figXX.jpg` URLs found but not saved | Partial only |
| AGU / Wiley | Earth's Future / Urbanization impacts on evapotranspiration | Y, saved HTML shows `access: open` and `auth-type: license` | N, official `citation_pdf_url` found but bytes not saved | N, `cms/asset/...fig...jpg` candidates found but not saved | Partial only |

## New Blocker

Case file:

- `10_Troubleshooting/cases/2026-06-16-non-nature-edge-cdp-session-blocker.md`

Summary:

- PNAS and AGU/Wiley are not article-access failures.
- PNAS has a true saved PDF and official large figure URLs.
- AGU/Wiley saved HTML confirms open/licensed article access and official PDF/figure URLs.
- The blocker is the browser-session transport layer for non-Nature PDF/image fallbacks.

Observed failure modes:

- Fresh Edge CDP sessions launched with `--no-proxy-server` can briefly expose `/json/version`, but `/json/new`, `/json/list`, or WebSocket CDP commands frequently fail, close, or time out.
- Direct Node, PowerShell, and `curl.exe` requests to PNAS/Wiley assets return `403` HTML or fail at the Windows TLS/Schannel layer.

## Practical Next Step

Do not promote PNAS or AGU/Wiley to L5-ready yet.

Next engineering target:

1. stabilize the current-user Edge CDP session, or determine why fresh CDP sessions close DevTools connections;
2. rerun PNAS high-resolution image save for the four official `assets/images/large` figures;
3. rerun AGU/Wiley PDF save from `citation_pdf_url` or `/doi/epdf`;
4. rerun AGU/Wiley figure save from `cms/asset/...fig...jpg`;
5. only then update the smoke index from partial to L5-ready.
