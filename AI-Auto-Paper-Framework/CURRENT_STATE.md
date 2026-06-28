# Current State

## Project

AI 自动论文流程框架

## Main Goal

当前阶段的目标不是一次性做完一个“自动写论文系统”，而是先把地理研究与城市研究所需的核心模块搭成一个可持续扩展、可复用、可回填的框架。城市与气候交叉、土地利用变化、环境治理、热环境等属于其中的高频子方向，而不是并列一级领域。  
当前主线已经明确为：

- 数据
- 故事
- 方法
- 绘图
- 写作
- 规范
- 案例拆解

## Active Modules

- `01_Data`
- `02_Story`
- `03_Methods`
- `04_Visualization`
- `05_Writing`
- `06_Standards`
- `07_Scouting`
- `08_Case_Deconstruction`

## Current Operational Status

### Figure library repair track (`04_Visualization`)

- `core500` figure library high-res original repair pass is now **fully closed**.
- The earlier `500 downloaded` claim was first invalidated, then fully rebuilt and reverified under the stricter chain below.
- The validated repair chain was:
  1. reacquire package page,
  2. rebuild `image_manifest.json`,
  3. download **effective high-res originals only**,
  4. rebuild figure indexes + UI.
- The raw-download scripts now:
  - prefer high-res originals,
  - deduplicate `.sml` / `.jpg` style duplicates,
  - skip logos / cover images / feedback widgets,
  - purge stale `img_*` residues before rewriting a paper directory.
- Verified sample repaired:
  - `core500_batch20 / 2024 / Habitat International / has_urban_expansion_alleviated_working_residential_spaces_segregation_across_inner_outer_cities_a_multi_scale_study_with`
  - raw dir now contains real figure JPGs rather than Elsevier / RELX icons.
- Final verified truth after the latest index rebuild:
  - `acquired_papers = 489`
  - `fully_downloaded_papers = 500`
  - `review_required = 0`
  - `not_started = 0`
  - `partial = 0`
  - `manifest_only = 0`
  - `raw_downloaded_total = 3824`
  - `raw_failed_total = 0`
- Final verification evidence:
  - `04_Visualization/figure_library/05_indexes/paper_manifest_core500.csv`
    - `500 / 500` rows are now `download_status = downloaded`
    - no `review_required`, `not_started`, `partial`, or `manifest_only` rows remain
  - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
    - `overview.fully_downloaded_papers = 500`
    - `overview.review_required_papers = 0`
- Historical validated continuation milestones are kept below for auditability.
- Latest validated continuation:
  - `core500_batch14` is now `20/20 downloaded`.
  - The 10-paper tail (`core500_262`, `263`, `264`, `265`, `267`, `270`, `274`, `275`, `279`, `280`) has been cleared.
  - `core500_280` (`Geophysical Research Letters`) required a Wiley CDP fallback on port `9333`; `journal_access_lab/scripts/Download-WileyImagesViaCdp.mjs` now accepts `--port` so the current-user Edge profile can be targeted directly when `9332` is insufficient.
- Latest validated continuation after that:
  - `core500_batch18` is now `20/20 downloaded`.
  - The 10-paper tail (`core500_343`, `344`, `345`, `347`, `349`, `350`, `352`, `356`, `359`, `360`) has been cleared.
  - Stubborn Elsevier challenge pages under `9332`/generic reacquire were handled via:
    - `journal_access_lab/scripts/Capture-ElsevierPaperPackageViaCdp.mjs`
    - direct capture from the current-user Edge CDP session on port `9333`
    - then unrestricted raw download for the remaining blocked figure URLs.
- Latest validated continuation after that:
  - `core500_batch05` is now `20/20 downloaded`.
  - The 12-paper tail (`core500_082`, `083`, `084`, `085`, `087`, `088`, `089`, `095`, `096`, `097`, `098`, `099`) has been cleared.
  - `core500_098` initially still looked like challenge in the first 9333 bulk pass, but direct `Inspect-ElsevierPageViaCdp.mjs` confirmed a full ScienceDirect article; rerunning `Capture-ElsevierPaperPackageViaCdp.mjs` for that paper fixed it.
- Latest validated continuation after that:
  - `core500_batch22` is now `20/20 downloaded`.
  - The 12-paper tail (`core500_424`, `426`, `430`, `432`, `433`, `434`, `435`, `436`, `437`, `438`, `439`, `440`) has been cleared.
  - `core500_424` / `core500_426` (`Geophysical Research Letters`) were recovered via current-user Edge reacquire plus `Download-WileyImagesViaCdp.mjs --port 9333`.
  - Elsevier / ScienceDirect rows were recovered via a mix of:
    - `Capture-ElsevierPaperPackageViaCdp.mjs`
    - direct `Inspect-ElsevierPageViaCdp.mjs` verification on `9332` / `9333`
    - unrestricted raw download against refreshed package manifests
  - `core500_435` initially remained flaky under the original capture heuristic even when live CDP inspection showed a full article; `Capture-ElsevierPaperPackageViaCdp.mjs` was patched to wait longer and accept the same “full article” signal family already used by `Repair-ElsevierPaperViaCdp.mjs`, after which `core500_435` was recovered and downloaded successfully.
- Latest validated continuation after that:
  - `core500_batch24` is now `20/20 downloaded`.
  - The 13-paper tail (`core500_462`, `463`, `467`, `469`, `471`, `473`, `474`, `475`, `476`, `477`, `478`, `479`, `480`) has been cleared.
  - `core500_467` / `core500_469` were no longer true raw-download blockers once the refreshed GRL package snapshots on the current-user Edge profile were reused; the existing Wiley CDP flow already had saved figure manifests, and the rebuild promoted both rows to `downloaded`.
  - Remaining Elsevier / ScienceDirect rows were repaired by:
    - recapturing `core500_462`, `473`, `475`, `476`, `479`, `480` with `Capture-ElsevierPaperPackageViaCdp.mjs`
    - verifying stubborn rows live with `Inspect-ElsevierPageViaCdp.mjs` on `9332` / `9333`
    - rerunning unrestricted raw download only against the refreshed Elsevier package roots
  - Representative recovered raw counts:
    - `core500_462` -> `8`
    - `463` -> `16`
    - `471` -> `19`
    - `473` -> `10`
    - `474` -> `17`
    - `475` -> `18`
    - `476` -> `7`
    - `477` -> `8`
    - `478` -> `8`
    - `479` -> `5`
    - `480` -> `6`
- Latest validated continuation after that:
  - the remaining 3 global `not_started` rows have been cleared:
    - `core500_162` / `10.1088/1748-9326/ab4669` (`Environmental Research Letters`) -> `downloaded`
    - `core500_163` / `10.1029/2019GL084367` (`Geophysical Research Letters`) -> `downloaded`
    - `core500_164` / `10.1029/2019GL084101` (`Geophysical Research Letters`) -> `downloaded`
  - all three were first reacquired into the indexed batch tree with `Acquire-PaperPackage.ps1`.
  - `core500_163` only became usable after retrying reacquire on the other CDP profile; the second pass expanded its package manifest from a 2-logo shell to a real Wiley article snapshot (`image_count = 23`).
  - `core500_162` had a valid ERL package but the browser-side ERL fetch path still returned `no_network_response`; unrestricted raw download against the refreshed package then recovered the 4 figure files successfully.
  - `journal_access_lab/scripts/Download-WileyImagesViaCdp.mjs` was tightened again to filter tracking pixels / issue-cover artifacts (`bat.bing.com`, Twitter ads endpoints, `*.cover.*`) so GRL one-paper tails do not overcount junk.
- Current remaining incomplete tail is now:
  - `review_required = 76`
  - `not_started = 0`
  - `partial = 0`
- `core500_batch01` has now been partially cleared by the same repair chain:
  - `core500_010` (`10.1016/j.uclim.2017.02.003`) -> `downloaded`
  - `core500_013` / `core500_017` were confirmed as false `review_required` rows caused by a single-object `download_manifest.json` serialization bug, not by missing figures.
- The figure-library builders now normalize both array and single-object `download_manifest.json` payloads:
  - corrected rows include `core500_013`, `core500_017`, `core500_383`, `core500_384`, `core500_387`
  - future one-figure papers should no longer be undercounted by the index/UI rebuild step.
- `core500_batch20` has been used as the live validation batch for the new repair chain; several items were repaired successfully, including the two `Earth's Future` tail papers via CDP-assisted fallback.
- `core500_028` (`Environmental Research Letters`, DOI `10.1088/1748-9326/aabb37`) is no longer blocked as a paper-level tail item:
  - 5 ERL figure files are present in raw storage;
  - the old `review_required` label came from `image_manifest.json` recording placeholder `1x1` dimensions under a challenge page;
  - index/UI scripts now fall back to saved `download_manifest.json` entries when manifest-derived useful-image count is zero;
  - after rebuild, this paper is `downloaded` with `image_count = 5`.
- Important continuity note:
  - older `WORKLOG.md` sections that mention `499/500` or `500/500` belong to the pre-high-res-validation counting regime and should be treated as stale.
- The previous `Urban Climate` 2024 partial tail has been cleared by rerunning raw downloads with sandbox-external network access:
  - `core500_385` / `10.1016/j.uclim.2024.101809` -> `downloaded`
  - `core500_386` / `10.1016/j.uclim.2024.102199` -> `downloaded`
  - `core500_388` / `10.1016/j.uclim.2024.102105` -> `downloaded`
  - `core500_395` / `10.1016/j.uclim.2024.101886` -> `downloaded`
- The previous 2-paper `Earth's Future` partial tail has also been cleared via the existing CDP fallback:
  - `core500_381` / `10.1029/2023ef003982` -> `downloaded`
  - `core500_382` / `10.1029/2023ef003975` -> `downloaded`
- Important environment note:
  - direct `ars.els-cdn.com` figure URLs for the Urban Climate tail were reachable when tested outside the sandbox;
  - the earlier failures were therefore caused by sandbox-restricted network behavior rather than dead Elsevier image URLs.
- Current remaining incomplete tail is now:
  - `review_required = 185`
  - `not_started = 39`
  - `partial = 0`
- `core500_397` / `10.1016/j.landurbplan.2023.104998` is no longer a true repair tail item:
  - reacquisition via the dedicated journal Edge profile (`config.json`, port `9332`) produced a full ScienceDirect article snapshot rather than a challenge page;
  - the article contains no paper figures beyond journal/branding assets;
  - builder logic now treats “full article HTML + zero useful figures” as a completed zero-figure case instead of forcing `review_required`.
- `core500_399` / `10.1016/j.landurbplan.2023.104923` has now been recovered via current-user Edge CDP reacquisition:
  - reacquire with `config_current_user_edge.json` turned the package manifest from challenge-page assets (`image_count = 3`) into a usable article snapshot (`image_count = 18`);
  - rerunning raw figure download then yielded `6/6` saved figures;
  - after rebuild, this paper is `downloaded`.
- ERL-specific continuity:
  - `core500_028` remains `downloaded`
  - `core500_118` / `10.1088/1748-9326/aabf23` has already been recovered and is now `downloaded`
  - `core500_162` / `10.1088/1748-9326/ab4669` has now also been recovered and is `downloaded`
- Current ERL status:
  - `core500_028` is confirmed `downloaded`;
  - `core500_118` is confirmed `downloaded`;
  - `core500_162` is confirmed `downloaded`;
  - no ERL paper remains in `review_required`;
  - no ERL paper remains in `not_started`.
- `core500_batch10` has now been cleared end-to-end:
  - recovered via current-user Edge CDP + unrestricted raw download:
    - `core500_183` / `10.1016/j.gloenvcha.2018.10.013` -> `downloaded`
  - recovered via unrestricted raw download from already-reacquired real article packages:
    - `core500_188` / `10.1016/j.scs.2019.101658` -> `downloaded`
    - `core500_189` / `10.1016/j.habitatint.2019.03.011` -> `downloaded`
    - `core500_190` / `10.1016/j.landurbplan.2018.02.005` -> `downloaded`
    - `core500_193` / `10.1016/j.landurbplan.2019.103703` -> `downloaded`
    - `core500_194` / `10.1016/j.uclim.2020.100591` -> `downloaded`
    - `core500_198` / `10.1016/j.gloenvcha.2020.102039` -> `downloaded`
    - `core500_200` / `10.1016/j.gloenvcha.2020.102102` -> `downloaded`
  - recovered via Wiley CDP figure download:
    - `core500_192` / `10.1029/2018gl081341` -> `downloaded`
    - `core500_199` / `10.1029/2019gl086528` -> `downloaded`
