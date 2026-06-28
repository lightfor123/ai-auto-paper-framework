# 论文拆解：Cool planning

## 闸门定位

- 出版商路线：Elsevier / ScienceDirect
- 期刊：Cities
- 文章：Cool planning: How urban planning can mainstream responses to climate change
- DOI：10.1016/j.cities.2020.102651
- 本文件性质：publisher smoke test 的最小结构化拆解包，不是 Gold refined 精修稿。

## 资产证据

- HTML：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/page_snapshot.html`
- PDF：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/cities_cool_planning_mainstream_climate_change.script.pdf`
- PDF 校验：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/pdf_validation.json`
- 首页渲染：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15/2021/Cities/cities_cool_planning_mainstream_climate_change/page1_render.png`
- 高清图：`journal_access_lab/output/publisher_smoke_non_nature_2026-06-15_raw_figures/2021/Cities/cities_cool_planning_mainstream_climate_change/download_manifest.json`

## 获取结论

- 正文 HTML：通过。
- 真 PDF：通过，`%PDF-1.7`，14 页，2,573,404 bytes。
- PDF 路线：ScienceDirect `pdfft` 页面必须在 Edge CDP 会话内捕获 `pdf.sciencedirectassets.com/.../main.pdf` 响应体；通用下载器会拿到 HTML 包装页或卡在下载行为。
- 高清图：通过，11/11 为 `_lrg.jpg`，最大宽度 3160 px，非缩略图或页面截图。

## 一句话主线

这篇文章把气候变化行动拆成适应和减缓两条线，论证城市规划需要把水敏感城市设计、生物亲和城市主义、能源与交通低碳创新等工具纳入战略和法定规划过程。

## 研究问题

- 城市规划怎样同时承接气候适应和减缓，而不是把两者分散到不同政策部门。
- 已经出现的低碳和韧性创新，如何从示范案例变成常规规划工具。
- 不同城市空间结构和交通能源模式下，哪些规划抓手更适合被制度化。

## 数据与证据类型

- 文章以综述、政策分析和案例论证为主，不是单一计量识别论文。
- 核心证据包括全球财富与排放脱钩趋势、城市密度与交通能源消耗关系、示范项目照片、以及城市规划工具的概念框架。
- 适合回填到框架的类别：规划工具、城市气候治理、低碳交通、城市形态与能源使用、适应与减缓整合。

## 方法链

1. 先界定气候适应与减缓在城市规划中的共同入口。
2. 用水敏感城市设计和生物亲和城市主义说明适应工具如何进入规划。
3. 用能源、交通和城市形态材料说明减缓工具如何进入规划。
4. 以 Urban Fabrics 理论组织不同城市空间类型中的规划响应。
5. 将示范案例和图表证据串联成“创新如何主流化”的政策叙事。

## 图表角色

- 图 1-3：支撑脱钩、能源消耗和城市形态之间的关系，是文章的宏观证据层。
- 照片 1-2：展示规划工具的实体化场景，帮助把概念落到示范项目。
- 附录图：补充概念链和案例支撑，可作为深拆时的二级证据。

## 可回填位置

- `02_Story`：适应与减缓整合、规划主流化叙事。
- `03_Methods`：综述型/框架型论文的方法链模板。
- `04_Visualization`：ScienceDirect `_lrg.jpg` 高清图获取规则，以及城市规划图表的证据分工。
- `05_Writing`：以政策工具和示范案例组织 argument 的写法。
- `06_Standards`：Elsevier / ScienceDirect 的 HTML、PDF、figure 获取闸门标准。

## 当前状态

- Elsevier / ScienceDirect / Cities 单篇 smoke test 已满足：HTML + 真 PDF + 高清主图 + 最小结构化拆解。
- 不能外推为整个 Elsevier 已全通；下一步仍需 Cell Press 或其它 Elsevier 子刊各取一篇有机构 PDF 权限的样本复测。
