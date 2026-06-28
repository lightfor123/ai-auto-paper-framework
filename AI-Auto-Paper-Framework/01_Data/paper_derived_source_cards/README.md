# 论文反推数据卡

这里存放从高质量论文拆解中反推出来的数据卡。

它和常规 `source_cards/` 的区别是：

- 常规 `source_cards/` 更偏平台级、数据库级、官方入口级。
- 这里更偏论文工作流级，强调：
  - 论文实际使用了什么数据链；
  - 变量是怎么构造的；
  - 多源数据是怎么拼接的；
  - 哪些链条值得正式回填到 `01_Data`。

## 当前状态

当前目录已经包含两层内容：

1. **Gold 论文正式回填卡**
   - 来自已完成的 Gold refined 论文；
   - 当前已覆盖 15 条正式数据链。
2. **剩余 A1 论文候选索引**
   - 文件：`paper_derived_remaining_candidate_backfill_index.md`
   - 用于承接 A1 非 Gold 论文的数据回填候选。

## 当前已正式回填的 15 条数据链

1. `PaperDerived_Urban_Climate_Scenario_Adaptation_Data_Chain.md`
2. `PaperDerived_China_Carbon_Pricing_Cobenefit_Data_Chain.md`
3. `PaperDerived_Urban_Climate_Governance_Data_Materials.md`
4. `PaperDerived_Urban_Thermal_RemoteSensing_LCZ_Data_Chain.md`
5. `PaperDerived_China_LandUse_SSP_RCP_GCAM_FLUS_Chain.md`
6. `PaperDerived_Urban_Climate_CaseStudy_EvidenceMap_Chain.md`
7. `PaperDerived_GI_Planning_Multisource_GIS_Chain.md`
8. `PaperDerived_China_Urban_AirQuality_Form_Data_Chain.md`
9. `PaperDerived_JingJinJi_MRIO_Carbon_Water_Network_Chain.md`
10. `PaperDerived_China_Rural_Energy_Transition_Emission_Impact_Chain.md`
11. `PaperDerived_China_Agriculture_LandUse_Environmental_Intensity_Chain.md`
12. `PaperDerived_Global_Urban_Transformation_Governance_Material_Chain.md`
13. `PaperDerived_HongKong_LULC_LST_RemoteSensing_GWR_Chain.md`
14. `PaperDerived_Microclimate_Monitoring_Urban_Morphology_Chain.md`
15. `PaperDerived_Wetland_Cooling_RemoteSensing_Chain.md`

## 使用方式

当论文拆解暴露出高价值数据来源时：

1. 先判断它是平台级数据源，还是论文级复合数据链。
2. 平台级优先进 `source_cards/`。
3. 复合数据链优先进这里。
4. 如果某条链反复出现，再进一步升级成：
   - 更细的变量卡；
   - 方法卡；
   - 图表模板；
   - `01_Data` 主表条目。
