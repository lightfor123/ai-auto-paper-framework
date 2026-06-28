[Backfill]
- backfill_id: BF-2019-NATURECOMMUN-CHINA-RURAL-ENERGY-TRANSITIO-01DATA
- source_paper: Impacts of air pollutants from rural Chinese households under the rapid residential energy transition
- source_year: 2019
- source_journal: Nature Communications
- source_asset_depth: HTML+PDF
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_China_Rural_Energy_Transition_Emission_Impact_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: China; rural households; energy transition; emissions impact
- key_variables: fuel structure; pollutant emissions; population-weighted PM2.5 exposure; avoided deaths; climate forcing
- evidence_note: derived from gold refined packet and gold data provenance pass
- followup_action: may later split into narrower variable cards or method cards if repeated across more papers
[/Backfill]
# 论文反推数据卡：农村能源转型与空气污染影响链

## 来源论文

- `2019_Nature_Communications_impacts_of_air_pollutants_from_rural_chinese_households_under_the_rapid_residential_energy_transition.md`

## 数据链定位

这是一条“中国农村居民能源消费 -> 排放 -> 空气质量 -> 健康与气候影响”的复合数据链。

## 组成

- 农村居民能源消费结构数据
- 不同燃料的排放因子
- 空气质量响应或暴露估计参数
- 人口与健康损失参数
- 气候强迫或相关影响参数

## 核心变量

- fuel structure
- residential energy transition
- pollutant emissions
- population-weighted PM2.5 exposure
- avoided deaths
- climate forcing indicators

## 常见整合方式

- 先把农村家庭燃料使用结构标准化到区域或全国尺度
- 再通过排放因子推导污染物排放
- 再把排放结果映射到暴露、健康或气候影响结果

## 对后续研究最有价值的地方

- 适合服务中国能源转型与环境 co-benefit 研究
- 适合构造“能源结构变化 -> 环境/健康收益”的机制链
- 适合回填 `05_Writing` 中政策 co-benefit 的表达样本

## 回填建议

- 可作为 `01_Data` 中“中国农村能源转型与环境影响链”的正式样本卡
- 后续可继续扩：
  - 家庭能源调查源
  - 排放因子来源
  - 暴露与健康估值参数表
