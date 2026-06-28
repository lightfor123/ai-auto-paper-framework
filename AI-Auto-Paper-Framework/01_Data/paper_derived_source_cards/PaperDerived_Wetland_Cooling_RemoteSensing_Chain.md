[Backfill]
- backfill_id: BF-2019-LANDSCAPEAND-WETLAND-COOLING-REMOTESENSIN-01DATA
- source_paper: Quantifying the cooling-effects of urban and peri-urban wetlands using remote sensing data: Case study of cities of Northeast China
- source_year: 2019
- source_journal: Landscape and Urban Planning
- source_asset_depth: HTML only
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Wetland_Cooling_RemoteSensing_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: wetland cooling; remote sensing; blue-green infrastructure
- key_variables: NCCI; NCEI; wetland area; shape complexity; hydrologic connectivity; surrounding building density; surrounding building height
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：湿地冷却效应遥感链

## 来源论文

- `2019_Landscape_and_Urban_Planning_quantifying_the_cooling_effects_of_urban_and_peri_urban_wetlands_using_remote_sensing_data_case_study_of_cities_of_north.md`

## 数据链定位

这是一条“LST 反演 -> 湿地/绿地分类 -> 斑块几何与连通性 -> 冷却效应量化”的蓝绿空间冷却效应遥感链。

## 组成

- Landsat-8 TIRS 或同类热红外影像
- LST 结果
- 湿地/绿地分类图
- 周边建成环境参数
- 水文连通性信息

## 核心变量

- NCCI
- NCEI
- wetland area
- shape complexity
- hydrologic connectivity
- surrounding building density and height

## 常见整合方式

- 先由热红外影像反演地表温度
- 再在湿地斑块尺度计算冷却强度或范围
- 最后把冷却效果与斑块几何、连通性和周边建成环境因素连接起来

## 对后续研究最有价值的地方

- 适合服务湿地、河流、绿地等蓝绿空间冷却效应研究
- 适合回填 `04_Visualization` 的冷却效应图组
- 适合作为“遥感热环境链”的专题扩展

## 回填建议

- 可作为 `01_Data` 中“湿地/蓝绿空间冷却效应遥感链”的正式样本卡
- 后续可继续扩：
  - 斑块几何指标表
  - 冷却效应计算模板
  - 连通性与周边建成环境参数提取卡
