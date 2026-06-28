# Journal Pipeline State Audit / 2026-06-15

## 一句话结论

框架不是停在零散试验阶段，而是已经完成了三条主线：

1. 26 本期刊的 2000-2026 inventory 与主题筛选主池已经建立。
2. recent10y Core500 的高分辨率图像资产库已经 500/500 闭合。
3. A1 首轮 60 篇全文/HTML 拆解与 15 篇 Gold refined 已形成可回填闭环。

但目前不能说“20 多本期刊全部可以自动端到端跑通”。严格可复现的最新文章端到端链路，目前只在 `Nature Cities latest3 / 2026-06-15` 这一个测试批次上完整通过。

## 当前真实阶段

当前阶段应定义为：

> 已有跨期刊库存、筛选、图像资产库和第一轮论文拆解闭环；正在进入逐刊自动采集能力认证阶段。

它不是单纯的种子库阶段，也还不是全期刊稳定自动化生产阶段。

## 已有证据

### 1. 期刊池

- `06_Standards/journal_master_table.md` 中正式保留主池为 25 本。
- `Geophysical Research Letters` 后来被加入 inventory、主题筛选和 Core500，因此数据层当前实际是 26 本。
- `Urban Studies`、`Environment and Urbanization` 仍是暂停。
- `Science of the Total Environment`、`Journal of Cleaner Production`、`IJERPH`、`Ecological Indicators` 仍是剔除。

### 2. Inventory 与主题筛选

本地原始 inventory 文件：

- 目录：`journal_access_lab/inventories/`
- 范围：2000-2026
- 文件数：702 = 26 本 x 27 年
- 按原始 inventory 头部字段汇总的 `article_count`：375,821
- 主题筛选文件：`journal_access_lab/selection/geography_theme_selection_2000_2026.csv`
- 主题筛选规模：126,607 条，覆盖 26 本

注意：当前若只看 `inventory_master_summary_2000_2026.csv`，只会看到 252 个 year-journal 行；但原始 inventory 目录和选择表都显示 2000-2026 数据存在。这个属于汇总产物口径不一致，后续应重建 inventory summary，而不是据此否定原始库存。

### 3. Access 批量实测

证据文件：

- `06_Standards/journal_sample_access_checks.md`
- `06_Standards/journal_access_batch_check_2026-05-18.md`
- 原始结果：`journal_access_lab/results/journal_access_results_2026-05-18.jsonl`

2026-05-18 的直接 Edge/IP 授权样本实测结论：

- 主池 25 本逐本跑过样本页。
- 15 本样本达到 `HTML + PDF`。
- 1 本 `One Earth` 当时只确认 HTML，PDF 未明确。
- 9 本 ScienceDirect/Elsevier 期刊在自动化接管下出现异常页或机器人校验。

关键口径：

- Elsevier/ScienceDirect 这 9 本不能直接写成“无权限”。
- 更准确的判断是：人工正常 Edge 可能可打开，但自动化接管当前会触发 ScienceDirect 异常页或人机校验。

### 4. Core500 图像资产库

证据文件：

