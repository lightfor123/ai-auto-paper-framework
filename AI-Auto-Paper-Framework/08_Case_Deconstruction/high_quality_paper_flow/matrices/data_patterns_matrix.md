# 数据模式矩阵

| 模式 | 代表论文 | 数据来源特征 | 变量构造特征 | 数据整合方式 | 优先回填 |
|---|---|---|---|---|---|
| 城市气候情景-适应链 | `2018_Nature_Climate_Change_diurnal_interaction_between_urban_expansion_climate_change_and_adaptation_in_us_cities.md` | 城市扩张参数 + 气候情景 + 适应措施参数 | 昼夜升温、适应效应与交互效应比较 | 多情景输入进入统一城市气候模拟 | `01_Data` `03_Methods` |
| 中国政策 co-benefit 数据链 | `2018_Nature_Climate_Change_air_quality_co_benefits_of_carbon_pricing_in_china.md` | 宏观政策情景 + 排放 + 空气质量 + 健康估值 | 从排放变化推到健康收益 | 跨尺度情景耦合 | `01_Data` `03_Methods` |
| 城市治理材料链 | `2020_Nature_Climate_Change_accountability_and_data_driven_urban_climate_governance.md` | GHG inventories + vulnerability assessments + reporting platforms | 将治理材料编码为 accountability 框架 | 平台、报告与治理材料归类整合 | `01_Data` `05_Writing` |
| 城市级热环境遥感链 | `2019_Urban_Climate_exploring_the_relationship_between_urban_form_land_surface_temperature_and_vegetation_indices_in_a_subtropical_megacity.md` | 遥感地表温度 + 植被指数 + 城市形态 | 遥感指标与形态指标联动 | 栅格与城市建成环境拼接 | `01_Data` `04_Visualization` |
| 土地利用长期情景链 | `2018_Global_Environmental_Change_land_use_projections_in_china_under_global_socioeconomic_and_emission_scenarios_utilizing_a_scenario_based_land_use_chan.md` | 全球情景 + 中国土地利用数据 | SSP/RCP 到区域土地变化映射 | 全球模型与本地空间模拟耦合 | `01_Data` `03_Methods` |
| 案例库证据地图链 | `2019_Nature_Climate_Change_learning_about_urban_climate_solutions_from_case_studies.md` | 已发表 case studies 与项目材料 | solution typology 与 evidence gaps 编码 | 文献级案例统一编码 | `01_Data` `02_Story` |
| 多源 GIS 规划图层链 | `2019_Environmental_Research_Letters_a_green_infrastructure_spatial_planning_model_for_evaluating_ecosystem_service_tradeoffs_and_synergies_across_three_coas.md` | 生态服务、脆弱性、可达性、空气质量、热环境图层 | hotspot、trade-off、synergy 评分 | GIS 图层标准化 + stakeholder weighting | `01_Data` `04_Visualization` |
| 城市空气质量空间计量链 | `2019_Cities_effects_of_urban_form_on_air_quality_in_china_an_analysis_based_on_the_spatial_autoregressive_model.md` | AQI/污染物 + 城市形态指标 | 多指标城市形态量化 | 城市级指标标准化与空间匹配 | `01_Data` `03_Methods` |
| 城市群资源网络链 | `2019_One_Earth_mapping_carbon_and_water_networks_in_the_north_china_urban_agglomeration.md` | MRIO + carbon + water + intercity trade | embodied flow 与网络角色识别 | 城市级投入产出与资源环境流整合 | `01_Data` `03_Methods` |
| 中国农村能源转型链 | `2019_Nature_Communications_impacts_of_air_pollutants_from_rural_chinese_households_under_the_rapid_residential_energy_transition.md` | 居民能源消费 + 排放因子 + 暴露与健康参数 | 从燃料结构变化推到污染与健康影响 | 能源消费、排放、大气响应与健康估值耦合 | `01_Data` `03_Methods` |
| 农业可持续多指标链 | `2018_Nature_Sustainability_progress_towards_sustainable_intensification_in_china_challenged_by_land_use_change.md` | 农业生产 + 土地利用 + 水 + 氮磷 + GHG | 总量与环境强度并行构造 | 生产、资源和土地利用多指标统一时空框架 | `01_Data` `03_Methods` |
| 城市世纪概念材料链 | `2019_Nature_Sustainability_sustainability_and_resilience_for_transformation_in_the_urban_century.md` | 全球城市化统计 + SDG/政策框架材料 | sustainability / resilience / transformation 关系编码 | 理论与政策材料整合 | `01_Data` `02_Story` |
| 香港热环境 LULC-GWR 链 | `2020_Urban_Climate_effects_of_land_use_and_land_cover_pattern_on_urban_temperature_variations_a_case_study_in_hong_kong.md` | 遥感 LST + LULC 分类 + 遥感指数 + 气象地理因子 | hotspot、NDBI/NDVI/NDWI 等组合构造 | 遥感分类、指数和气象因子统一空间单元 | `01_Data` `03_Methods` |
| 微气候实测形态参数链 | `2018_Building_and_Environment_study_on_correlation_between_air_temperature_and_urban_morphology_parameters_in_built_environment_in_northern_china.md` | field measurement + met station + GIS morphology | 多温度指标与形态参数配对 | 点位实测、气象和 GIS 参数严格对齐 | `01_Data` `03_Methods` |
| 湿地冷却效应遥感链 | `2019_Landscape_and_Urban_Planning_quantifying_the_cooling_effects_of_urban_and_peri_urban_wetlands_using_remote_sensing_data_case_study_of_cities_of_north.md` | Landsat TIRS + 湿地分类 + 建成环境特征 | NCCI/NCEI 与 shape/connectivity 构造 | 遥感温度、斑块属性和周边环境统一分析 | `01_Data` `04_Visualization` |