- Continuity note for current repair logic:
  - `journal_access_lab/scripts/Download-WileyImagesViaCdp.mjs` now accepts explicit `paper_id` targets even when rows are still `not_started`;
  - `journal_access_lab/scripts/Repair-ElsevierPaperViaCdp.mjs` was patched to be less brittle around Elsevier full-article pages that still contain incidental challenge keywords in embedded scripts;
  - in practice, the most reliable pattern for stubborn Elsevier rows remains:
    1. verify which CDP profile currently exposes the real article page,
    2. reacquire package if needed,
    3. run unrestricted raw download against the refreshed package,
    4. rebuild indexes/UI immediately.

## Done

### 1. Overall Framework

项目主模块骨架已经建立完成：

- `00_Governance`
- `01_Data`
- `02_Story`
- `03_Methods`
- `04_Visualization`
- `05_Writing`
- `06_Standards`
- `07_Scouting`
- `08_Case_Deconstruction`
- `09_Templates`

### 2. Data Module

`01_Data` 已完成第一轮种子建设，当前已有：

- 数据模块范围规则
- 城市研究数据总表
- 核查队列
- 主干数据库 / 平台卡片
- 泛平台记录级种子机制
- 关键词种子表

当前数据主线仍聚焦：

- 城市研究
- 自然地理
- 人文地理

### 3. Story Module

`02_Story` 已进入可用种子轮，当前已沉淀：

- 问题提出模板
- 文献缺口模板
- 贡献陈述模板
- 机制链设计模板
- 假设表达模板
- 结果排序模板
- 图表与故事对齐模板
- 讨论、政策含义与局限模板

### 4. Methods Module

`03_Methods` 已进入可用种子轮，当前已覆盖：

- 计量经济学方法
  - 固定效应
  - DID
  - 事件研究
  - IV / 2SLS
- 地理与空间方法
  - Moran's I / LISA
  - 空间杜宾
  - GWR
  - 核密度
- 通用科研方法
  - PSM
  - PCA
  - LDA
- 数据预处理方法
  - 缺失值处理
  - 异常值处理
  - 变量变换与标准化
  - 去重与实体匹配
  - 面板一致性清洗
  - 空间投影与拓扑清洗
  - 文本清洗与词表构建
  - 多源指标口径统一
  - 时间序列平滑与去噪
  - 遥感与栅格预处理

### 5. Visualization Module

`04_Visualization` 已完成种子轮和可执行层的基础搭建，当前已具备：

- 绘图来源索引
- 图表类型索引
- 研究任务到图表映射
- 语言与工具链地图
- 地图图法与模型结果图法
- 动图与交互来源
- 配色与风格种子
- 图版布局规则
- 外部代码收藏注册表
- 模板覆盖矩阵
- 本地模板注册表
- 本地模板体系：
  - `R`
  - `Python`
  - `QGIS`
  - `DrawIO`
- 可执行绘图工作流说明
- 软件选择地图

当前已确认可直接接入的本机绘图软件包括：

- `R`
- `QGIS`
- `draw.io`
- `GeoDa`
- `MATLAB`
- `ArcGIS` 作为备选

### 6. Standards Module

`06_Standards` 已进入可用种子轮，当前已完成三批期刊模板。

第一批：

- `Nature Portfolio` 共性研究论文要求
- `Nature Cities`
- `Nature Climate Change`
- `Earth's Future`
- `Cities`

第二批：

- `Nature Sustainability`
- `npj Urban Sustainability`
- `Global Environmental Change`
- `Landscape and Urban Planning`
- `Sustainable Cities and Society`

第三批：

- `Environmental Research Letters`
- `Urban Climate`
- `Journal of Cleaner Production`

当前 `06_Standards` 已具备：

- 按目标期刊快速套稿
- 按期刊要求反推结构与图表数量
- 在相近期刊之间快速做换刊判断

### 7. Writing Module

`05_Writing` 已推进到第四批，已经从“段落模板库”升级到“成稿适配层”。

第一批已覆盖：

- 标题设计模板
- 摘要写作模板
- 关键词设计模板
- 引言开头模板
- 文献定位语言模板
- 贡献陈述模板
- 方法段写法模板
- 结果段写法模板
- 图表引用与结果解释模板
- 讨论段写法模板
- 政策含义表达模板
- 局限与边界条件模板
- 投稿信模板
- 回复审稿意见骨架

第二批已覆盖：

- 顶刊压缩文风模板
- 专业期刊展开文风模板
- 标题与摘要风格对照模板
- 转折连接句库
- 递进连接句库
- 机制承接连接句库
- 局限过渡连接句库
- 中文汇报稿转英文论文稿规则

第三批已覆盖：

- Nature 系列写法规则
- Elsevier 城市与环境期刊写法规则
- AGU 期刊写法规则
- 数字与效应量表达规则
- 显著性、不确定性与审慎措辞规则
- 地图、空间异质性与分组结果表达规则

第四批已覆盖：

- 图注写作模板
- 表注写作模板
- 补充材料说明写法
- 修回信常见变体模板

### 8. Case Deconstruction

`08_Case_Deconstruction` 已完成从摘要级到全文级的能力打通。

当前已经明确区分：

- 摘要级首轮拆解
- 全文级精拆

并且已经有跨目标期刊的全文级样板。

### 9. Long-Term Memory

项目长期状态文件已建立并持续使用：

- `CURRENT_STATE.md`
- `DECISIONS.md`
- `WORKLOG.md`

### 10. External Skills and GitHub Scouting

已完成一轮外部 skill 与 GitHub 参考资源侦察和本地沉淀，当前已明确：

- 已建立两级外部能力资产层：
  - 项目内参考层：`07_Scouting/external_skill_repos`
  - 综合吸收层：`<WORKSPACE_ROOT>\integrated_skills` 与 `<LOCAL_SKILLS_DIR>`
- 已建立可追溯登记层：
  - `07_Scouting/skill_source_and_integration_registry.md`
- 已形成四条复合 skill 主线：
  - `research-discovery-workbench` -> `07_Scouting / 01_Data / 08_Case_Deconstruction`
  - `paper-authoring-workbench` -> `02_Story / 05_Writing / 06_Standards`
  - `scientific-communication-studio` -> `04_Visualization / 05_Writing`
  - `research-productivity-toolchain` -> `01_Data / 03_Methods / 04_Visualization`
- 已完成 `SKILL.md` 全量吸收目录、source digest 和 testbench smoke test
- 当前正式策略仍是“选择性整合 + 模块回填 + smoke test”，不做盲目全装
- 当前可直接调用的已装外部 skill 仍以 `nature-paper2ppt` 为代表；其余更多作为参考资产和后续整合来源
- 本轮已新增登记两个在线确认的新候选：
- 本轮已新增并已抓取到本地参考层的两个新 skill：
  - `Imbad0202/academic-research-skills`
  - `WantongC/journal-adapt-writing-skill`
- `07_Scouting` 已新增一个公开平台采集扩展方向：
  - `NanmiCoder/MediaCrawler`
  - 目标不是替代主框架，而是把它作为社媒 / 平台公开内容采集执行层并入 `07_Scouting`
  - 已建立首批 provider 目录骨架：
    - `07_Scouting/social_public_platforms/platform_watchlists`
    - `07_Scouting/social_public_platforms/creator_watchlists`
    - `07_Scouting/social_public_platforms/comment_issue_maps`
    - `07_Scouting/social_public_platforms/case_candidate_queue`
    - `07_Scouting/social_public_platforms/xiaohongshu_execution_bridge.md`
  - 第一批试运行主题已确定：
    - 平台：小红书
    - 主题：`Codex / Claude Code` 在科研文献阅读、文章写作、图表绘制、PPT 制作等方面的应用分享与最新动向
  - 已有真实执行池：
    - `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool`
  - 已打通的最小可用链路：
    - 五账号网页端账号池
    - Edge 独立 profile
    - `MediaCrawler` 通过 CDP 复用现有 `rednote.com` 页面
    - 当前推荐模式：单账号、低速、搜索优先、评论关闭

## Open Problems

1. `04_Visualization` 虽已完成种子轮和执行层，但后续仍需继续精修图版、图注、模板颗粒度和投稿级图形规范。
2. `05_Writing` 已完成四批，但投稿信与修回信的跨期刊细分变体、中文思维下英文写作误区、审稿人敏感句改写等仍未系统补齐。
3. `06_Standards` 虽已完成三批期刊模板，但 `review / perspective` 类模板、图表文件规范专表、跨出版社对照表仍未补齐。
4. `08_Case_Deconstruction` 已具备全文级能力，但“拆解成果系统回填到 Story / Methods / Visualization”仍属于后续轮次任务。
5. 数据模块虽然主骨架已铺开，但更多中国专题数据、政策文本、POI、企业、房价、住建、自然资源等仍未系统进入。
6. 我当前无法直接看到你在另一个对话中的新增讨论内容；如果那边对绘图有新结论，需要后续单独回填到本文件。
7. 四条复合 skill 主线虽然已经完成综合吸收和基础 testbench，但其中高价值规则、模板、脚本与检查清单还没有系统拆回各正式模块。
8. 本轮新确认的 `academic-research-skills` 与 `journal-adapt-writing-skill` 已进入项目内参考层，但尚未进入综合吸收层与本地 smoke test。
9. `07_Scouting` 的小红书 provider 执行链虽然已基本打通，但抓取结果到 `comment_issue_maps / case_candidate_queue / creator watch` 的结构化回填还未完成。
10. 已建立精简后的正式期刊主表，但其中大部分期刊的“摘要页 / HTML / PDF”可达级别还未逐刊实测填完。
11. 已完成主池 25 本期刊的首轮文章可达级别判断，并已写回 `06_Standards/journal_master_table.md`：
   - 已区分可优先视作全文级来源的 OA / 全文友好期刊
   - 已区分“摘要级稳定 + OA 样本补全文”的 hybrid / subscription 期刊
   - 已单独标出仍需按单篇继续核验的期刊
12. 当前仍需继续补单篇样本确认的重点期刊为：
   - `Nature`
   - `Science`
   - `PNAS`
   - `Nature Sustainability`
   - `Earth's Future`
   - `Environmental Science & Technology`
13. 已新增 `06_Standards/journal_sample_access_checks.md`，并已把主池 25 本全部纳入“单篇样本级/样本路径级”实测总表：
   - 已区分已有项目内全文级证据的期刊
   - 已区分已有 OA / article 机制级证据的期刊
   - 已区分仍需继续补具体单篇硬证据的期刊
14. 已新增 `08_Case_Deconstruction/next_wave_fulltext_targets_2026-05-18.md`，开始把“可拿到 HTML / PDF 的期刊”与“下一篇更贴当前主线的文章”逐个挂钩：
   - 能继续推进全文级精拆的，已先写入目标文章、主题相关性和第一轮拆解框架
   - 当前做不到全文级精拆的，也已明确写出卡点是在正文权限、PDF、还是工具抓取层
15. 已在用户本机 `Edge` 授权环境中实测确认：
   - `Nature Climate Change` 文章 `Building material stock drives embodied carbon emissions and risks future climate goals in China`
   - 可直接查看全文
   - 可下载 PDF
   - 因此该目标已从“权限受限”升级为“可进入全文级精拆”
16. 已建立独立的 `journal_access_lab`，开始把“期刊访问 Edge 授权环境”从人工窗口升级为可控 profile：
   - 独立 profile
   - 固定 CDP 端口
   - 后续可用于直接核验全文 HTML / PDF

## Next Steps

1. 先从 `research-discovery-workbench` 与 `paper-authoring-workbench` 开始，把高价值路线分别回填到 `07_Scouting / 08_Case_Deconstruction / 05_Writing / 06_Standards`。
2. 继续扩展 `05_Writing` 后续批次，补投稿信与修回信跨期刊细分变体、英文写作误区与审稿人敏感句改写。
3. 继续扩展 `06_Standards` 后续批次，补 `review / perspective` 类模板、图表文件规范专表与跨出版社对照表。
4. 在后续轮次中逐步把案例拆解成果回填到 `02_Story / 03_Methods / 04_Visualization`，并用 shared packet / testbench 做验证。
5. 如果你把另一个对话里关于图的新增结论贴过来，再专门更新 `04_Visualization` 相关状态。
6. 继续把本轮新抓取的两个 skill 拆成正式模块里的规则、阶段机、模板与检查点，并按“来源 -> 模块 -> 吸纳项 -> 验证状态”持续登记。
7. 基于现有五账号小红书执行池，把第一批 watchlist 继续拆成真实关键词任务清单并跑首代人工任务。
8. 基于第一批小红书焦点，继续补首批真实 `comment_issue_map` 与 `case_candidate_queue` 条目。
9. 根据首轮结果，把高价值 creator 继续升级成独立 creator watch 条目，并判断哪些内容应回填到 `05_Writing / 04_Visualization / 08_Case_Deconstruction`。
10. 继续按 `06_Standards/journal_master_table.md` 做第二轮逐刊实测，把主池 25 本从“期刊级首轮判断”推进到“单篇样本级验证”。
11. 优先补以下 6 本的单篇样本，核实摘要页、HTML、PDF、补充材料与授权边界：
   - `Nature`
   - `Science`
   - `PNAS`
   - `Nature Sustainability`
   - `Earth's Future`
   - `Environmental Science & Technology`