- `04_Visualization/figure_library/05_indexes/paper_manifest_core500.csv`
- `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
- `CURRENT_STATE.md`

当前状态：

- Core500 总数：500
- `download_status = downloaded`：500/500
- `review_required = 0`
- `partial = 0`
- `not_started = 0`
- raw figure 下载总数：3,824
- 覆盖期刊数：20 本

重要限制：

- Core500 证明的是图像资产库闭合，不等于 500 篇都已经完成全文 PDF 验证与高质量拆解。
- 旧的 `pdf_saved` 字段有一部分来自 `%PDF` 校验规则加入之前，不能与 2026-06-15 的 Nature PDF 严格校验等同。

### 5. A1 论文拆解闭环

证据目录：

- `08_Case_Deconstruction/A1_fulltext_round1/INDEX.md`
- `08_Case_Deconstruction/high_quality_paper_flow/A1_gold_refined/`
- `08_Case_Deconstruction/high_quality_paper_flow/A1_remaining_data_first_packets/`

当前状态：

- A1 首轮条目：60
- HTML：60
- PDF：15
- 覆盖期刊：15 本
- Gold refined：15
- Remaining data-first packets：45

重要限制：

- A1 主要来自历史资产库 `<PAPER_LIBRARY>`，不能直接等同于当前 `Acquire-PaperPackage.ps1` 对 25/26 本期刊都可复现。

### 6. Nature Cities latest3 端到端测试

证据目录：

- `08_Case_Deconstruction/nature_cities_latest3_test_2026-06-15/`
- `journal_access_lab/manifests/nature_cities_latest3_test_2026-06-15.json`
- `journal_access_lab/output/nature_cities_latest3_test_2026-06-15_direct/`
- `00_Governance/framework_visual_ui/nature_cities_latest3_status.html`

已通过环节：

- 官方 Nature Cities research articles 页候选发现。
- 用户确认三篇文章。
- 直连 Edge/IP 授权获取全文 HTML。
- PDF 链接提取。
- Edge PDF viewer 自动保存真 PDF。
- `.script.pdf` 通过 `%PDF-1.4`、页数和文本量验证。
- 13/13 主图下载为高分辨率 `full` 图，不是缩略图或页面快照。
- 3 篇结构化拆解。
- 正式 medium-confidence 数据回填。
- UI/index 刷新。
- `Acquire-PaperPackage.ps1` 集成 Nature PDF fallback 与 high-res figure fallback 后三篇回归通过。

当前三篇：

| Title | DOI | Full HTML | Valid PDF | High-res figures |
|---|---|---:|---:|---:|
| Digging into the costs of urban soil rehabilitation | `10.1038/s44284-026-00452-w` | Y | Y, 19 pages | 3/3 |
| Geographic proximity dampens ideological policy disagreement in urban politics | `10.1038/s44284-026-00450-y` | Y | Y, 12 pages | 2/2 |
| Strong demand for clean air policies in Majority World cities | `10.1038/s44284-026-00451-x` | Y | Y, 23 pages | 8/8 |

## 逐刊状态矩阵

状态级别：

- `L0` inventory 存在。
- `L1` 进入 geography/theme 筛选。
- `L2` 有单篇 access 样本实测。
- `L3` Core500 图像资产闭合中有该刊样本。
- `L4` A1 首轮全文/HTML 拆解中有该刊样本。
- `L5` 当前主采集脚本端到端回归通过。

| Journal | 数据层 | Access 样本 | Core500 图像 | A1 拆解 | 当前判断 |
|---|---|---|---:|---:|---|
| Nature | L0+L1 | HTML+PDF | 0 | 0 | 有样本访问证据；未进入 Core500/A1；仍需当前脚本重测 |
| Science | L0+L1 | HTML+PDF | 0 | 0 | 有样本访问证据；未进入 Core500/A1；仍需当前脚本重测 |
| PNAS | L0+L1 | HTML+PDF | 0 | 0 | 有样本访问证据；未进入 Core500/A1；仍需当前脚本重测 |
| Nature Communications | L0+L1 | HTML+PDF | 2 | 1 | 有 OA/全文样本和 A1；需当前脚本 smoke test |
| One Earth | L0+L1 | HTML only | 3 | 2 | 有 A1 HTML；PDF 仍需补样本 |
| Nature Cities | L0+L1 | HTML+PDF | 3 | 0 + latest3 | latest3 已 L5 通过，是当前最完整链路 |
| npj Urban Sustainability | L0+L1 | HTML+PDF | 4 | 0 | 有 OA access 和 Core500 图像；需补拆解样本 |
| Cities | L0+L1 | HTML+PDF | 43 | 6 | 有 A1 与 Core500；当前脚本需对 Elsevier 路线重测 |
| Urban Climate | L0+L1 | ScienceDirect 自动化异常 | 52 | 9 | 资产与拆解多，但自动化采集仍需反校验方案 |
| Sustainable Cities and Society | L0+L1 | ScienceDirect 自动化异常 | 55 | 6 | 资产与拆解多，但自动化采集仍需反校验方案 |
| Habitat International | L0+L1 | ScienceDirect 自动化异常 | 47 | 0 | Core500 图像强；缺 A1 拆解样本 |
| Nature Climate Change | L0+L1 | HTML+PDF | 22 | 7 | A1 与 Core500 都较成熟；需当前脚本 smoke test |
| Nature Sustainability | L0+L1 | HTML+PDF | 8 | 6 | A1 与 Core500 成熟；需当前脚本 smoke test |
| Global Environmental Change | L0+L1 | ScienceDirect 自动化异常 | 20 | 5 | 有 A1 与 Core500；自动化采集需重测 |
| Environmental Research Letters | L0+L1 | HTML+PDF | 39 | 2 | OA/IOP 路线较可用；图像二进制仍有历史不稳定记录 |
| Earth's Future | L0+L1 | HTML+PDF | 21 | 2 | AGU/Wiley 路线有图像闭合；需当前脚本 smoke test |
| Communications Earth & Environment | L0+L1 | HTML+PDF | 0 | 0 | 有 access 样本；缺 Core500/A1 样本 |
| Landscape and Urban Planning | L0+L1 | ScienceDirect 自动化异常 | 69 | 6 | Core500/A1 强；自动化采集需重测 |
| Remote Sensing of Environment | L0+L1 | ScienceDirect 自动化异常 | 20 | 1 | 有少量 A1 与 Core500；自动化采集需重测 |
| Land Use Policy | L0+L1 | ScienceDirect 自动化异常 | 42 | 4 | 有 A1 与 Core500；自动化采集需重测 |
| Building and Environment | L0+L1 | ScienceDirect 自动化异常 | 7 | 2 | 有 A1 与 Core500；自动化采集需重测 |
| Environmental Science & Technology | L0+L1 | HTML+PDF | 0 | 0 | 有 access 样本；缺 Core500/A1 样本 |
| Resources Conservation and Recycling | L0+L1 | ScienceDirect 自动化异常 | 0 | 0 | 库存/筛选有；当前缺图像与拆解样本 |
| Applied Energy | L0+L1 | HTML+PDF | 4 | 0 | 有 access 和 Core500；缺 A1 拆解样本 |
| Energy and Buildings | L0+L1 | HTML+PDF | 7 | 1 | 有 access/Core500/A1 少量样本；需当前脚本 smoke test |
| Geophysical Research Letters | L0+L1 | 未纳入 2026-05-18 access 批测 | 32 | 0 | 后加入第 26 本；库存、筛选、Core500 已进，仍需 access/A1 |

## 不能再混用的几个口径

1. `inventory collected` 只表示元数据进库，不表示可获取全文。
2. `Core500 downloaded` 只表示图像资产库闭合，不表示全文/PDF/拆解都完成。
3. A1 的历史 `PDF=Y` 只在 2026-06-15 之后的新链路里才有 `%PDF` 严格校验；旧值不能直接等价。
4. Edge 必须直连、不能走代理，否则 IP 授权可能降级成订阅预览。
5. ScienceDirect/Elsevier 的自动化失败不能简单写成无权限，真实问题更像自动化接管触发异常页或人机校验。
6. Nature Cities latest3 的成功证明 Nature Portfolio 路线可做，但不能自动外推到 Elsevier、Wiley、IOP、ACS、PNAS、Science。

## 当前风险点

1. `inventory_master_summary_2000_2026.csv` 与原始 inventory 目录口径不一致，需要重建汇总。
2. 部分原始 inventory JSON 文章正文里存在历史编码坏字符，严格 JSON 解析会失败；当前主题筛选 CSV 可用，但原始 JSON 应做清洗或头部/正文分层读取。
3. 最新文章发现目前对 Nature Cities 是官方列表直抓；还没有 26 本统一的 latest article discovery adapter。
4. Nature PDF 与 high-res figure fallback 已集成，其他 publisher 的 PDF/figure fallback 仍未逐一认证。
5. A1 拆解样本覆盖 15 本，仍有 11 本没有 A1 拆解样本。
6. `<PAPER_LIBRARY>` 历史资产与当前 `journal_access_lab/output` 可复现资产之间还需要建立映射审计。

## 下一步闸门建议

不要立刻宣称全期刊自动化，而是做一轮非 Nature 路线的 `Journal Smoke Test`。Nature Portfolio 路线已经由 Nature Cities latest3 验证过，后续暂不占 smoke test 名额。

1. 每本期刊选 1 篇近两年文章，优先选 OA 或当前机构可访问样本。
2. 用直连 Edge，不走代理。
3. 对每篇只验证五件事：
   - 能否进入正常文章页。
   - 是否能得到全文 HTML。
   - 是否能得到 `%PDF` 真 PDF。
   - 是否能得到最高分辨率主图。
   - 是否能生成最小结构化拆解包。
4. 按 publisher family 分批跑：
   - Elsevier / ScienceDirect / Cell Press
   - AGU / Wiley
   - IOP
   - ACS
   - PNAS / Science
5. 每跑完一批，更新本报告的矩阵，不直接改写成“全通”。

通过标准建议：

- `L5-ready`：同刊至少 1 篇当前脚本端到端通过，且 PDF 是 `%PDF` 真文件，figure 是最高分辨率原图。
- `L4-ready`：有历史 A1 拆解，但当前脚本尚未复现。
- `L3-ready`：Core500 图像闭合，但全文/PDF/拆解未认证。
- `L2-only`：只有 access 样本。
- `L1-only`：只有 inventory/selection。

## 当前可推进的最小下一步

先不要全量跑 26 本。Nature 系列暂时跳过，建议下一步只做 7 本非 Nature 代表性 smoke test：

1. `Environmental Research Letters`：验证 IOP OA 路线。
2. `Earth's Future`：验证 AGU/Wiley OA 路线。
3. `Geophysical Research Letters`：验证新加入第 26 本的 AGU/Wiley 路线。
4. `Cities`：验证 Elsevier/ScienceDirect 自动化挑战是否已经可处理。
5. `One Earth`：验证 Cell Press / Elsevier 路线，并补 PDF 可达性。
6. `Environmental Science & Technology`：验证 ACS 路线。
7. `PNAS` 或 `Science`：验证综合顶刊非 Nature 路线。

