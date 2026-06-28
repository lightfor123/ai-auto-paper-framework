[Backfill]
- backfill_id: BF-2019-CITIES-CHINA-URBAN-AIRQUALITY-FORM-01DATA
- source_paper: Effects of urban form on air quality in China: An analysis based on the spatial autoregressive model
- source_year: 2019
- source_journal: Cities
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_China_Urban_AirQuality_Form_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: China; urban form; air quality; spatial econometrics
- key_variables: AQI; PM2.5; PM10; CO; SO2; NO2; O3; urban form metrics
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：中国城市空气质量与形态数据链

## 来源论文

- `2019_Cities_effects_of_urban_form_on_air_quality_in_china_an_analysis_based_on_the_spatial_autoregressive_model.md`

## 数据链定位

这是一条“空气质量指标 + 城市形态指标 + 空间权重”的中国城市级复合数据链。

## 组成

- AQI
- 六类污染物指标
- 城市形态指标
- 城市级空间关系

## 核心变量

- AQI
- PM2.5 / PM10 / SO2 / NO2 / O3 / CO
- urban form metrics

## 常见整合方式

- 先把污染指标和形态指标统一到城市尺度
- 再构造空间权重
- 进入 Moran's I 与 SAR 等模型

## 对后续研究最有价值的地方

- 适合中国城市环境研究
- 适合空气质量与建成环境联动分析
- 适合空间计量论文

## 回填建议

- 可作为 `01_Data` 中“中国城市空气质量 + 建成环境指标”条目
- 后续可继续拆：
  - 中国 AQI / 污染物变量包
  - 城市形态指标构造卡