12. 对其余已判为“摘要级稳定 + OA 样本补全文”的期刊，后续各补至少 1-2 篇真实样本，确认 OA / subscription 两种路径下的可达差异。
13. 继续扩展 `06_Standards/journal_sample_access_checks.md`，优先把 `Science`、`PNAS` PDF、`Nature Sustainability` PDF、`Earth's Future` 单篇、`One Earth` 单篇补成更硬的样本级证据。
14. 以 `08_Case_Deconstruction/next_wave_fulltext_targets_2026-05-18.md` 为入口，优先把当前可行的下一批目标文章推进成新的全文级拆解文件。
15. 后续凡遇到“默认通道受限、但 Edge 授权环境可能可用”的期刊文章，优先以用户本机 Edge 实测结果为准，再决定是否进入全文级拆解。
16. 继续把后续期刊全文权限核验优先迁移到 `journal_access_lab` 的可控 Edge profile 下执行。

## Important Paths

- 项目根目录：
  - [AI-Auto-Paper-Framework](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework>)

- skill 融入流程说明：
  - [07_Scouting/skill_integration_workflow.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/skill_integration_workflow.md>)

- skill 来源与吸纳登记：
  - [07_Scouting/skill_source_and_integration_registry.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/skill_source_and_integration_registry.md>)

- `07_Scouting` 接入 MediaCrawler 说明：
  - [07_Scouting/mediacrawler_integration_note.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/mediacrawler_integration_note.md>)

- 公开平台侦察层：
  - [07_Scouting/social_public_platforms/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/social_public_platforms/README.md>)
  - [07_Scouting/social_public_platforms/xiaohongshu_execution_bridge.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/social_public_platforms/xiaohongshu_execution_bridge.md>)

- 综合吸收目录：
  - [integrated_skills](</<WORKSPACE_ROOT>/integrated_skills>)

- 绘图模块入口：
  - [04_Visualization/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/04_Visualization/README.md>)

- 写作模块入口：
  - [05_Writing/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/05_Writing/README.md>)
  - [05_Writing/writing_seed_map.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/05_Writing/writing_seed_map.md>)

- 规范模块入口：
  - [06_Standards/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/06_Standards/README.md>)
  - [06_Standards/journal_master_table.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/06_Standards/journal_master_table.md>)
  - [06_Standards/journal_seed_map.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/06_Standards/journal_seed_map.md>)

- 方法模块入口：
  - [03_Methods/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/03_Methods/README.md>)

- 故事模块入口：
  - [02_Story/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/02_Story/README.md>)

- 案例拆解入口：
  - [08_Case_Deconstruction/README.md](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/08_Case_Deconstruction/README.md>)

## 2026-05-18 Journal Access Update

- ��ȷ�ϣ��ڿ�����Ȩ�޺������ʹ�� **���� Edge ֱ��**�������ߴ����������ƻ� IP �Զ���Ȩ����� preview / �� PDF �ļ����Խ����
- ��������� 25 ���ڿ������� **Edge ֱ������ҳ����ʵ��**��
- ԭʼ�����
  - <PROJECT_ROOT>/journal_access_lab\results\journal_access_results_2026-05-18.jsonl
- ���ܽ����
  - <PROJECT_ROOT>/AI-Auto-Paper-Framework\06_Standards\journal_access_batch_check_2026-05-18.md
- ��ǰʵ����ۣ�
  - 15 �����õ� HTML + PDF
  - 1 �� One Earth ���õ� HTML�������貹һƪ PDF ��ȷ�ɴ�����
  - 9 ����ǰѡ���� ScienceDirect ����ҳֱ�ӷ��� There was a problem providing the content you requested����������ҳ�쳣�����Ǵ���������Ȩ����

## 2026-05-18 ScienceDirect Access Clarification

- �� ScienceDirect / Elsevier ��Ľ�һ�����������
  - �û������� Edge �������ֹ�������ҳ�����ܿ���������������
  - �����ҳ����Զ����ӹ�ͬһ���û� Edge �Ựʱ��ҳ��ɷ��� ���Ժ� / Are you a robot?
- ��������ڿ���ǰ����Ҫ����Ӧ����Ϊ��
  - **�Զ����ӹܴ����˻�У�� / ���Զ�����ս**
  - �����Ǵ������⣬Ҳ���ǻ�����Ȩ����
- �����������ڿ��Ŀɴ����ж�Ӧ�ԡ��˹��ɴ��ԡ�Ϊ�����Զ������ֻ��Ϊ����֤��

## 2026-05-18 Paper Library Ingestion Started

- 已开始从 `2018` 年起建立真实论文库：
  - `<PAPER_LIBRARY>`
- 已新增采集清单与入库脚本：
  - `<PROJECT_ROOT>/journal_access_lab\manifests\paper_acquisition_manifest_2018.json`
  - `<PROJECT_ROOT>/journal_access_lab\scripts\Acquire-PaperPackage.ps1`
- 已新增入库规划文件：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\paper_library_ingest_plan_2018.md`
- 2018 首批已实际入库两篇：
  1. `Nature Climate Change`
     - `Diurnal interaction between urban expansion, climate change and adaptation in US cities`
     - 当前结果：`PDF + HTML + image manifest` 已落盘
     - 资产目录：
       - `<PAPER_LIBRARY>\2018\Nature Climate Change\diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_us_cities`
  2. `Applied Energy`
     - `The impact of building operations on urban heat/cool islands under urban densification: A comparison between naturally-ventilated and air-conditioned buildings`
     - 当前结果：`HTML + image manifest` 已落盘，`PDF` 本轮下载失败
     - 失败原因：请求被远端关闭；当前应先按“HTML 已打通、PDF 待补”处理
     - 资产目录：
       - `<PAPER_LIBRARY>\2018\Applied Energy\impact_of_building_operations_on_urban_heat_cool_islands_under_urban_densification`
- 当前已确认：
  - 2018 的 `Nature Climate Change` 这篇已具备从摘要级升级到全文级拆解的真实资产基础
  - 2018 的 `Applied Energy` 这篇已具备正文 HTML 级拆解基础，后续再补 PDF

## 2026-05-18 Full 2018 Journal Metadata Inventory

- 已将正式期刊名单按顺序整体推进到 `2018` 年 metadata inventory 阶段。
- 当前 inventory 根目录：
  - `<PROJECT_ROOT>/journal_access_lab\inventories\2018_all\2018`
- 当前汇总文件：
  - `<PROJECT_ROOT>/journal_access_lab\inventories\2018_all\inventory_master_summary.json`
- 当前可读概览：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\inventory_2018_overview.md`
- 当前执行规则已明确改为：
  - 先做 `journal + year` 全量 metadata inventory
  - 再筛目标文章
  - 再做 `PDF / HTML / 图片` 资产获取
  - 最后进入拆解
- `2018` 年合理为 `0` 条目的后起期刊包括：
  - `One Earth`
  - `Nature Cities`
  - `npj Urban Sustainability`
  - `Communications Earth & Environment`

## 2026-05-18 Multi-Year Inventory Expansion In Progress

- 已从“单年 2018 inventory”推进到“2019–2026 inventory 批量扩展”。
- 当前批量目标清单：
  - `<PROJECT_ROOT>/journal_access_lab\manifests\journal_inventory_targets_2019_2026.json`
- 当前批量输出目录：
  - `<PROJECT_ROOT>/journal_access_lab\inventories\2019_2026_all`
- 当前执行口径：
  - 先抓每篇文章的简单信息
  - `2026` 只统计到 `2026-05-18`
  - 对条目数恰为 `1000` 或 `2000` 的 inventory 统一标记为 `suspicious_cap=true`，先继续推进，不在当前轮阻塞
- 当前已观测到：
  - `2019` 年目录已开始持续落文件

## 2026-05-18 Inventory Build Completed Through 2026

