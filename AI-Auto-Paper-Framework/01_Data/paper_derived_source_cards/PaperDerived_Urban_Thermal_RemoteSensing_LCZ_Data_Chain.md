[Backfill]
- backfill_id: BF-2019-URBANCLIMATE-URBAN-THERMAL-REMOTESENSING--01DATA
- source_paper: Exploring the relationship between urban form, land surface temperature and vegetation indices in a subtropical megacity
- source_year: 2019
- source_journal: Urban Climate
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Urban_Thermal_RemoteSensing_LCZ_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: urban thermal environment; remote sensing; LCZ
- key_variables: LST; NDVI; EVI; LCZ; urban form metrics
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：城市热环境遥感与 LCZ 数据链

## 来源论文

- `2019_Urban_Climate_exploring_the_relationship_between_urban_form_land_surface_temperature_and_vegetation_indices_in_a_subtropical_megacity.md`

## 数据链定位

这是一条“热环境遥感 + 植被指数 + 城市形态 + LCZ”的典型城市气候复合数据链。

## 组成

- MODIS / 遥感 LST
- NDVI / EVI
- LCZ map
- 城市形态参数

## 核心变量

- LST
- NDVI
- EVI
- LCZ category
- urban form metrics

## 常见整合方式

- 先建立 LCZ 或形态分区
- 把温度和植被指标统一到同一空间框架
- 再做分区或关系比较

## 对后续研究最有价值的地方

- 适合城市热岛、热风险、建成环境研究
- 适合构造热环境变量包
- 适合服务热环境绘图模板

## 回填建议

- 可作为 `01_Data` 中“热环境复合遥感数据链”样本
- 后续可继续拆：
  - LST 产品卡
  - LCZ 数据与制图卡
