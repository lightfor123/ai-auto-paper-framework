[Backfill]
- backfill_id: BF-2018-GLOBALENVIRO-CHINA-LANDUSE-SSP-RCP-GCAM-F-01DATA
- source_paper: Land use projections in China under global socioeconomic and emission scenarios utilizing a scenario-based land use change assessment framework
- source_year: 2018
- source_journal: Global Environmental Change
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_China_LandUse_SSP_RCP_GCAM_FLUS_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: China; land use; SSP-RCP; scenario modelling
- key_variables: crop; forest; bioenergy; carbon regime; socioeconomic drivers
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：中国土地利用长期情景链

## 来源论文

- `2018_Global_Environmental_Change_land_use_projections_in_china_under_global_socioeconomic_and_emission_scenarios_utilizing_a_scenario_based_land_use_chan.md`

## 数据链定位

这是一条“全球情景 -> 中国土地利用 -> 空间模拟”的长期情景数据链。

## 组成

- SSP / RCP 全球情景
- GCAM 或同类全球模型
- 中国土地利用基础数据
- FLUS 或同类空间土地利用模拟框架

## 核心变量

- crop
- forest
- bioenergy
- carbon regime
- socioeconomic drivers

## 常见整合方式

- 从全球情景抽取宏观驱动
- 下推到中国国土变化逻辑
- 再用空间模拟框架实现空间化表达

## 对后续研究最有价值的地方

- 适合土地利用变化、情景分析、国土模拟
- 适合中国长期环境变化研究
- 适合把全球情景写成中国论文

## 回填建议

- 可作为 `01_Data` 中“情景驱动土地利用链”样本
- 后续可继续拆：
  - SSP / RCP 情景变量卡
  - 中国土地利用底图卡