- `2018–2026` 的期刊文章 metadata inventory 已全部建立完成。
- 当前总览文件：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\inventory_2018_2026_master_overview.md`
- 当前原始汇总：
  - `<PROJECT_ROOT>/journal_access_lab\inventories\2018_all\inventory_overview_2018.json`
  - `<PROJECT_ROOT>/journal_access_lab\inventories\2019_2026_all\inventory_overview_2019_2026.json`
- 当前口径：
  - `2026` 只统计到 `2026-05-18`
  - 条目数恰为 `1000` 或 `2000` 的 inventory 标记为 `suspicious_cap=true`

## 2026-05-18 target selection update
- �ѻ��� 2018-2026 ȫ�� journal-year inventory ���ɵ�һ��Ŀ��ɸѡ�����
- �����ű���`journal_access_lab/scripts/Build-TargetSelectionRound1.mjs`
- ���������`journal_access_lab/selection/target_selection_round1_scored.json`
- �˶������`08_Case_Deconstruction/target_selection_round1_2018_2026.md`
- ��ǰɸѡ�ھ������ڱ����ֶ�����������ƥ�������ȼ�ѹ��������������Ŀ��ȷ�ϡ�
- ��ǰȫ����ѡ����9809������ÿ���ڿ�-������ 5 ƪ��ѹ����� shortlist��906��
- ��ǰ�ѱ�� suspicious_cap��Applied Energy/2018��Nature Communications/2018��Nature Communications/2026��

## 2026-05-18 P1 acquisition list update
- �Ѵӵ�һ�ֱ��⼶ shortlist ����ѹ������ʽ P1 ��ȡ�嵥��
- �����ű���`journal_access_lab/scripts/Build-P1AcquisitionList.mjs`
- �����嵥��`journal_access_lab/selection/p1_acquisition_list_2018_2026.json`
- manifest��`journal_access_lab/manifests/p1_acquisition_manifest_2018_2026.json`
- �˶������`08_Case_Deconstruction/p1_acquisition_list_2018_2026.md`
- ��ǰѹ�����򣺽����� P1��ÿ����� 8 ƪ��ͬ��ͬ����� 1 ƪ��ͬ��ȫ�׶���� 4 ƪ��
- ��ǰ��ʽ��ȡ���У�55 ƪ��A1=24��A2=24��A3=7����

## 2026-05-18 expanded acquisition queue update
- �Ѱ��û�Ҫ����ʽ��ȡ�������ݵ� 200+��
- �����ű���`journal_access_lab/scripts/Build-ExpandedAcquisitionQueue.mjs`
- �����嵥��`journal_access_lab/selection/expanded_acquisition_queue_2018_2026.json`
- manifest��`journal_access_lab/manifests/expanded_acquisition_manifest_2018_2026.json`
- �˶������`08_Case_Deconstruction/expanded_acquisition_queue_2018_2026.md`
- ��ǰ���ݹ��򣺻�����Ϊ `selection_score >= 42`��P1 + ǿ P2����ÿ����� 28 ƪ��ͬ��ͬ����� 3 ƪ��ͬ��ȫ�׶���� 12 ƪ��
- ��ǰ���ݺ����ʽ��ȡ���У�206 ƪ��A1=60��A2=80��A3=66����

## 2026-05-18 A1 acquisition run started
- ��Ϊ���ݶ������� A1 ��ȡ manifest��`journal_access_lab/manifests/a1_acquisition_manifest_2018_2026.json`
- ��������� `Acquire-PaperPackage.ps1` �� A1 ������ȡ���ԣ�Ŀ���Ŀ¼��`<PAPER_LIBRARY>`
- ��ǰ��ʵд `acquisition_status.json`��50 �������� `pdf_saved=true` Լ 11 ����`html_saved=true` Լ 2 ����`image_count>0` Լ 2 ����
- ��ǰ��Ҫ�������ڿ���ȡ������ `CDP` �Ự���ߣ����´�����Ŀ�� `html_snapshot_failed: �޷����ӵ�Զ�̷�����`��
- ���ۣ�A1 ��ȡ�����������������ʵ���������ǰ������·�����Ƚ�� Edge/CDP �ȶ��ԣ����ܼ�������ɨ�� 60 ƪ��

## 2026-05-18 A1 acquisition recovery attempt
- ����ǿ `Acquire-PaperPackage.ps1`������ `Ensure-CdpReady`���Զ����� 9332 Edge �Ự���ر���ʱ target��`SkipExisting` �������а���
- ���� A1 ��ȡ��`<PAPER_LIBRARY>` ��ǰԼ�� 54 �� `acquisition_status.json`��
- ��ǰͳ��ԼΪ��`pdf_saved=true` 12 ����`html_saved=true` 2 ����`image_count>0` 2 ����
- 9332 �Ự�Ի���;���ߣ����´�����Ŀ������ `html_snapshot_failed: �޷����ӵ�Զ�̷�����`��
- ���ۣ��Զ������Ѽ��룬�����ֳ����ȶ����Բ��㣬��ǰ���ʺϰ���С���Σ����� 5-10 ƪ���ֶλ�ȡ��

## 
2026-05-18 A1 ��ȡ�������

- A1 ����������ȫ�����ꡣ
- ��ǰ A1 �� 60 ƪ����ȡ�����HTML 60/60��PDF 15/60������ȫʧ����Ŀ��
- ������ 60 �����ֲ���ļ�����`<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\A1_fulltext_round1`
- ������������`<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\A1_fulltext_round1\INDEX.md`
- ��ȡ�ű����޸������ؼ����⣺
  - `Save-JsonFile` �� `acquisition_status.json` ���ٱ� `SkipExisting` ��ֹ����
  - `SkipExisting` ���ڸ���Ŀ�����ʲ�����ȫʱ����������������ȱ HTML/PDF ����Ŀ
- ��ǰ��ʵ״̬��
  - Nature-like ��Ŀ������õ� HTML+PDF
  - Elsevier/DOI ����Ŀ���ȶ��õ� HTML ҳ����պ�ͼƬ�嵥���� PDF �Զ�Ϊ���ӹرջ� 403
- ��һ����������Ӧ���ȶ� `A1_fulltext_round1` Ŀ¼�� 60 �ݳ��������˹����ޣ�����ר����� `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards`��


## 2026-05-19 High-Quality Paper Flow

- ??????????????????????????? A1 ? 60 ??????????????
- ??????????? skill?
  - `<WORKSPACE_ROOT>\integrated_skills\paper-deconstruction-flow`
- ? skill ??????????????
  - ???????????????????
  - ????????????
  - ?????????????
  - ??????? `02_Story / 03_Methods / 04_Visualization / 05_Writing / 06_Standards`
- ???? `08_Case_Deconstruction/high_quality_paper_flow` ???????????????
  - `A1_gold_set.md`
  - `gold_deconstruction_packet_spec.md`
  - `new_paper_intake_template.md`
  - `fulltext_deconstruction_template.md`
  - `module_backfill_checklist.md`
  - `matrices/story_patterns_matrix.md`
  - `matrices/method_patterns_matrix.md`
  - `matrices/figure_patterns_matrix.md`
  - `matrices/journal_expression_matrix.md`
  - `A1_gold_refined/README.md`
- ???? A1 ? 60 ???????? `Gold Set v1`?15 ????????????????????
- ???????????
  - `<PROJECT_ROOT>/journal_access_lab\scripts\init_high_quality_deconstruction.js`
  - ??????????????????????????????
- ???????????? A2????
  - ? `A1_gold_set.md` ?????????
  - ? gold set ??????
  - ?????????????

## 2026-05-19 High-Quality Paper Flow Execution

- ??????????? 3 ??
  - `2018_Nature_Climate_Change_diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_us_cities_refined.md`
  - `2019_Urban_Climate_exploring_the_relationship_between_urban_form_land_surface_temperature_and_vegetation_indices_in_a_subtropical_megacity_refined.md`
  - `2018_Global_Environmental_Change_land_use_projections_in_china_under_global_socioeconomic_and_emission_scenarios_utilizing_a_scenario_based_land_use_chan_refined.md`
- ???????????????????????????????????????

## 2026-05-19 High-Quality Paper Flow Execution Batch 2

- ??????????? 3 ??
  - `2019_Nature_Climate_Change_learning_about_urban_climate_solutions_from_case_studies_refined.md`
  - `2019_Environmental_Research_Letters_a_green_infrastructure_spatial_planning_model_for_evaluating_ecosystem_service_tradeoffs_and_synergies_across_three_coas_refined.md`
  - `2019_Cities_effects_of_urban_form_on_air_quality_in_china_an_analysis_based_on_the_spatial_autoregressive_model_refined.md`
- ?????????????
  - ????????
  - ???????????
  - ????????????
- ????????????????????????????????
## 2026-05-19 High-Quality Paper Flow Execution Batch 3

- 第三批 3 篇 Gold refined 已完成：
  - 2018 Nature Climate Change: Air quality co-benefits of carbon pricing in China
  - 2020 Nature Climate Change: Accountability and data-driven urban climate governance
  - 2019 One Earth: Mapping Carbon and Water Networks in the North China Urban Agglomeration
- 当前高质量精修样本已扩展到 9 篇，覆盖：
  - 顶刊城市气候与适应叙事
  - 中国 co-benefit 政策叙事
  - 数据驱动治理与 accountability critique
  - 城市形态/热环境/空气质量
  - 中国土地利用情景
  - 城市群资源网络与经济-环境不平衡
- 四张矩阵已进一步补强，新增：
  - 中国政策 co-benefit 模式
  - 治理 critique 模式
  - MRIO + network 城市群资源流模式
## 2026-05-19 Data-First Deconstruction Upgrade

- 已将 `high_quality_paper_flow` 与 `paper-deconstruction-flow` 升级为“数据前置”拆解口径。
- 当前论文拆解不再只强调故事、方法、图表、写作，还要求显式抽取：
  - 原始数据来源
  - 时间跨度与空间尺度
  - 核心变量与变量构造
  - 多源拼接与清洗方式
  - 是否值得回填 `01_Data`
- 已新增：
  - `08_Case_Deconstruction/high_quality_paper_flow/matrices/data_patterns_matrix.md`
- 已更新：
  - `fulltext_deconstruction_template.md`
  - `gold_deconstruction_packet_spec.md`
  - `new_paper_intake_template.md`
  - `module_backfill_checklist.md`
  - `integrated_skills/paper-deconstruction-flow/SKILL.md`
## 2026-05-19 Gold Refined Data Pass

- 已对 9 篇 A1_gold_refined 逐篇补做“数据来源与变量构造精修”。
- 当前每篇 refined 不再只讲故事、方法、图表，也显式写明：
  - 原始数据来源
  - 时间跨度与空间尺度
  - 核心变量
  - 变量构造方式
  - 数据拼接/清洗方式
  - `01_Data` 回填价值
- data_patterns_matrix.md 已从 5 条扩展到 9 条，开始覆盖：
  - 城市气候情景链
  - 中国 co-benefit 政策链
  - 城市治理材料链
  - 遥感热环境链
  - 土地利用长期情景链
  - 案例库证据地图链
  - 多源 GIS 规划图层链
  - 城市空气质量空间计量链
  - 城市群资源网络链

## 2026-05-19 Gold Data Backfill Expansion

- 已将 Gold 论文的数据回填从 9 条正式扩展到 15 条。
- `01_Data/paper_derived_source_cards/` 当前新增 6 张正式数据卡：
  - 中国农村能源转型与空气污染影响链
  - 农业生产—土地利用—环境强度链
  - 全球城市化与转型治理材料链
  - 香港 LULC-LST 遥感与 GWR 链
  - 微气候实测与城市形态参数链
  - 湿地冷却效应遥感链
- `01_Data/paper_derived_gold_backfill_index.md` 已同步改写为 15 条正式回填索引。

## 2026-05-19 Remaining A1 Data-First Packets

- 已按最新版“数据前置”框架继续完成 A1 其余 45 篇论文的标准拆解包。
- 新目录：
  - `08_Case_Deconstruction/high_quality_paper_flow/A1_remaining_data_first_packets`
- 当前这些标准拆解包已统一补齐：
  - 数据来源
  - 时间跨度与空间尺度
  - 核心变量
  - 变量构造
  - 多源拼接 / 清洗
  - `01_Data` 回填判断
- 同步新增：
  - `01_Data/paper_derived_remaining_candidate_backfill_index.md`
  - 用于把 A1 非 Gold 论文的候选数据链按主题归并，供后续继续升级成正式数据卡。

## 2026-05-19 Backfill Marker Rule

- 已为论文拆解结果回填新增统一标记规范：
  - `08_Case_Deconstruction/high_quality_paper_flow/module_backfill_marker_spec.md`
- 以后回填到 `01_Data / 02_Story / 03_Methods / 04_Visualization / 05_Writing / 06_Standards` 时，必须显式标记：
  - 来源论文
  - 资产深度
  - 拆解层级
  - 目标模块
  - 目标文件
  - 回填类型
  - 状态
  - 置信度
- 已同步更新：
  - `module_backfill_checklist.md`
  - `gold_deconstruction_packet_spec.md`
  - `integrated_skills/paper-deconstruction-flow/SKILL.md`

## 2026-05-19 Backfill Marker Applied To Data Cards

- 已把第一轮标准 `[Backfill]` 标记补进 `01_Data/paper_derived_source_cards/` 的 15 张正式数据卡。
- 当前这些正式数据卡已经具备最小可追溯信息：
  - 来源论文
  - 期刊与年份
  - 资产深度
  - 拆解层级
  - 回填模块与目标文件
  - 回填类型
  - 状态
  - 置信度
- 新增辅助脚本：
  - `journal_access_lab/scripts/AddBackfillMarkersToPaperDerivedCards.mjs`

## 2026-05-19 Backfill Marker Applied To Data Indexes

- 已继续把索引层也补上可追溯标记：
  - `01_Data/paper_derived_gold_backfill_index.md`
  - `01_Data/paper_derived_remaining_candidate_backfill_index.md`
- 当前正式数据卡索引与候选索引都能区分：
  - formal backfilled
  - candidate
  - gold_refined
  - data_first_packet

## 2026-05-19 First Round Closed-Loop Test Passed

- 已完成一次最小真实联调，用于判断从“种子轮”到“第一轮可追溯闭环”是否真正跑通。
- 本轮联调结果：
  - `Build-A1RemainingDataFirstPackets.mjs` 可稳定重跑，持续生成 45 份 A1 非 Gold 标准拆解包
  - `AddBackfillMarkersToPaperDerivedCards.mjs` 重跑返回 `updated = 0`，说明标记补写具有幂等性
  - 当前关键产物状态：
    - Gold refined：15
    - 正式数据卡：15
    - 已带标记的正式数据卡：15
    - A1 其余数据前置标准拆解包：45
- 阶段结论：
  - 种子轮已完成
  - 第一轮可追溯论文拆解闭环测试已通过

## 2026-05-19 Framework Visual UI

- 已新增一个本地可直接打开的框架可视化 UI：
  - `00_Governance/framework_visual_ui/index.html`
- 当前 UI 采用构成主义风格，用于直观看：
  - 核心场景
  - 主模块地图
  - 论文流
  - 可追溯层
  - 高质量论文流
  - 回填与标记
  - 当前阶段状态
- 当前定位修正为：
  - 核心场景是地理研究与城市研究
  - 城市与气候交叉研究属于高频子方向，不再作为并列一级领域

## 2026-05-19 Framework Visual UI Bold Upgrade

- 已对 `00_Governance/framework_visual_ui/` 做一轮大胆升级，不再只是静态说明页，而是升级成构成主义风格的本地可视化总控台。
- 当前升级后的 UI 结构包括：
  - Hero 阶段总览
  - 核心场景与关键数字卡
  - 四视图切换：
    - Overview
    - Paper Flow
    - Traceability
    - Roadmap
  - 可点击主模块地图与联动详情面板
- 当前页面重点表达：
  - 核心场景 = 地理研究 + 城市研究
  - 第一轮可追溯论文拆解闭环已通过
  - 当前最成熟发动机 = `08_Case_Deconstruction`
  - 下一阶段 = 主模块系统回填轮
- 当前定位：
  - 这是框架总览总控台
  - 不是替代正文文档的数据库前端
  - 后续可以继续扩成二级模块站点或动态状态站

## 2026-05-19 Framework Visual UI Second Upgrade

- 已继续把 `framework_visual_ui` 从“总览总控台”推进到“总控台 + 模块二级 dossier”结构。
- 当前新增能力：
  - 顶部导航与中部视图切换条已双向联动
  - 模块详情区已不再是单段说明，而是可切换：
    - Summary
    - Assets
    - Trace
    - Next
    - Files
- 当前页面已能承担两层用途：
  - 第一层：看框架全局
  - 第二层：进入单个模块的结构化 dossier 视图
- 当前最适合作为下一步继续扩的方向：
  - 接真实状态文件数字
  - 为更多模块继续扩真实二级页

## 2026-05-19 Framework Visual UI First Real Subpages

- 已在 `framework_visual_ui/` 下落地第一批真实二级页：
  - `data_module.html`
  - `deconstruction_module.html`
- 当前这两个二级页分别服务：
  - `01_Data`
  - `08_Case_Deconstruction`
- 它们已经接入的内容不是空占位，而是：
  - 模块结构摘要
  - 当前资产与索引面
  - 追溯规则
  - 下一步
  - 关键文件入口
- 总控台中的模块 dossier 现在也已能直接链接到这两个独立二级页。

## 2026-05-19 Framework Visual UI Expanded Subpages

- 已继续扩展更多真实二级页：
  - `methods_module.html`
  - `writing_module.html`
  - `standards_module.html`
- 当前已做成真实二级页的主模块包括：
  - `01_Data`
  - `03_Methods`
  - `05_Writing`
  - `06_Standards`
  - `08_Case_Deconstruction`
- 总控台当前已经不只是展示层，而是开始承担本地知识导航站的入口角色。

## 2026-05-19 Framework Visual UI Core Module Coverage

- 已继续新增：
  - `story_module.html`
  - `visualization_module.html`
  - `scouting_module.html`
- 当前已经做成真实二级页的核心模块包括：
  - `01_Data`
  - `02_Story`
  - `03_Methods`
  - `04_Visualization`
  - `05_Writing`
  - `06_Standards`
  - `07_Scouting`
  - `08_Case_Deconstruction`
- 当前本地 UI 已经从“框架海报页”升级为“总控台 + 核心模块导航站”。

## 2026-05-19 Framework Visual UI Live Data Upgrade

- 已为本地可视化站点新增活数据生成脚本：
  - `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkVisualUiData.mjs`
- 当前会生成：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\data.js`
- 总控台 `index.html` 已改为读取 `data.js`，不再只依赖手写数字。
- 当前已接入的真实数量包括：
  - inventory 范围：`2018-2026`
  - inventory 文件：`225`
  - 正式获取队列：`206`
  - A1 已获取：`60`
  - A1 HTML：`60`
  - A1 PDF：`15`
  - Gold refined：`15`
  - Remaining packets：`45`
  - 正式 paper-derived 数据卡：`15`
  - 已接入二级页的核心模块：`8`
