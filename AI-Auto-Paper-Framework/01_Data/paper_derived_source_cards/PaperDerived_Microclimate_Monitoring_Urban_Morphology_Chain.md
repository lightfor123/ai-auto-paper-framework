[Backfill]
- backfill_id: BF-2018-BUILDINGANDE-MICROCLIMATE-MONITORING-URBA-01DATA
- source_paper: Study on correlation between air temperature and urban morphology parameters in built environment in northern China
- source_year: 2018
- source_journal: Building and Environment
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Microclimate_Monitoring_Urban_Morphology_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: microclimate monitoring; urban morphology; built environment
- key_variables: Tmax; Tmin; Tavg; Tavg-day; Tavg-night; GnPR; SVF; PAVE; BDG
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：微气候实测与城市形态参数链

## 来源论文

- `2018_Building_and_Environment_study_on_correlation_between_air_temperature_and_urban_morphology_parameters_in_built_environment_in_northern_china.md`

## 数据链定位

这是一条“点位气温实测 + 邻近气象站 + GIS 形态参数”的微尺度建成环境数据链。

## 组成

- 多点位气温监测
- 邻近气象站背景数据
- 建成环境 GIS 图层
- 城市形态参数

## 核心变量

- Tmax / Tmin / Tavg / Tavg-day / Tavg-night
- GnPR
- SVF
- PAVE
- BDG
- other morphology metrics

## 常见整合方式

- 先在点位尺度整理实测气温时间序列
- 再把周边 GIS 形态参数按缓冲区或样点关联
- 最后进入相关、回归或 parametric study

## 对后续研究最有价值的地方

- 适合服务局地热环境、街区尺度建成环境与微气候研究
- 适合作为“遥感热环境链”之外的地面观测补充链
- 适合回填 `01_Data` 与 `03_Methods` 的点位实测样本

## 回填建议

- 可作为 `01_Data` 中“微气候实测 + 形态参数”正式样本卡
- 后续可继续扩：
  - 缓冲区尺度参数提取方法
  - 点位监测方案模板
  - 常用形态参数解释卡
