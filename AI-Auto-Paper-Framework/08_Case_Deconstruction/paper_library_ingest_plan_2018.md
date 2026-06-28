# 2018 年论文库入库与拆解计划

## 目标

从 `2018` 年开始，建立 D 盘真实论文库，并把每篇论文按以下顺序处理：

1. 能下载 `PDF` 的，优先保存 `PDF`
2. 同时保存文章 `HTML` 页面快照或文章链接
3. 如果确实拿不到 `PDF/HTML`，尽量保存图片资产
4. 入库完成后进入拆解环节

## D 盘论文库结构

建议根目录：

- `<PAPER_LIBRARY>`

结构规则：

- `<PAPER_LIBRARY>\<年份>\<期刊>\<论文slug>\`

每篇论文目录内至少包含：

- `metadata.json`
- `article_url.txt`
- `acquisition_status.json`
- `*.pdf`（如可下载）
- `page_snapshot.html`（如可保存）
- `image_manifest.json`（如抓到图片）

## 首批 2018 入库对象

### 1. Nature Climate Change

- 标题：`Diurnal interaction between urban expansion, climate change and adaptation in US cities`
- DOI：`10.1038/s41558-018-0320-9`
- 当前仓库状态：
  - 已有摘要级首轮拆解
  - 本轮目标：补齐真实全文资产，推进到全文级拆解

### 2. Applied Energy

- 标题：`The impact of building operations on urban heat/cool islands under urban densification: A comparison between naturally-ventilated and air-conditioned buildings`
- 当前状态：
  - 在直连 `Edge` 批量实测中已出现 `HTML + PDF` 成功样本
  - 本轮目标：落到 D 盘论文库并建立新拆解条目

## 与拆解模块的衔接

### 已有拆解文件，待升级

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\NatClimChange_2018_Diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_US_cities.md`

### 待新增拆解文件

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\AppliedEnergy_2018_Impact_of_building_operations_on_urban_heat_cool_islands_under_urban_densification.md`

## 当前执行规则

- 期刊访问继续使用本机 `Edge` 直连环境
- 不走代理
- `ScienceDirect / Elsevier` 若自动化抓取不稳，至少保留：
  - 文章链接
  - 已成功获得的 `PDF` 路径
  - 页面快照或图片清单

## 下一步

1. 建立 `<PAPER_LIBRARY>`
2. 运行 2018 首批采集脚本
3. 检查每篇论文的 `PDF / HTML / 图片` 保存结果
4. 更新对应拆解文件状态