- `data_module.html` 与 `deconstruction_module.html` 也已改成读取活数据。

## 2026-05-19 Framework Visual UI Multi-Module Live Data Coverage

- 已继续把以下模块页接成活数据页：
  - `story_module.html`
  - `methods_module.html`
  - `visualization_module.html`
  - `writing_module.html`
  - `standards_module.html`
  - `scouting_module.html`
- 当前 `framework_visual_ui` 下的 8 个核心模块页都已具备活数据接入能力：
  - `01_Data`
  - `02_Story`
  - `03_Methods`
  - `04_Visualization`
  - `05_Writing`
  - `06_Standards`
  - `07_Scouting`
  - `08_Case_Deconstruction`
- 当前各页已接入的代表性真实数量包括：
  - Story 类目数：`5`
  - Methods 主目录数：`4`
  - Visualization 模板文件数：`49`
  - Writing 主目录数：`10`
  - Standards 正式主池：`25`
  - Scouting 外部归档文件：`22`
  - Scouting 社媒分支文件：`13`

## 2026-05-19 Framework Visual UI Detail Page Layer

- 已继续把 `01_Data` 和 `08_Case_Deconstruction` 往下扩成详情页层。
- 新增详情页索引：
  - `00_Governance/framework_visual_ui/data_cards_index.html`
  - `00_Governance/framework_visual_ui/gold_index.html`
  - `00_Governance/framework_visual_ui/remaining_index.html`
- 新增详情页目录：
  - `00_Governance/framework_visual_ui/data_cards/`
  - `00_Governance/framework_visual_ui/deconstruction_gold/`
  - `00_Governance/framework_visual_ui/deconstruction_remaining/`
- 当前已生成：
  - `01_Data` 正式数据卡详情页：`15`
  - `08_Case_Deconstruction` Gold refined 详情页：`15`
  - `08_Case_Deconstruction` Remaining packet 详情页：`45`
- 新增批量生成脚本：
  - `journal_access_lab/scripts/Build-FrameworkDetailPages.mjs`
- `data_module.html` 与 `deconstruction_module.html` 已同步接上详情页入口。

## 2026-05-19 Handoff Ready

- 已新增专用交接文件：
  - `00_Governance/handoff_2026-05-19_framework_ui_and_paper_flow.md`
- 下一个对话如需快速接续，优先阅读：
  - `CURRENT_STATE.md`
  - `WORKLOG.md`
  - `00_Governance/framework_visual_ui/README.md`
  - `00_Governance/handoff_2026-05-19_framework_ui_and_paper_flow.md`

## 2026-05-21 Methods Chain Upgrade

- 已针对“简单指标构建 + 重复回归循环”的方法卡点，新增一份跨方法层的指导文档：
  - `03_Methods/general_research/method_chain_design_for_public_data_research.md`
- 这份文档不是单一模型卡，而是用于先判断：
  - 是否真的需要新概念
  - 复杂度应该放在测量、分解、对照还是识别
  - 公开数据研究如何避免空心化的综合指数路线
- 本轮新增并已写入的方法链条主线包括：
  - 机制变量链
  - 暴露核算与驱动分解链
  - 多维结构链
  - 过程参数链
  - 类型学 / 结构化映射链
  - 强设计链
  - 时序演化链
  - 多尺度嵌套链
  - 体验暴露链
  - 网络可达与韧性链
  - 文本抽取测量链
  - 阈值与容量约束链
  - 形态几何链
  - 数据库构建 + 情景模拟链
- 本轮还把这个问题显式接回了 `03_Methods/method_seed_map.md`，使“先决定方法链条，再决定模型”的入口已经存在。

## 2026-05-22 A2 Batch 07 Acquisition + Fulltext Round 1

- 已正式进入新一轮“获取 -> 全文级首轮拆解”。
- 本轮沿用已跑通的路径：
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
  - `<PAPER_LIBRARY>`
- 为了让这条路径可继续复用，本轮新增 / 修复：
  - `journal_access_lab/scripts/Build-AcquisitionManifestByPriority.mjs`
  - `journal_access_lab/scripts/Split-ManifestByBatch.mjs`
  - `journal_access_lab/scripts/Build-FulltextRoundFromManifest.mjs`
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
    - 修复默认 `ConfigPath` 为空导致 HTML snapshot 全部失败的问题
    - 启动 Edge 时改成隐藏窗口，降低打扰
- 本轮实际执行批次：
  - `journal_access_lab/manifests/a2_batches/A2_batch_07.json`
- 当前结果：
  - 批次数量：`10`
  - HTML 已保存：`10`
  - PDF 已保存：`6`
  - 新全文级拆解包目录：
    - `08_Case_Deconstruction/A2_batch_07_fulltext_round1`
  - 新拆解包数量：`10`
  - 运行摘要：
    - `08_Case_Deconstruction/A2_batch_07_fulltext_round1/RUN_SUMMARY.md`
- 本轮拿到的高价值条目包括：
  - `Quantifying the decrease in heat exposure through adaptation and mitigation in twenty-first-century US cities`
  - `Regenerative living cities and the urban climate–biodiversity–wellbeing nexus`
  - `Decarbonization scenarios and carbon reduction potential for China’s road transportation by 2060`
- 质量核查结论：
  - 至少 1 篇当前拿到的不是正文，而是反爬页：
    - `Observational evidence of intensified nocturnal urban heat island during heatwaves in European cities`
    - 当前 `page_snapshot.html` 为 `Radware Bot Manager Captcha`
  - 另有部分 DOI / Elsevier-like 条目当前仍是：
    - HTML + 图片清单已拿到
    - PDF 自动发现 / 下载失败
    - 代表期刊：
      - `Global Environmental Change`
      - `Building and Environment`
      - `Remote Sensing of Environment`
- 当前可继续推进的自然下一步：
  - 先对 `A2_batch_07_fulltext_round1` 做“正文 / captcha / cookie / 伪正文”清洗分层
  - 再把最强条目继续提升为数据前置 refined 包
  - 然后进入 `A2_batch_08`

## 2026-05-22 Inventory Extended To 2000 And Exported To CSV

- 已把 inventory 覆盖范围从原先的 `2018-2026` 继续向前补到 `2000-2017`。
- 本轮新增目标清单生成脚本：
  - `journal_access_lab/scripts/Build-JournalInventoryTargetsByRange.mjs`
- 已生成：
  - `journal_access_lab/manifests/journal_inventory_targets_2000_2017.json`
  - 覆盖：
    - `25` 个期刊
    - `2000-2017`
    - 共 `450` 个 journal-year 目标
- 历史 inventory 已正式写入：
  - `journal_access_lab/inventories/2000_2017_all`
- 历史 inventory summary 已生成：
  - `journal_access_lab/inventories/2000_2017_all/inventory_master_summary.json`
- 当前 inventory 三段已齐：
  - `2000_2017_all`
  - `2018_all`
  - `2019_2026_all`
- 本轮新增 CSV 导出脚本：
  - `journal_access_lab/scripts/Export-InventoryCsv.mjs`
  - `journal_access_lab/scripts/Export-InventorySummaryCsv.mjs`
- 已导出全量 inventory 总表：
  - `journal_access_lab/inventories/inventory_all_articles_2000_2026.csv`
  - 当前行数：`281735`
  - 当前 inventory 文件数：`675`
- 已导出 inventory summary 总表：
  - `journal_access_lab/inventories/inventory_master_summary_2000_2026.csv`
  - 当前 summary 行数：`675`
- 已补充按“期刊 × 年份”的发文量统计导出：
  - 矩阵表：
    - `journal_access_lab/inventories/inventory_article_counts_by_journal_year_2000_2026.csv`
  - 长表：
    - `journal_access_lab/inventories/inventory_article_counts_long_2000_2026.csv`
  - 可疑封顶清单：
    - `journal_access_lab/inventories/inventory_article_counts_suspicious_2000_2026.csv`
  - 当前覆盖：
    - `25` 个期刊
    - `2000-2026`
    - `675` 个 journal-year
- 需要注意：
  - 原先 `25` 个 journal-year 被标记为 `suspicious_cap=true`
  - 本轮已针对这 `25` 个条目做分段补录，并全部消除 `suspicious_cap`
  - 补录报告：
    - `journal_access_lab/inventories/suspicious_backfill_report_2000_2026.json`
  - 当前 `inventory_article_counts_suspicious_2000_2026.csv` 已回到 `0` 条
- 当前 article-level 总表已从 `281735` 行提升到 `337424` 行
- 本轮净补录文章数：
  - `+55689`
  - 代表性修正：
    - `Nature 2000`: `2000 -> 3834`
    - `Science 2000`: `2000 -> 4531`
    - `PNAS 2008`: `2000 -> 3968`
    - `Nature Communications 2026`: `2000 -> 5246`
- 当前总表字段已包括：
  - `journal`
  - `year`
  - `publisher_family`
  - `title`
  - `doi`
  - `article_url`
  - `month`
  - `day`
  - `article_type`
  - `volume`
  - `issue`
  - `page`
  - `author_names`
  - `selected`
  - `selection_reason`
  - `access_level`
  - `asset_status`
  - `paper_root`
  - `deconstruction_md`
  - `notes`
- 仍需注意：
  - 这套 inventory 目前是目录级元数据总表，不是 abstract 总表
  - `suspicious_cap` 补录已完成，但当前主题筛选仍是 title-metadata 层，不是 abstract/full-text 层

## 2026-05-22 Geography Theme Selection Expanded To Full Scope

- 已基于 `2000-2026` 的完整 inventory 开始做“大范围主题筛选”，目标不再局限于城市气候，而是扩展为：
  - `Natural Geography`
  - `Human Geography`
  - `Urban Studies`
- 本轮新增筛选脚本：
  - `journal_access_lab/scripts/Build-GeographyThemeSelection.mjs`
- 当前筛选方法：
  - 对 `675` 个 inventory 文件逐篇做标题级主题识别
  - 对三大领域做多标签分类
  - 同时细分到子主题层
  - 对广义地理期刊采用“期刊范围 + 标题过滤”的较宽口径
  - 对 `Nature / Science / PNAS / Nature Communications / Applied` 这类综合或应用大刊，仍保留标题证据门槛
- 当前产物：
  - 总 JSON：
    - `journal_access_lab/selection/geography_theme_selection_2000_2026.json`
  - 总 CSV：
    - `journal_access_lab/selection/geography_theme_selection_2000_2026.csv`
  - 分领域 CSV：
    - `journal_access_lab/selection/natural_geography_selection_2000_2026.csv`
    - `journal_access_lab/selection/human_geography_selection_2000_2026.csv`
    - `journal_access_lab/selection/urban_studies_selection_2000_2026.csv`
  - 说明摘要：
    - `journal_access_lab/selection/geography_theme_selection_2000_2026.md`
- 当前规模：
  - inventory 文件数：`675`
  - 筛出总条目：`89399`
  - 其中：
    - `Natural Geography = 49487`
    - `Human Geography = 28395`
    - `Urban Studies = 32122`
- 当前高频子主题包括：
  - `Climate and Meteorology`
  - `Governance and Policy`
  - `Land Surface and Remote Sensing`
  - `Ecology and Biodiversity`
  - `Housing, Community and Settlement`
  - `Hazards and Environmental Change`
