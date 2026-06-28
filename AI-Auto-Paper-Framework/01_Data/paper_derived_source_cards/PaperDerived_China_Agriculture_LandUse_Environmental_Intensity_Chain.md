[Backfill]
- backfill_id: BF-2018-NATURESUSTAI-CHINA-AGRICULTURE-LANDUSE-EN-01DATA
- source_paper: Progress towards sustainable intensification in China challenged by land-use change
- source_year: 2018
- source_journal: Nature Sustainability
- source_asset_depth: HTML+PDF
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_China_Agriculture_LandUse_Environmental_Intensity_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: China; agriculture; land use; environmental intensity
- key_variables: crop production; cropland area; irrigation water; nitrogen surplus; phosphorus surplus; greenhouse gas emissions
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：农业生产—土地利用—环境强度链

## 来源论文

- `2018_Nature_Sustainability_progress_towards_sustainable_intensification_in_china_challenged_by_land_use_change.md`

## 数据链定位

这是一条“农业产出 -> 资源投入 -> 污染与温室气体 -> 土地利用变化”的农业可持续集约化数据链。

## 组成

- 农业产量数据
- cropland 与土地利用变化数据
- 灌溉、水资源和养分投入数据
- 温室气体排放参数
- 生产强度与环境强度指标

## 核心变量

- crop production
- cropland area
- irrigation water use
- nitrogen and phosphorus surplus
- greenhouse gas emissions
- environmental intensity per unit output

## 常见整合方式

- 先把农业产出、耕地和投入数据统一到地区与年度尺度
- 再计算单位产出环境强度与总量变化
- 必要时进一步做管理改善与土地利用变化的反事实拆分

## 对后续研究最有价值的地方

- 适合服务中国土地利用、农业环境效率与可持续 intensification 研究
- 适合构造“产出增长并不自动等于环境改善”的反向叙事
- 适合回填土地利用和农业环境复合变量构造方法

## 回填建议

- 可作为 `01_Data` 中“农业生产—土地利用—环境强度链”的正式样本卡
- 后续可继续扩：
  - cropland/base map 来源
  - 水肥投入平台
  - 农业温室气体估算参数
