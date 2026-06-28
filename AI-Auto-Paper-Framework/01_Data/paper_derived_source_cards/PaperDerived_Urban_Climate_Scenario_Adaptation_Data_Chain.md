[Backfill]
- backfill_id: BF-2018-NATURECLIMAT-URBAN-CLIMATE-SCENARIO-ADAPT-01DATA
- source_paper: Diurnal interaction between urban expansion, climate change and adaptation in US cities
- source_year: 2018
- source_journal: Nature Climate Change
- source_asset_depth: HTML+PDF
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Urban_Climate_Scenario_Adaptation_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: urban climate; adaptation; scenario analysis
- key_variables: urban expansion intensity; daytime warming; nighttime warming; adaptation option response; interaction effect
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：城市气候情景与适应参数链

## 来源论文

- `2018_Nature_Climate_Change_diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_us_cities.md`

## 数据链定位

这不是单一数据库，而是一条用于城市气候情景分析的复合数据链。

## 组成

- 城市扩张参数
- 气候变化情景输入
- 城市适应措施参数
- 温度响应与昼夜差异输出

## 核心变量

- urban expansion intensity
- daytime warming
- nighttime warming
- adaptation option response
- interaction effect

## 常见整合方式

- 先定义情景
- 再把扩张、气候、适应参数写入统一城市气候模型
- 最后比较单独效应与交互效应

## 对后续研究最有价值的地方

- 适合做“城市扩张 + 气候变化 + 适应”三位一体研究
- 适合服务热风险、热适应和政策场景论文

## 回填建议

- 可作为 `01_Data` 中“情景数据链”类型样本
- 后续可继续拆成：
  - 城市适应参数库
  - 常见情景输入卡