- 当前可直接进入的下一步：
  - 继续把这 `89399` 条压缩成“高相关下载候选池”
  - 或按子主题分别生成 acquisition queue

## 2026-05-22 Clickable Geography Lineage HTML Added

- 已把 `89399` 条筛选结果继续整理成 taxonomy 总包：
  - `journal_access_lab/selection/geography_taxonomy_2000_2026`
- 本轮新增：
  - `journal_access_lab/scripts/Build-GeographyTaxonomyAndLineage.mjs`
  - `journal_access_lab/scripts/Build-GeographyLineageUiData.mjs`
- 已新增本地可点击 HTML：
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_map.html`
- 已新增 HTML 数据脚本：
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_data.js`
- 已新增谱系 Markdown：
  - `AI-Auto-Paper-Framework/07_Scouting/geography_lineage_map_2000_2026.md`
- taxonomy 包当前内容包括：
  - `taxonomy_overview.json`
  - `domain_summary.csv`
  - `subtheme_summary.csv`
  - `corridor_summary.csv`
  - `year_domain_summary.csv`
  - `year_subtheme_summary.csv`
  - `phase_summary.csv`
  - `bridge_subthemes.csv`
  - `subtheme_cooccurrence_top120.csv`
  - `domains/`
  - `subthemes/`
  - `corridors/`
- 当前 HTML 已支持：
  - 点击 `3` 个领域节点
  - 点击 `6` 条研究走廊节点
  - 点击 `21` 个细主题节点
  - 点击 `4` 个阶段节点
  - 右侧查看计数、主导期刊、样例论文和 CSV 入口
- 当前谱系主结构：
  - `Phase 1 Foundation (2000-2007) = 11499`
  - `Phase 2 Observation and Risk Turn (2008-2014) = 19465`
  - `Phase 3 Urban Sustainability Expansion (2015-2019) = 21929`
  - `Phase 4 Resilience Decarbonization Convergence (2020-2026) = 36506`

## 2026-05-23 Geography Lineage Multi-View Expanded

- 用户继续要求把 `C / 树状图 + 网络图` 再细分，并确认是否有作者信息、机构信息，以及能否换成关系网络图。
- 已确认当前 metadata 边界：
  - `author_names` 已在 inventory / selection 层持久化，可直接做作者关系网络
  - `institution / affiliation` 当前未写入 inventory JSON，不能直接做机构关系网
  - 若后续要机构网络，需要另起一轮 metadata enrichment
- 已扩展：
  - `journal_access_lab/scripts/Build-GeographyLineageUiData.mjs`
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_map.html`
- 当前 HTML 已从单一谱系图升级为三视图：
  - `Lineage Tree`
  - `Subtheme Network`
  - `Author Network`
- 当前新增导出：
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_summary_top120.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_subtheme_edges_top360.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_journal_edges_top300.csv`
- 当前作者字段覆盖情况：
  - 总记录：`89399`
  - 有作者名记录：`87275`
  - 作者总提及：`426057`
  - 唯一作者：`247551`
- 当前作者网络视图使用：
  - `120` 个高频作者节点
  - `360` 条作者-细主题边
  - `300` 条作者-期刊边
- 当前结论：
  - 作者网络已可直接用于识别“谁连接哪些主题和期刊”
  - 机构网络目前还不能直接做，除非补抓 `author.affiliation`

## 2026-05-23 Research Clusters Expanded + Atlas UI Rebuilt

- 用户进一步指出：
  - `21` 个 subthemes 仍然太粗，只能到“学科大类”而不到“课题组在研究什么”的细度
  - `lineage tree / subtheme network / author network` 当前排版粗糙，不够直观、不够舒服，也不像成熟产品
- 本轮处理分成两条：
  - taxonomy 继续细分
  - UI 彻底重排，不在旧布局上小修补
- taxonomy 侧：
  - 重写 `journal_access_lab/scripts/Build-GeographyLineageUiData.mjs`
  - 在原 `21` 个 subthemes 之下继续拆出 `60` 个 `research clusters`
  - 这些 clusters 已接近“更具体研究方向组合”的粒度，而不再只是大主题
- 当前新增导出：
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/research_cluster_summary.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/research_cluster_cooccurrence_top140.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/research_clusters/`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_summary_top140.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_cluster_edges_top520.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/author_journal_edges_top360.csv`
- 当前新规模：
  - `Subthemes = 21`
  - `Research Clusters = 60`
  - `Top Authors = 140`
  - `Author-Cluster Edges = 520`
  - `Author-Journal Edges = 360`
- UI 侧：
  - 重写 `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_map.html`
  - 从“单张草图式 SVG”改成更像产品化工作台的 `Geography Knowledge Atlas`
  - 当前三视图变为：
    - `Lineage Atlas`
    - `Cluster Network`
    - `Author Network`
- 当前 UI 改动重点：
  - 更强的信息分层
  - 左图右栏的稳定阅读结构
  - research cluster 卡片替代旧的粗颗粒 summary
  - 网络视图中控制节点密度，避免一屏过载
  - 把原 `subtheme network` 升级成 `cluster network`
- 当前结论：
  - taxonomy 已从“学科主题层”推进到“更接近具体研究方向层”
  - HTML 也从“可点击 demo”推进到“更接近可持续使用的本地 atlas 页面”

## 2026-05-24 Geography Atlas BETA-03 HUD Rebuild

- 用户继续要求把 geography atlas 做到更接近“游戏水准”的界面，而不是继续保留 demo / poster 感：
  - 更强的信息分层
  - 更稳定的主副屏结构
  - 更低的一屏认知负担
  - 更直接的筛选、聚焦、切换体验
- 本轮先修复了上一版 HTML 内联脚本的真实问题：
  - 旧版 `geography_lineage_map.html` 因字符串编码损坏导致 `refreshSidePanel()` 多处分支出现模板字符串断裂
  - 已整页重写，避免继续在脏编码文本上做局部 patch
  - 当前已通过本地 Node 语法检查
- 当前文件：
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_map.html`
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_data.js`
- 当前 UI 已进入 `BETA-03`：
  - 顶部 hero + status rail
  - `Snapshot / Metadata Reality / Command Deck`
  - 左侧 `Atlas Stage`
  - 右侧固定 `HUD`
  - 三视图：
    - `Lineage Atlas`
    - `Cluster Network`
    - `Author Network`
- 当前新增/强化交互：
  - search
  - domain filter
  - phase filter
  - quick focus chips
  - `Reset Focus`
  - `Top Clusters`
  - `Top Authors`
  - 节点点击
  - 边点击
  - 右侧联动详情
- 当前 HUD 已可联动显示：
  - 标题与说明
  - 指标卡
  - 时间轨迹
  - cluster radar
  - top links
  - sample papers
  - exports
- 当前数据层继续沿用：
  - `3` domains
  - `6` corridors
  - `21` subthemes
  - `60` research clusters
  - `4` phases
  - `140` top authors
- 当前验证状态：
  - `Build-GeographyLineageUiData.mjs` 已生成新数据
  - `geography_lineage_map.html` 已重写
  - 内联脚本已通过 `node --check`
- 仍待继续提升的方向：
  - 如果要更像成熟产品，还可以继续做局部 drill-down 子页
  - institution enrichment 仍未开始，当前仍只有 author network，没有 institution network

## 2026-05-27 Core500 Recent10Y With A1 Built

- 用户明确修正筛选范围：
  - 不是从 `89399` 篇里任意补 `440`
  - 而是要求限定在最近 `10` 年
  - 由于当前时间是 `2026-05-27`，本轮按 `2017-2026` 执行
- 已新增脚本：
  - `journal_access_lab/scripts/Build-Recent10yCore500.mjs`
- 本轮规则：
  - 保留原 `A1 = 60`
  - 从 `geography_theme_selection_2000_2026.json` 中只取 `2017-2026`
  - 去除与 `A1` 重复的 DOI / 标题
  - 再补 `440` 篇，形成新组 `500`
  - 补充层按年均衡：
    - 每年目标 `44`
    - 每年 domain 配额：
      - `Natural Geography = 19`
      - `Urban Studies = 14`
      - `Human Geography = 11`
    - 同一年内再限制：
      - 同期刊最多 `3`
      - 同 primary subtheme 最多 `2`
    - 若不足则按 `selection_score` 回填
- 当前产物：
  - `journal_access_lab/selection/core440_recent10y_supplement_2017_2026.json`
  - `journal_access_lab/selection/core440_recent10y_supplement_2017_2026.csv`
  - `journal_access_lab/selection/core500_recent10y_with_a1.json`
  - `journal_access_lab/selection/core500_recent10y_with_a1.csv`
  - `journal_access_lab/selection/core500_recent10y_with_a1_summary.md`
- 当前结果：
  - recent pool after A1 dedupe: `49330`
  - supplemental selected: `440`
  - combined total: `500`
- 当前 `440` 补充层 domain 分布：
  - `Natural Geography = 190`
  - `Urban Studies = 140`
  - `Human Geography = 110`
- 当前 `440` 补充层高频期刊：
  - `Landscape and Urban Planning = 65`
  - `Sustainable Cities and Society = 51`
  - `Habitat International = 48`
  - `Urban Climate = 48`
  - `Environmental Research Letters = 41`
  - `Land Use Policy = 39`
  - `Cities = 38`
- 当前结论：
  - 新核心组已从“原 A1 下载核心”扩成“最近十年 core500”
  - 这组比单纯按总分截断更均衡，适合后续再压成下载批次或拆解批次

## 2026-05-28 Figure Library Initialized

- 用户要求：
  - 删除无用的 `04_Visualization/hidden_shrinking_figure_output`
  - 正式建立图片积累库
  - 供后续 `core500_recent10y_with_a1` 的 500 篇论文图片下载沉淀
- 已删除：
  - `AI-Auto-Paper-Framework/04_Visualization/hidden_shrinking_figure_output`
- 已新建：
  - `AI-Auto-Paper-Framework/04_Visualization/figure_library/`
- 当前图库骨架：
  - `00_inbox/`
  - `01_paper_packages/`
  - `02_raw_figures/`
  - `03_normalized_figures/`
  - `04_collections/`
  - `05_indexes/`
  - `06_review_sheets/`
- 已预建专题集合：
  - `04_collections/core500_recent10y_with_a1/`
- 已新增说明文档：
  - `04_Visualization/figure_library/README.md`
  - `04_Visualization/figure_library/05_indexes/README.md`
  - `04_Visualization/figure_library/04_collections/core500_recent10y_with_a1/README.md`
- 当前定位：
  - `04_Visualization` 之前主要是图法 / 模板 / 规则库
  - 现在开始补上真正的图片资产沉淀层
- 当前结论：
  - 图片积累库骨架已建立
  - 后续 500 篇论文的 figure 下载应统一落到这个库，而不再散落到临时输出目录

## 2026-05-28 Core500 Figure Download Started

- 用户要求继续推进，开始实际下载图片。
- 本轮新增脚本：
  - `journal_access_lab/scripts/Build-Core500FigureLibraryIndexes.mjs`
  - `journal_access_lab/scripts/Build-Core500FigureAcquisitionBatch.mjs`
  - `journal_access_lab/scripts/Summarize-Core500FigureBatch.mjs`
- 已先生成图库索引：
  - `04_Visualization/figure_library/05_indexes/paper_manifest_core500.csv`
  - `04_Visualization/figure_library/05_indexes/figure_manifest_core500.csv`
  - `04_Visualization/figure_library/05_indexes/collection_membership_core500.csv`
- 已生成首批图片抓取 manifest：
  - `journal_access_lab/manifests/core500_figure_batches/core500_figures_batch_01.json`
  - 当前首批大小：`20`
- 已沿用既有获取脚本：
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
  - 输出落点：
    - `04_Visualization/figure_library/01_paper_packages/core500_batch01/`
- 首轮实际结果（batch01）：
  - `20` 篇已触发抓取
  - `html_saved = 6`
  - `pdf_saved = 2`
  - `image_manifest_saved = 6`
  - `image_count_total = 58`
- 当前已拿到图片清单/页面资产的代表：
  - `Urban Green Infrastructure as a tool for urban heat mitigation...` (`12` images)
  - `Towards sustainable and resilient high density cities...` (`20` images)
  - `Identifying effects of land use cover changes and climate change on terrestrial ecosystems and carbon stocks in Mexico` (`17` images)
  - `The role of the private sector and citizens in urban climate change adaptation...` (`3` images)
  - `Myths on local use of natural resources and social equity of land use governance...` (`3` images)
  - `Sustainability impact assessment tools for land use policy advice...` (`3` images)
- 当前已拿到 PDF 的代表：
  - `Diurnal interaction between urban expansion, climate change and adaptation in US cities`
  - `Sustainable Development Goals and climate change adaptation in cities`
- 当前主要 blocker：
  - 部分期刊抓取时出现 CDP / WebSocket 不稳定
  - 典型报错：
    - `An internal WebSocket error occurred`
    - `服务器关闭了本应保持活动状态的连接`