这 7 本通过后，再扩大到其他 Elsevier 子刊和剩余非 Nature 期刊会更稳。

## 2026-06-15 非 Nature 出版商基线

新增测试清单：

- `journal_access_lab/manifests/publisher_smoke_non_nature_2026-06-15.json`
- `journal_access_lab/config_non_nature_direct_edge_9335.json`
- 输出目录：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/`

本轮只验证现有主采集脚本的基线能力，不把失败直接写成期刊不可用。

### HTML / 页面快照

`Acquire-PaperPackage.ps1` 在直连 Edge CDP `9335` 下的结果：

| Platform | Journal | HTML | Image candidates | Challenge | 结论 |
|---|---|---:|---:|---:|---|
| IOP | Environmental Research Letters | Y | 1 | Y | 当前样本被 Radware Bot Manager Captcha 拦截 |
| AGU/Wiley | Earth's Future | Y | 110 | N | 正文 HTML 可获取 |
| AGU/Wiley | Geophysical Research Letters | Y | 20 | N | 正文 HTML 可获取，新加入第 26 本可进入页面 |
| Elsevier/ScienceDirect | Cities | Y | 25 | N | 正文 HTML 可获取，未触发旧的 ScienceDirect 异常页 |
| Cell Press/Elsevier | One Earth | Y | 8 | N | 正文 HTML 可获取 |
| ACS | Environmental Science & Technology | Y | 46 | N | 正文 HTML 可获取 |
| AAAS | Science | Y | 31 | N | 正文 HTML 可获取 |
| PNAS | PNAS | Y | 17 | N | 正文 HTML 可获取 |

关键更新：

- 非 Nature 的 7/8 个样本已经可以通过直连 Edge 拿到非挑战正文 HTML。
- ERL/IOP 当前样本返回 `Radware Bot Manager Captcha`，需要单独处理或换当前人工已打开的 Edge 会话。
- 这轮显示 Elsevier/ScienceDirect 并非总是无法自动打开；至少 `Cities` 和 `One Earth` 样本可得到正文 HTML。

### PDF fallback

新增脚本：

- `journal_access_lab/scripts/Download-PublisherPdfsViaEdgeViewer.mjs`

脚本目的：

- 作为 Nature PDF fallback 的通用化试验版。
- 按出版商推断 PDF URL：
  - `/doi/pdf/...`
  - `/doi/epdf/...`
  - ScienceDirect `/pdfft`
  - ACS `/doi/pdf/...`
- 通过 Edge CDP 保存真 PDF，并以 `%PDF` header 验证。

已通过：

| Platform | Journal | PDF result |
|---|---|---|
| PNAS | PNAS | `pnas_global_urban_population_extreme_heat.script.pdf`, `%PDF-1.4`, 1,494,394 bytes |

待继续：

- AGU/Wiley 的 PDF reader / epdf 路线会拖住通用脚本，需要单独的 Wiley fallback。
- ScienceDirect/Cell 的 `pdfft` 路线还未单篇完成 PDF 验证。
- ACS 的 PDF 路线还未单篇完成 PDF 验证。
- Science/AAAS 的 PDF 路线还未单篇完成 PDF 验证。
- ERL/IOP 需先解决 Radware 页面，再谈 PDF。

### 当前判断

Nature 已解决后，非 Nature 的路线优先级应调整为：

1. PNAS：HTML + PDF 已有可行路径，下一步补最高分辨率图片。
2. Elsevier/ScienceDirect + Cell Press：HTML 已通，下一步攻 `pdfft` PDF 和高清 figure。
3. AGU/Wiley：HTML 已通，历史 Core500 figure 已通，下一步专门攻 Wiley PDF。
4. ACS：HTML 已通，下一步攻 ACS PDF 和 figure。
5. Science/AAAS：HTML 已通，下一步攻 AAAS PDF 和 figure。
6. IOP/ERL：当前样本被 Radware 拦截，优先解决访问会话或换已授权/已打开样本。

## 2026-06-15 ScienceDirect / Elsevier 增量验证

新增脚本：

- `journal_access_lab/scripts/Download-ScienceDirectPdfViaEdgeCdp.mjs`
- `journal_access_lab/scripts/Download-ScienceDirectImagesFromManifest.mjs`

本轮样本：

| Platform | Journal | Article | HTML | PDF | High-res figures | 当前判断 |
|---|---|---|---:|---:|---:|---|
| Elsevier / ScienceDirect | Cities | `Cool planning: How urban planning can mainstream responses to climate change` | Y | Y, `%PDF-1.7`, 14 pages, 2,573,404 bytes | 11/11 `_lrg.jpg` | 五项闸门通过：HTML + PDF + high-res figures + 最小拆解 |
| Cell Press / Elsevier | One Earth | `Regional warming from urbanization is disproportionate to urban expansion rate` | Y, preview/full metadata | N/A | 可见图像候选 | 页面显示 `articleEntitlement.entitled=false`、`entitlementReason=unsubscribed`，不能作为 PDF 自动化失败判据 |

关键技术结论：

1. ScienceDirect 的 `pdfft` 会先经过 Cloudflare / ScienceDirect 会话校验，再生成短时 `pdf.sciencedirectassets.com/.../main.pdf` 签名资源。
2. 直接用 Node/PowerShell 抓 signed URL 会返回 `text/html`，不是 PDF；不能脱离 Edge 会话下载。
3. 在 Edge CDP 内对 `pdf.sciencedirectassets.com` 使用 `Fetch` response-stage 拦截，可以在 PDF viewer 接管前拿到真实 PDF 二进制。
4. Cities 样本的主图高分辨率候选为 `ars.els-cdn.com/content/image/..._lrg.jpg`，已落盘 11 张并核验 JPG 头与宽高，确认不是 `.sml` 缩略图或页面截图。
5. 2026-06-15 21:24 复测确认：`Download-ScienceDirectPdfViaEdgeCdp.mjs` 可在 3 秒内复现 Cities PDF；通用 `Download-PublisherPdfsViaEdgeViewer.mjs` 对 ScienceDirect 会卡在 download 或拿到 `<!doctype` HTML，因此 ScienceDirect 应走专用 CDP Fetch 分支。

证据文件：

- PDF summary: `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/sciencedirect_pdf_download_summary_1781529862418.json`
- PDF: `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/cities_cool_planning_mainstream_climate_change.script.pdf`
- PDF content validation: `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/pdf_validation.json`
- Page 1 render check: `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/page1_render.png`
- High-res figure manifest: `journal_access_lab/output/publisher_smoke_non_nature_2026-06-15_raw_figures/2021/Cities/cities_cool_planning_mainstream_climate_change/download_manifest.json`
- Minimal deconstruction: `08_Case_Deconstruction/publisher_smoke_non_nature_2026-06-15/2021_Cities_cool_planning_mainstream_climate_change.md`

因此 Elsevier / ScienceDirect 路线现在可以写成：

> 对机构已授权的 ScienceDirect 文章，HTML + `%PDF` + `_lrg` 高分辨率主图已经有可复测单篇闭环；仍需扩展到其它 Elsevier 子刊样本，Cell Press 需要重新选择一篇当前机构有 PDF 权限的样本，不能用本轮 One Earth unsubscribed 样本判定路线失败。
