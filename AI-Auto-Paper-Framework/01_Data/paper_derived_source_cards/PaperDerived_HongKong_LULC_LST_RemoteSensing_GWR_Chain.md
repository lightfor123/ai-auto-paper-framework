[Backfill]
- backfill_id: BF-2020-URBANCLIMATE-HONGKONG-LULC-LST-REMOTESENS-01DATA
- source_paper: Effects of land use and land cover pattern on urban temperature variations: A case study in Hong Kong
- source_year: 2020
- source_journal: Urban Climate
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_HongKong_LULC_LST_RemoteSensing_GWR_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: Hong Kong; urban temperature; LULC; GWR
- key_variables: LST; hotspot pattern; LULC classes; NDBI; NDVI; NDWI; NDBaI; elevation; wind speed
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：香港 LULC-LST 遥感与 GWR 数据链

## 来源论文

- `2020_Urban_Climate_effects_of_land_use_and_land_cover_pattern_on_urban_temperature_variations_a_case_study_in_hong_kong.md`

## 数据链定位

这是一条“LULC 分类 + LST + 遥感指数 + 地形/气象因子 + GWR”的标准城市热环境空间异质性数据链。

## 组成

- 卫星影像
- LST 数据
- LULC 分类结果
- NDBI / NDVI / NDWI / NDBaI 等遥感指数
- elevation、wind speed 等地理气象因子

## 核心变量

- LST
- hotspot pattern
- LULC classes
- multiple remote sensing indices
- elevation
- wind speed

## 常见整合方式

- 先从影像中提取 LULC 与多个遥感指数
- 再与 LST 和地形/气象因子对齐到统一空间单元
- 最后比较 OLS 与 GWR 下的空间异质性结果

## 对后续研究最有价值的地方

- 适合服务热环境、LULC、建成环境和空间异质性研究
- 适合构造“统一遥感指标组 + GWR”的方法链
- 适合回填 `03_Methods` 和 `04_Visualization`

## 回填建议

- 可作为 `01_Data` 中“LULC + LST + 遥感指数 + GWR”正式样本卡
- 后续可继续扩：
  - 常用热环境遥感指数表
  - GWR 输入变量整理模板
  - 香港或高密度城市热环境比较卡