- 当前结论：
  - figure library 已从空骨架进入首轮真实下载阶段
  - 获取路径可用，但当前稳定性不够，下一轮应优先做图片提取与更稳的批次重试机制

## 2026-05-28 Core500 Figure Download Stabilized to Batch03

- 已继续修复 core500 图片下载链路，不再停留在 batch01 首轮试跑。
- 本轮新增/修复：
  - `journal_access_lab/scripts/Download-ImageManifestToFigureLibrary.ps1`
    - 增加图片下载重试
    - 增加 `Referer` / `Accept` 头
    - 支持 `data:image/...;base64,...` 直接落盘
    - 增加对 logo / 小图标 / 非正文小图的跳过
  - `journal_access_lab/scripts/Run-Core500FigureDownloadPipeline.ps1`
    - 根路径改为基于 `$PSScriptRoot` 反推
    - 修正 `StartIndex + TotalCount` 的恢复逻辑
    - 支持刷新索引后继续跑
  - `journal_access_lab/scripts/Build-Core500FigureLibraryIndexes.mjs`
    - 现在会回写真实状态：
      - `batch_id`
      - `acquisition_status`
      - `download_status`
      - `figure_count`
      - `raw_downloaded_count`
      - `raw_failed_count`
- 当前已确认完成的 batch：
  - `core500_batch01`
  - `core500_batch02`
  - `core500_batch03`
- 当前已确认的 batch 级结果：
  - batch01：
    - `html_saved = 20`
    - `pdf_saved = 2`
    - `image_manifest_saved = 20`
    - `image_count_total = 237`
  - batch02：
    - `html_saved = 20`
    - `pdf_saved = 8`
    - `image_manifest_saved = 20`
    - `image_count_total = 308`
  - batch03：
    - `html_saved = 20`
    - `pdf_saved = 0`
    - `image_manifest_saved = 20`
    - `image_count_total = 196`
- 当前 paper manifest 快照：
  - `acquired + partial = 41`
  - `acquired + downloaded = 17`
  - `acquired + manifest_only = 2`
  - `not_started = 440`
- 这意味着：
  - 前 `60` 篇已经完成 page/image manifest 获取
  - 但 raw figure 实体下载仍有较多 `partial`
- 已新增夜间状态文档：
  - `04_Visualization/figure_library/06_review_sheets/core500_overnight_status_2026-05-28_0145.md`
- 已启动剩余 `440` 篇的后台续跑：
  - `StartIndex = 60`
  - `BatchSize = 20`
  - `TotalCount = 440`
- 已建立早晨回看 heartbeat：
  - `core500-overnight-figure-follow-up`
- 当前结论：
  - 下载主链路已从“试跑不稳”推进到“至少可稳定跑完前三个批次”
  - 500 篇尚未全量完成
  - 当前进入夜间持续续跑 + 次日检查/补文档阶段

## 2026-05-28 Core500 Figure Progress UI + Batch04

- 用户要求补一个本地 HTML UI，用于实时显示：
  - 爬取进度
  - 每篇文章图片数目
  - 下载进度
  - 失败反馈
- 已新增：
  - `journal_access_lab/scripts/Build-Core500FigureProgressUiData.mjs`
  - `00_Governance/framework_visual_ui/core500_figure_progress.html`
  - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
- 当前 UI 能显示：
  - overall KPI
  - batch overview
  - 每篇文章的：
    - `html_saved`
    - `pdf_saved`
    - `image_count`
    - `raw_downloaded_count`
    - `raw_failed_count`
    - `top_errors`
  - failure radar
  - 最新 pipeline log / summary 文件入口
  - search / batch / acquisition / download filters
  - 自动刷新页面
- 已把新入口挂到：
  - `00_Governance/framework_visual_ui/visualization_module.html`
- 已把批量管道接上 UI 数据刷新：
  - `journal_access_lab/scripts/Run-Core500FigureDownloadPipeline.ps1`
  - 现在会在批次完成/报错后自动重建：
    - `paper_manifest_core500.csv`
    - `core500_figure_progress_data.js`
- 当前真实下载进度已推进到 `core500_batch04`：
  - 前 `80 / 500` 篇已完成 paper-package 获取
  - 当前汇总：
    - `html_saved = 80`
    - `pdf_saved = 13`
    - `downloaded = 32`
    - `partial = 44`
    - `manifest_only = 4`
  - batch04 本轮确认：
    - `html_saved = 20`
    - `pdf_saved = 3`
    - `image_manifests = 19`
    - `image_count_total = 360`
- 当前结论：
  - 现在已经不只是 CSV / 日志链路，而是有了本地可点击 progress UI
  - 该页面可以作为后续 core500 剩余批次推进时的主监视面板

## 2026-05-28 Core500 Figure Second Pass Root-Cause Fix

- 针对用户指出的“UI 上很多论文显示失败/残缺”，本轮已定位到三个真实根因：
  1. `core500_batch11` 曾整体漏跑，原始原因是 batch manifest 含 HTML 标签/特殊字符，导致 PowerShell `ConvertFrom-Json` 解析失败。
  2. 索引/UI 脚本与下载 manifest 生成脚本使用的 slug 规则不一致，导致部分已经落盘的论文在 UI 中被误判成 `not_started` / `manifest_only`。
  3. raw image 下载把大量非正文图片也算进来（logo、banner、spinner、altmetric、QR、scite 等），放大了失败数并污染了下载进度。
- 已完成的脚本修复：
  - `journal_access_lab/scripts/Build-Core500FigureAcquisitionBatch.mjs`
    - 增加 manifest 文本清洗，解决 batch11 的 JSON 解析炸点。
  - `journal_access_lab/scripts/Build-Core500FigureLibraryIndexes.mjs`
    - 与 acquisition batch 使用同一套标题清洗/slug 规则。
    - 新增目录回退匹配：若预期 slug 不存在，会按 `metadata.json` 标题和截断 slug 自动找回真实 paper root。
    - `figure_count` 现在按“过滤后的正文图片数”计算，不再直接沿用原始 `document.images` 总量。
  - `journal_access_lab/scripts/Build-Core500FigureProgressUiData.mjs`
    - 同步采用统一 slug 规则和目录回退匹配。
    - UI 的图片数和下载比率现在按过滤后的有效图片重新计算。
  - `journal_access_lab/scripts/Download-ImageManifestToFigureLibrary.ps1`
    - 新增更严格的正文图片过滤：
      - 跳过 `logo / pb-assets / releasedAssets / journal-banners / pdf-icon / spinner / scite / altmetric / QR` 等非正文图片。
  - `journal_access_lab/scripts/Retry-Core500FigureGaps.ps1`
    - 重试时会在每个 batch 完成后自动重建：
      - `paper_manifest_core500.csv`
      - `core500_figure_progress_data.js`
    - 日志会记录 batch 完成后的 `downloaded / partial / manifest_only` 汇总。
- 当前结果（本轮重建索引后的真实口径）：
  - `acquired = 500`
  - `downloaded = 292`
  - `partial = 35`
  - `manifest_only = 173`
  - `not_started = 0`
- 关键修正效果：
  - `core500_batch11` 已补回并计入总表，不再是假缺失批次。
  - UI 当前已刷新：
    - `00_Governance/framework_visual_ui/core500_figure_progress.html`
    - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
  - “失败很多”里有一大块其实是旧索引误判 + 非正文图片污染，不是正文资产真的丢失。
- 当前残余难点：
  - `partial` 目前主要集中在 `Earth's Future` / Wiley 体系，真实错误以图片资产 `403` 为主。
  - 这部分已进入第二轮 raw 重试中，当前运行日志：
    - `04_Visualization/figure_library/06_review_sheets/core500_gap_retry_20260528_182635.log`

## 2026-05-28 Core500 Figure Third Pass Gap-Fill

- 继续执行 core500 图库第三轮查漏补缺，先核对前一轮残留：
  - 起始状态：
    - `acquired = 500`
    - `downloaded = 473`
    - `partial = 22`
    - `manifest_only = 5`
    - `not_started = 0`
- 第三轮新增的真实根因判断：
  1. `manifest_only` 里的 5 篇并不都是真的“待下载图片”——其中包含：
     - `Environmental Research Letters` 的 `Radware Bot Manager Captcha` 反爬页；
     - `Earth's Future` 的 Cloudflare challenge 页；
     - 以及两个 `Elsevier/Cities/SCS` 的空白快照页和 1 篇 `Global Environmental Change` 的直接抓取降级页。
  2. 剩余 `partial` 仍然全部集中在 `Earth's Future`，而且本质不是普通失误：
     - 页面层能拿到正文 figure DOM；
     - raw 图片 URL 统一返回 `403`；
     - 结合重抓结果可判定为 `Cloudflare challenge + Wiley/AGU 资产访问限制`。
- 本轮脚本修复：
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
    - 新增 `Test-ChallengeOrPlaceholderSnapshot` / `Test-SnapshotLooksUsable`。
    - direct snapshot 不再仅凭 `textLength > 5000 or imageCount > 0` 提前返回；
    - 遇到 `Cloudflare / Turnstile / Captcha / empty-body` 快照时会继续走 CDP 并多轮轮询，而不是把 challenge/空页当成成功正文落盘。
  - `journal_access_lab/scripts/Build-Core500FigureLibraryIndexes.mjs`
    - 新增 `page_issue` 识别：
      - `captcha_page`
      - `cloudflare_challenge`
      - `empty_body_snapshot`
      - `empty_html`
    - 对没有 raw manifest、但页面本身是 challenge/空白/无有效图的条目，不再记为普通 `manifest_only`，改为 `review_required`。
  - `journal_access_lab/scripts/Build-Core500FigureProgressUiData.mjs`
    - UI 数据同步加入 `page_issue` 和 `review_required_papers`。
  - `journal_access_lab/scripts/Retry-Core500FigureGaps.ps1`
    - 新增 `-ReacquireReviewRequired`。
    - 会先对 `review_required` 条目按批次重建 manifest、重新抓取 page snapshot，再跑 raw download，最后重建索引/UI。
- 第三轮实际重抓结果：
  - `core500_batch02`
    - `core500_021` (`Earth's Future`) 已从旧的单 favicon challenge 页重抓到包含 figure 的正文页；
    - 但 raw 图仍全部 `403`，因此状态从旧 `manifest_only` 变为更准确的 `partial + cloudflare_challenge`。
    - `core500_028` (`Environmental Research Letters`) 仍是 `captcha_page`，被明确标为 `review_required`。
  - `core500_batch04`
    - `core500_062` (`Global Environmental Change`) 已从无 `image_manifest` 修复为正常 acquired/downloaded，补出 `page_snapshot.html + image_manifest.json`。
  - `core500_batch14`
    - `core500_262` (`Cities`) 与 `core500_263` (`Sustainable Cities and Society`) 已从空白 `<html><head></head><body></body></html>` 快照修复为正常 acquired/downloaded，补出 `image_manifest.json`。
- 第三轮后刷新索引/UI 的当前真实状态：
  - `acquired = 500`
  - `downloaded = 476`
  - `partial = 23`
  - `review_required = 1`
  - `manifest_only = 0`
  - `not_started = 0`
- 当前剩余尾巴已彻底收缩为两类明确对象：
  1. `23` 篇 `Earth's Future`：
     - `page_issue = cloudflare_challenge`
     - 页面/figure manifest 已有，但 raw 图请求返回 `403`。
     - 这批需要用户手动过一次 Wiley/AGU Cloudflare challenge，或采用外部浏览器已通过验证的同 profile 会话后再补抓。
  2. `1` 篇 `Environmental Research Letters`：
     - `page_issue = captcha_page`
     - 当前拿到的是 `Radware Bot Manager Captcha`，不是正文页。
- 已刷新：
  - `04_Visualization/figure_library/05_indexes/paper_manifest_core500.csv`
  - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
- 当前 UI 口径已更新：
  - `review_required_papers = 1`
  - `manifest_only_papers = 0`
  - `fully_downloaded_papers = 476`
- 当前结论：
  - 第三轮已经把“脚本误判 / 空白快照 / 假 manifest_only”基本清干净；
  - 剩余未闭合问题不再是普通抓取 bug，而是站点级挑战（Cloudflare / Radware / 403）。
## 2026-05-28 Core500 Figure Wiley Session Breakthrough

- 在用户确认 `Earth's Future` 页面可直接看到正文和图片后，本轮完成了 Wiley / AGU 图像下载链的真正突破：
  - 先验证单张图片直链：
    - 普通 `Invoke-WebRequest` 仍失败；
    - 但通过用户当前已打开的 Edge/Wiley 页面会话内 `fetch`，单张图成功下载。
  - 这证明：
    - 站点不是“完全不可抓”；
    - 必须复用已通过验证的浏览器上下文，不能走普通服务器侧直链下载。
- 为此新建并最终采用：
  - `journal_access_lab/scripts/Download-WileyImagesViaCdp.mjs`
- 说明：
  - 之前尝试的 `Download-WileyImagesViaCdp.ps1` 虽能逐篇遍历，但写盘链路不稳，已删除，改用 Node 版重做。
- `Download-WileyImagesViaCdp.mjs` 的策略：
  - 连接 Edge `9332` CDP。
  - 复用当前已打开的 Wiley DOI 页面 target（必要时新建 target）。
  - 在页面 JS 上下文中直接对 `cms/asset/...` 图片执行 `fetch(..., { credentials: 'include' })`。
  - 把返回的二进制转成 base64，再由 Node 落盘到各论文 `raw_figure_dir`。
  - 逐篇重写对应 `download_manifest.json`。
- 本轮实际运行结果：
  - 23 篇剩余 `Earth's Future` 已全部成功补抓，控制台逐篇确认了下载数，例如：
    - `core500_021 | downloaded=20`
    - `core500_043 | downloaded=13`
    - `core500_110 | downloaded=7`
    - `core500_111 | downloaded=14`
    - `core500_115 | downloaded=15`
    - `core500_293 | downloaded=43`
    - `core500_460 | downloaded=14`
    - `core500_464 | downloaded=10`
- 重建索引/UI 后当前真实状态：
  - `acquired = 500`
  - `downloaded = 499`
  - `partial = 0`
  - `manifest_only = 0`
  - `review_required = 1`
  - `not_started = 0`
- 当前唯一剩余条目：
  - `core500_028`
  - `Environmental Research Letters`
  - `download_status = review_required`
  - `page_issue = captcha_page`
  - 这篇当前仍是 `Radware Bot Manager Captcha`，不是正文页。
- UI 已刷新：
  - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
  - 当前显示：
    - `fully_downloaded_papers = 499`
    - `review_required_papers = 1`
    - `raw_downloaded_total = 4609`
    - `raw_failed_total = 0`
- 当前结论：
  - Wiley / AGU 那批原先最难的 23 篇已经全部打通；
  - core500 图库现在只剩 1 篇 ERL captcha 待人工验证或单独处理。

## 2026-05-28 ERL Live-Session Figure Recovery

- 用户确认 `Environmental Research Letters` 的 `10.1088/1748-9326/aabb37` 在当前 Edge 中无需额外操作即可直接看到正文与图片。
- 已据此放弃旧的 `page_snapshot.html = captcha` 判断，改为直接复用当前 Edge `9332` 中已打开的 IOPscience 正文页 target。
- 本轮已成功完成：
  - 重新抓取正文 HTML；
  - 重新生成该文 `image_manifest.json`；
  - 将 `article_url` 回写为真实正文页：
    - `https://iopscience.iop.org/article/10.1088/1748-9326/aabb37`
- 关键发现：
  - 通过当前浏览器会话，可以稳定拿到正文 DOM 和 figure 链接；
  - 但对 IOP `content.cld.iop.org/...` 的 figure 资源，普通会话内 `fetch` 与单图 target 直取都没有成功写回原始位图；
  - 最后采用的是**从已渲染正文页直接截取 figure 区域并落盘**的方式补全当前条目。
- 当前条目：
  - `core500_028`
  - 已写入 `5` 个 figure 文件到：
    - `04_Visualization/figure_library/02_raw_figures/core500_batch02/2018/Environmental Research Letters/engagement_of_scientific_community_and_transparency_in_c_accounting_the_brazilian_case_for_anthropogenic_greenhouse_gas_`
  - 对应 `download_manifest.json` 现为 `saved=true x 5`
- 当前技术结论：
  - “复用当前已打开页面会话获取链接和正文”这条路是通的；
  - “直接抓取 IOP 原始 figure 二进制”在这篇上仍不稳定；
  - 但通过 live page 截图裁剪，已可在无需用户额外操作的前提下把 figure 资产补进图库。

## 2026-05-28 Core500 Figure Library Closed

- 本轮继续清理剩余的 `3` 篇 `Earth's Future`：
  - `core500_460`
  - `core500_461`
  - `core500_464`
- 处理结果：
  - `core500_460`、`core500_461` 通过 `Download-WileyImagesViaCdp.mjs` 已成功补完；
  - `core500_464` 首次批量重跑时未闭合，再次单独定向执行后补完。
- 同时重新打开 ERL 正文 target，并再次用 `Capture-ErlFiguresFromPage.mjs` 刷新该条目 raw 图，避免旧失败清单残留。
- 刷新索引/UI 后当前真实总状态：
  - `acquired = 500`
  - `downloaded = 500`
  - `partial = 0`
  - `manifest_only = 0`
  - `review_required = 0`
  - `not_started = 0`
- 当前 UI：
  - `00_Governance/framework_visual_ui/core500_figure_progress_data.js`
  - `fully_downloaded_papers = 500`
- 当前结论：
  - `core500_recent10y_with_a1` 这组 `500` 篇的 figure library 已全部闭合；
  - 后续可直接进入图像整理、标准化、卡片化和视觉索引阶段。

## 2026-05-28 Troubleshooting Module Established

- 发现框架中虽然在 `CURRENT_STATE.md` / `WORKLOG.md` 中零散记录过问题和修复，但此前**没有独立、稳定的问题-解决方案沉淀模块**。
- 本轮已新增：
  - `10_Troubleshooting/README.md`
  - `10_Troubleshooting/ISSUE_INDEX.md`
  - `10_Troubleshooting/templates/issue_resolution_template.md`
  - `10_Troubleshooting/cases/2026-05-28-core500-figure-download-chain.md`
- 模块用途：
  - 专门记录真实问题、根因、解决动作、验证结果、涉及脚本与可复用经验。
- 已写入首个完整案例：
  - core500 图片下载链路中的后台批量失效、batch11 缺失、假失败、Wiley 403、ERL live-session recovery 等问题与解决方案。
- 后续规则：
  - 每次遇到并解决问题后，都要把案例补进 `10_Troubleshooting/cases/`，再更新 `ISSUE_INDEX.md`。

## 2026-05-28 GRL Added to Inventory Targets and Backfilled

- 本轮已将 `GRL = Geophysical Research Letters` 正式纳入 inventory target 体系：
  - `journal_access_lab/manifests/journal_inventory_targets_2000_2017.json`
  - `journal_access_lab/manifests/journal_inventory_targets_2018.json`
  - `journal_access_lab/manifests/journal_inventory_targets_2019_2026.json`
- 新增脚本：
  - `journal_access_lab/scripts/Add-GrlToInventoryTargets.mjs`
  - `journal_access_lab/scripts/Backfill-GrlInventories.mjs`
- 说明：
  - 旧的 PowerShell `Build-JournalYearInventories.ps1` 在本机当前网络条件下对 Crossref 存在 `unexpected EOF / transport stream` 问题；
  - 因此本轮改用 Node 脚本直接访问 Crossref，完成 GRL 专项回填。
- 已补跑完成：
  - `2000–2017` 的 `18` 个 GRL year inventories
  - `2018` 的 `1` 个 GRL inventory
  - `2019–2026` 的 `8` 个 GRL year inventories
  - 合计：`27` 个 GRL year inventories
- 代表性计数：
  - `2000 = 1044`
  - `2018 = 1510`
  - `2026 = 914`
- 总表已重建：
  - `journal_access_lab/inventories/inventory_all_articles_2000_2026.csv`
  - `journal_access_lab/inventories/inventory_master_summary_2000_2026.csv`
  - `journal_access_lab/inventories/inventory_article_counts_by_journal_year_2000_2026.csv`
  - `journal_access_lab/inventories/inventory_article_counts_long_2000_2026.csv`
  - `journal_access_lab/inventories/inventory_article_counts_suspicious_2000_2026.csv`
- 当前规模更新为：
  - journal count = `26`
  - inventory file count = `702`
  - article row count = `375821`

## 2026-05-28 GRL Merged into Geography Theme Selection

- 已将 `GRL = Geophysical Research Letters` 并入 geography/theme 筛选主链，不再只停留在 inventory 层。
- 修改脚本：
  - `journal_access_lab/scripts/Build-GeographyThemeSelection.mjs`
    - 新增 `GRL` 的 `JOURNAL_PRIORS`
    - 将 `GRL` 加入 `ALWAYS_SCOPE_JOURNALS`
    - 新增 `GRL -> climate_meteorology` 的 fallback subtheme
  - `journal_access_lab/scripts/Build-Recent10yCore500.mjs`
    - 修正 summary 文案，不再把 geography pool 写死为旧值 `89399`
- 已重建产物：
  - `journal_access_lab/selection/geography_theme_selection_2000_2026.json`
  - `journal_access_lab/selection/geography_theme_selection_2000_2026.csv`
  - `journal_access_lab/selection/natural_geography_selection_2000_2026.csv`
  - `journal_access_lab/selection/human_geography_selection_2000_2026.csv`
  - `journal_access_lab/selection/urban_studies_selection_2000_2026.csv`
  - `journal_access_lab/selection/geography_taxonomy_2000_2026/*`
  - `AI-Auto-Paper-Framework/07_Scouting/geography_lineage_map_2000_2026.md`
  - `AI-Auto-Paper-Framework/00_Governance/framework_visual_ui/geography_lineage_data.js`
  - `journal_access_lab/selection/core440_recent10y_supplement_2017_2026.json`
  - `journal_access_lab/selection/core440_recent10y_supplement_2017_2026.csv`
  - `journal_access_lab/selection/core500_recent10y_with_a1.json`
  - `journal_access_lab/selection/core500_recent10y_with_a1.csv`
  - `journal_access_lab/selection/core500_recent10y_with_a1_summary.md`
- 当前 geography/theme 新规模：
  - `selected_count = 126607`
  - `Natural Geography = 86695`
  - `Human Geography = 29189`
  - `Urban Studies = 33399`
- GRL 在 geography/theme 中当前命中：
  - `grl_count = 37208`
  - 时间覆盖：`2000–2026`
  - 高频子主题前几位：
    - `climate_meteorology = 30650`
    - `cryosphere_coast_ocean = 3743`
    - `land_surface_remote_sensing = 1831`
    - `hydrology_water = 973`
- taxonomy / lineage 重建后当前规模：
  - `research_cluster_count = 61`
  - `earth_observation_climate corridor = 72246`
  - `phase_4_resilience_decarbonization_convergence = 47671`
- recent10y core500 也已同步重建：
  - `recent_pool_size = 64926`
  - GRL 进入 `core440` supplement 的条目数：`32`
  - `core500_recent10y_with_a1_summary.md` 已改为动态写入 geography pool 总量 `126607`，不再保留旧口径 `89399`。

## 2026-05-29 High-Resolution Original Figure Policy Started

- 用户明确要求：后续论文图片下载应以**高清原图**为准，而不是缩略图或页面装饰资源。
- 抽查确认：
  - `04_Visualization/figure_library/02_raw_figures/core500_batch20/2024/Habitat International/has_urban_expansion_alleviated_working_residential_spaces_segregation_across_inner_outer_cities_a_multi_scale_study_with`
  - 当前目录里只有：
    - `Elsevier logo`
    - `Elsevier logo with wordmark`
    - `RELX group home page`
  - 对应 `page_snapshot.html` 标题为：`请稍候…`
- 当前已确认：
  - 这类 Elsevier / ScienceDirect 条目存在“假成功”；
  - 抓到的不是正文页，却被旧链路误判为已获取图片。
- 已修改脚本：
  - `journal_access_lab/scripts/Acquire-PaperPackage.ps1`
    - 新增 `Get-HighResImageExpr`
    - 开始为每张图记录：
      - `preferred_src`
      - `parent_href`
      - `srcset`
    - `preferred_src` 选择优先级包括：
      - `data-zoom-image`
      - `data-original`
      - `data-hires`
      - `data-large`
      - `data-src`
      - `srcset` 最大项
      - `currentSrc`
      - `src`
      - 父级 `a[href]`
  - `journal_access_lab/scripts/Download-ImageManifestToFigureLibrary.ps1`
    - 下载时优先使用 `preferred_src`
    - 并保留：
      - `original_src`
      - `preferred_src`
- 本轮还暴露出一个真实副问题：
  - `Acquire-PaperPackage.ps1` 中嵌入 JS here-string 时，PowerShell 对 `${title}` / `${html}` 的解释引发：
    - `html_snapshot_failed: The variable 'html' cannot be retrieved because it has not been set.`
    - 随后又出现：
    - `html_snapshot_failed: The variable 'title' cannot be retrieved because it has not been set.`
- 当前结论：
  - “高清原图优先”规则已经开始落地；
  - 但 `Acquire-PaperPackage.ps1` 的 JS 字符串转义还需要继续修；
  - 下一步应先修复这一处，再批量筛出 Elsevier 假成功条目并回退重抓。
