# 扩容正式获取队列（2018-2026）

说明：
- 这是一版 200+ 的正式获取队列，用来支撑 D 盘论文库的批量建设。
- 基础池不是只看 P1，而是采用 `selection_score >= 42`，即 `P1 + 强 P2`。
- 仍保留分布控制，避免队列被少数期刊完全淹没。

## 当前规则

- 基础池：`selection_score >= 42`
- 每年最多 `28` 篇
- 同刊同年最多 `3` 篇
- 同刊全阶段最多 `12` 篇
- 获取顺序：`A1 -> A2 -> A3`

- 总条目数：**206**
- 机器清单：`<PROJECT_ROOT>/journal_access_lab\selection\expanded_acquisition_queue_2018_2026.json`
- manifest：`<PROJECT_ROOT>/journal_access_lab\manifests\expanded_acquisition_manifest_2018_2026.json`

## 获取优先级

- `A1`：前 60 篇，立即获取
- `A2`：第 61-140 篇，A1 后继续
- `A3`：其余扩展队列

## 2018 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A1 | 2018 | Nature Climate Change | Diurnal interaction between urban expansion, climate change and adaptation in US cities | 城市形态与建成环境 / 适应与韧性治理 | 58 | 10.1038/s41558-018-0320-9 |
| A1 | 2018 | Urban Climate | Urban Green Infrastructure as a tool for urban heat mitigation: Survey of research methodologies and findings across different climatic regions | 城市气候与热风险 / 城市形态与建成环境 / 城市可持续与系统转型 | 58 | 10.1016/j.uclim.2018.02.001 |
| A1 | 2018 | Cities | Spatial patterns of population turnover in a Japanese Regional City for urban regeneration against population decline: Is Compact City policy effective? | 城市形态与建成环境 / 适应与韧性治理 / 遥感监测与评估 | 57 | 10.1016/j.cities.2018.04.012 |
| A1 | 2018 | Sustainable Cities and Society | The selection of compact city policy instruments and their effects on energy consumption and greenhouse gas emissions in the transportation sector: The case of South Korea | 城市形态与建成环境 / 城市碳排放与减排 / 适应与韧性治理 | 56 | 10.1016/j.scs.2017.11.006 |
| A1 | 2018 | Sustainable Cities and Society | The impact of spatial population distribution patterns on CO2 emissions and infrastructure costs in a small Japanese town | 城市形态与建成环境 / 城市碳排放与减排 / 遥感监测与评估 | 55 | 10.1016/j.scs.2018.05.003 |
| A1 | 2018 | Sustainable Cities and Society | Towards sustainable and resilient high density cities through better integration of infrastructure networks | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 55 | 10.1016/j.scs.2018.07.013 |
| A1 | 2018 | Nature Climate Change | Sustainable Development Goals and climate change adaptation in cities | 适应与韧性治理 / 城市可持续与系统转型 | 54 | 10.1038/s41558-018-0098-9 |
| A1 | 2018 | Cities | Examining the effects of the neighborhood built environment on CO2 emissions from different residential trip purposes: A case study in Guangzhou, China | 城市形态与建成环境 / 城市碳排放与减排 / 中国与东亚城市 | 54 | 10.1016/j.cities.2018.03.009 |
| A1 | 2018 | Cities | Urban climate change adaptation: Exploring the implications of future land cover scenarios | 城市气候与热风险 / 适应与韧性治理 | 51 | 10.1016/j.cities.2018.01.014 |
| A1 | 2018 | Urban Climate | Simulations of local heat islands in Zürich with coupled CFD and building energy models | 城市气候与热风险 / 城市形态与建成环境 | 51 | 10.1016/j.uclim.2017.02.003 |
| A1 | 2018 | Urban Climate | Urban heat islands and cooler infrastructure – Measuring near-surface temperatures with hand-held infrared cameras | 城市气候与热风险 / 城市形态与建成环境 | 51 | 10.1016/j.uclim.2017.12.009 |
| A1 | 2018 | Global Environmental Change | Land use projections in China under global socioeconomic and emission scenarios: Utilizing a scenario-based land-use change assessment framework | 城市形态与建成环境 / 城市碳排放与减排 / 中国与东亚城市 | 51 | 10.1016/j.gloenvcha.2018.04.001 |
| A1 | 2018 | Landscape and Urban Planning | ‘Rage against the machine’? The opportunities and risks concerning the automation of urban green infrastructure | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 50 | 10.1016/j.landurbplan.2018.08.012 |
| A1 | 2018 | Landscape and Urban Planning | Conditions and opportunities for green infrastructure – Aiming for green, water-resilient cities in Addis Ababa and Dar es Salaam | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 50 | 10.1016/j.landurbplan.2016.10.008 |
| A1 | 2018 | Landscape and Urban Planning | The challenge of urban poverty for the use of green infrastructure on floodplains and wetlands to reduce flood impacts in intertropical Africa | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 50 | 10.1016/j.landurbplan.2016.09.025 |
| A1 | 2018 | Land Use Policy | Landscape analysis for sustainable land use policy: A case study in the municipality of Popielów, Poland | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 49 | 10.1016/j.landusepol.2018.01.021 |
| A1 | 2018 | Land Use Policy | Myths on local use of natural resources and social equity of land use governance: Reindeer herding in Finland | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 49 | 10.1016/j.landusepol.2018.05.055 |
| A1 | 2018 | Land Use Policy | Sustainability impact assessment tools for land use policy advice: A comparative analysis of five research approaches | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 49 | 10.1016/j.landusepol.2017.11.042 |
| A1 | 2018 | Global Environmental Change | The role of the private sector and citizens in urban climate change adaptation: Evidence from a global assessment of large cities | 城市气候与热风险 / 适应与韧性治理 | 48 | 10.1016/j.gloenvcha.2018.09.012 |
| A1 | 2018 | Global Environmental Change | Identifying effects of land use cover changes and climate change on terrestrial ecosystems and carbon stocks in Mexico | 城市形态与建成环境 / 城市碳排放与减排 | 47 | 10.1016/j.gloenvcha.2018.08.004 |
| A1 | 2018 | Earth's Future | Cooling Effect of Urban Trees on the Built Environment of Contiguous United States | 城市气候与热风险 / 城市形态与建成环境 | 47 | 10.1029/2018ef000891 |
| A1 | 2018 | Nature Sustainability | Air quality–carbon–water synergies and trade-offs in China’s natural gas industry | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-018-0136-7 |
| A1 | 2018 | Nature Sustainability | Increased vegetation growth and carbon stock in China karst via ecological engineering | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-017-0004-x |
| A1 | 2018 | Nature Climate Change | Air quality co-benefits of carbon pricing in China | 城市碳排放与减排 / 中国与东亚城市 | 45 | 10.1038/s41558-018-0139-4 |
| A1 | 2018 | Nature Sustainability | Progress towards sustainable intensification in China challenged by land-use change | 城市可持续与系统转型 / 中国与东亚城市 | 45 | 10.1038/s41893-018-0076-2 |
| A1 | 2018 | Remote Sensing of Environment | Characterizing spatial and temporal trends of surface urban heat island effect in an urban main built-up area: A 12-year case study in Beijing, China | 城市气候与热风险 / 遥感监测与评估 / 中国与东亚城市 | 45 | 10.1016/j.rse.2017.09.019 |
| A1 | 2018 | Building and Environment | Study on correlation between air temperature and urban morphology parameters in built environment in northern China | 城市气候与热风险 / 城市形态与建成环境 / 中国与东亚城市 | 45 | 10.1016/j.buildenv.2017.11.013 |
| A1 | 2018 | Environmental Research Letters | Engagement of scientific community and transparency in C accounting: the Brazilian case for anthropogenic greenhouse gas emissions from land use, land-use change and forestry | 城市形态与建成环境 / 城市碳排放与减排 | 44 | 10.1088/1748-9326/aabb37 |

## 2019 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A1 | 2019 | Cities | Assessing and mapping ecosystem services to support urban green infrastructure: The case of Barcelona, Spain | 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 56 | 10.1016/j.cities.2019.03.016 |
| A1 | 2019 | Nature Sustainability | Sustainability and resilience for transformation in the urban century | 适应与韧性治理 / 城市可持续与系统转型 | 55 | 10.1038/s41893-019-0250-1 |
| A1 | 2019 | Urban Climate | A methodological assessment of extreme heat mortality modeling and heat vulnerability mapping in Dallas, Texas | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 | 55 | 10.1016/j.uclim.2019.100528 |
| A1 | 2019 | One Earth | Mapping Carbon and Water Networks in the North China Urban Agglomeration | 城市碳排放与减排 / 遥感监测与评估 / 中国与东亚城市 | 54 | 10.1016/j.oneear.2019.08.015 |
| A1 | 2019 | Cities | Effects of urban form on air quality in China: An analysis based on the spatial autoregressive model | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 53 | 10.1016/j.cities.2019.01.025 |
| A1 | 2019 | Cities | Exploring the industrial land use efficiency of China's resource-based cities | 城市形态与建成环境 / 城市可持续与系统转型 / 中国与东亚城市 | 53 | 10.1016/j.cities.2019.05.009 |
| A1 | 2019 | Nature Climate Change | Sustainable land use for mitigation | 城市形态与建成环境 / 城市可持续与系统转型 | 51 | 10.1038/s41558-019-0575-9 |
| A1 | 2019 | Urban Climate | Exploring the relationship between urban form, land surface temperature and vegetation indices in a subtropical megacity | 城市气候与热风险 / 城市形态与建成环境 | 51 | 10.1016/j.uclim.2018.11.002 |
| A1 | 2019 | Environmental Research Letters | A green infrastructure spatial planning model for evaluating ecosystem service tradeoffs and synergies across three coastal megacities | 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 50 | 10.1088/1748-9326/ab502c |
| A1 | 2019 | Nature Sustainability | Building sustainability into the Belt and Road Initiative’s Traditional Chinese Medicine trade | 城市可持续与系统转型 / 中国与东亚城市 | 49 | 10.1038/s41893-019-0460-6 |
| A1 | 2019 | One Earth | Urban Land Use: Central to Building a Sustainable Future | 城市形态与建成环境 / 城市可持续与系统转型 | 49 | 10.1016/j.oneear.2019.10.002 |
| A1 | 2019 | Urban Climate | Defining scales of the land use effect to map the urban heat island in a mid-size European city: Rennes (France) | 城市气候与热风险 / 城市形态与建成环境 | 49 | 10.1016/j.uclim.2019.100490 |
| A1 | 2019 | Global Environmental Change | Co-benefits, contradictions, and multi-level governance of low-carbon experimentation: Leveraging solar energy for sustainable development in China | 城市碳排放与减排 / 适应与韧性治理 / 城市可持续与系统转型 / 中国与东亚城市 | 49 | 10.1016/j.gloenvcha.2019.101993 |
| A1 | 2019 | Sustainable Cities and Society | A regional spatial environmental multimedia modeling (RSEMM) approach for assessing the risk of antibiotics in river basin system – a China case study | 适应与韧性治理 / 遥感监测与评估 / 中国与东亚城市 | 48 | 10.1016/j.scs.2019.101624 |
| A1 | 2019 | Earth's Future | Spatial and Temporal Distribution of Greenhouse Gas Emissions From Municipal Wastewater Treatment Plants in China From 2005 to 2014 | 城市碳排放与减排 / 遥感监测与评估 / 城市可持续与系统转型 / 中国与东亚城市 | 48 | 10.1029/2018ef001058 |
| A1 | 2019 | Building and Environment | Designing public squares with green infrastructure to optimize human thermal comfort | 城市气候与热风险 / 城市形态与建成环境 / 城市可持续与系统转型 | 48 | 10.1016/j.buildenv.2018.12.051 |
| A1 | 2019 | Nature Climate Change | Learning about urban climate solutions from case studies | 城市气候与热风险 | 47 | 10.1038/s41558-019-0440-x |
| A1 | 2019 | Sustainable Cities and Society | Price and carbon-based energy flexibility of residential heating and cooling loads using model predictive control | 城市气候与热风险 / 城市碳排放与减排 | 47 | 10.1016/j.scs.2019.101579 |
| A1 | 2019 | Landscape and Urban Planning | Quantifying the cooling-effects of urban and peri-urban wetlands using remote sensing data: Case study of cities of Northeast China | 城市气候与热风险 / 遥感监测与评估 / 中国与东亚城市 | 47 | 10.1016/j.landurbplan.2018.10.015 |
| A1 | 2019 | Nature Sustainability | Emissions and health impacts from global shipping embodied in US–China bilateral trade | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-019-0414-z |
| A1 | 2019 | Sustainable Cities and Society | An energy planning oriented method for analyzing spatial-temporal characteristics of electric loads for heating/cooling in district buildings with a case study of one university campus | 城市气候与热风险 / 遥感监测与评估 | 46 | 10.1016/j.scs.2019.101629 |
| A1 | 2019 | Landscape and Urban Planning | The impairment of environmental sustainability due to rapid urbanization in the dryland region of northern China | 城市形态与建成环境 / 城市可持续与系统转型 / 中国与东亚城市 | 46 | 10.1016/j.landurbplan.2018.10.020 |
| A1 | 2019 | Land Use Policy | Dynamic land use and its policy in response to environmental and social-economic changes in China: A case study of the Jiangsu coast (1750–2015) | 城市形态与建成环境 / 适应与韧性治理 / 中国与东亚城市 | 46 | 10.1016/j.landusepol.2018.12.008 |
| A1 | 2019 | Energy and Buildings | Renovating a house to aim for net-zero energy, thermal comfort, energy self-consumption and behavioural adaptation: A method proposed for ENEMANE HOUSE 2017 | 城市气候与热风险 / 城市碳排放与减排 / 适应与韧性治理 | 46 | 10.1016/j.enbuild.2019.06.041 |
| A1 | 2019 | Nature Climate Change | Integrity of firms’ emissions reporting in China’s early carbon markets | 城市碳排放与减排 / 中国与东亚城市 | 45 | 10.1038/s41558-018-0394-4 |
| A1 | 2019 | Global Environmental Change | Mapping narratives of urban resilience in the global south | 适应与韧性治理 / 遥感监测与评估 | 45 | 10.1016/j.gloenvcha.2019.01.001 |
| A1 | 2019 | Landscape and Urban Planning | Influence of urban form on the cooling effect of a small urban river | 城市气候与热风险 / 城市形态与建成环境 | 45 | 10.1016/j.landurbplan.2018.10.022 |
| A1 | 2019 | Nature Communications | Impacts of air pollutants from rural Chinese households under the rapid residential energy transition | 城市碳排放与减排 / 中国与东亚城市 | 43 | 10.1038/s41467-019-11453-w |

## 2020 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A1 | 2020 | Nature Climate Change | Accountability and data-driven urban climate governance | 城市气候与热风险 / 适应与韧性治理 | 57 | 10.1038/s41558-020-00953-z |
| A1 | 2020 | Urban Climate | Using urban climate modelling and improved land use classifications to support climate change adaptation in urban environments: A case study for the city of Klagenfurt, Austria | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 | 57 | 10.1016/j.uclim.2020.100582 |
| A1 | 2020 | Urban Climate | Prediction of land use changes with Bayesian spatial modeling from the perspective of urban climate | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 | 56 | 10.1016/j.uclim.2019.100569 |
| A1 | 2020 | Urban Climate | Effects of land use and land cover pattern on urban temperature variations: A case study in Hong Kong | 城市气候与热风险 / 城市形态与建成环境 / 中国与东亚城市 | 53 | 10.1016/j.uclim.2020.100693 |
| A2 | 2020 | Sustainable Cities and Society | Increasing green infrastructure-based ecological resilience in urban systems: A perspective from locating ecological and disturbance sources in a resource-based city | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 53 | 10.1016/j.scs.2020.102354 |
| A2 | 2020 | Sustainable Cities and Society | Integrating green infrastructure into spatial planning regulations to improve the performance of urban ecosystems. Insights from an Italian case study | 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 52 | 10.1016/j.scs.2019.101907 |
| A2 | 2020 | Cities | Geographical transformations of urban sprawl: Exploring the spatial heterogeneity across cities in China 1992–2015 | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 51 | 10.1016/j.cities.2019.102415 |
| A2 | 2020 | Cities | Local governments’ incentives and governing practices in low-carbon transition: A comparative study of solar water heater governance in four Chinese cities | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 51 | 10.1016/j.cities.2019.102477 |
| A2 | 2020 | One Earth | Urbanization, Migration, and Adaptation to Climate Change | 城市形态与建成环境 / 适应与韧性治理 | 50 | 10.1016/j.oneear.2020.09.016 |
| A2 | 2020 | Cities | Decennary spatial pattern changes and scaling effects of CO2 emissions of urban agglomerations in China | 城市碳排放与减排 / 遥感监测与评估 / 中国与东亚城市 | 50 | 10.1016/j.cities.2020.102818 |
| A2 | 2020 | Sustainable Cities and Society | Detecting factors controlling spatial patterns in urban land surface temperatures: A case study of Beijing | 城市气候与热风险 / 遥感监测与评估 / 中国与东亚城市 | 50 | 10.1016/j.scs.2020.102454 |
| A2 | 2020 | Landscape and Urban Planning | Quantifying the seasonal cooling capacity of ‘green infrastructure types’ (GITs): An approach to assess and mitigate surface urban heat island in Sydney, Australia | 城市气候与热风险 / 城市形态与建成环境 / 城市可持续与系统转型 | 50 | 10.1016/j.landurbplan.2020.103893 |
| A2 | 2020 | One Earth | Urban Governance for a Sustainable Future | 适应与韧性治理 / 城市可持续与系统转型 | 48 | 10.1016/j.oneear.2020.01.014 |
| A2 | 2020 | Landscape and Urban Planning | Planning green infrastructure to mitigate urban surface water flooding risk – A methodology to identify priority areas applied in the city of Ghent | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 48 | 10.1016/j.landurbplan.2019.103703 |
| A2 | 2020 | Land Use Policy | An analysis of green infrastructure in municipal policy: Divergent meaning and terminology in the Greater Toronto Area | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2020.104864 |
| A2 | 2020 | Land Use Policy | Mapping Brisbane’s Casual Creative Corridor: Land use and policy implications of a new genre in urban creative ecosystems | 城市形态与建成环境 / 适应与韧性治理 / 遥感监测与评估 | 47 | 10.1016/j.landusepol.2020.104792 |
| A2 | 2020 | Land Use Policy | Tidal river management for sustainable agriculture in the Ganges-Brahmaputra delta: Implication for land use policy | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2019.104443 |
| A2 | 2020 | Nature Sustainability | Economic development and converging household carbon footprints in China | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-020-0504-y |
| A2 | 2020 | Nature Sustainability | Human impacts on polycyclic aromatic hydrocarbon distribution in Chinese intertidal zones | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-020-0565-y |
| A2 | 2020 | Landscape and Urban Planning | Effects of building density on land surface temperature in China: Spatial patterns and determinants | 城市气候与热风险 / 遥感监测与评估 / 中国与东亚城市 | 45 | 10.1016/j.landurbplan.2020.103794 |
| A2 | 2020 | Habitat International | Public–private partnerships as a governance response to sustainable urbanization: Lessons from China | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 / 中国与东亚城市 | 45 | 10.1016/j.habitatint.2019.102095 |
| A2 | 2020 | Nature Sustainability | Buildings as a global carbon sink | 城市碳排放与减排 | 44 | 10.1038/s41893-019-0462-4 |
| A2 | 2020 | Global Environmental Change | Mapping global patterns of land use decision-making | 城市形态与建成环境 / 遥感监测与评估 | 44 | 10.1016/j.gloenvcha.2020.102170 |
| A2 | 2020 | Environmental Research Letters | Urbanization and fragmentation mediate temperate forest carbon cycle response to climate | 城市形态与建成环境 / 城市碳排放与减排 | 44 | 10.1088/1748-9326/abbf16 |
| A2 | 2020 | Environmental Research Letters | Urbanization drives convergence in soil profile texture and carbon content | 城市形态与建成环境 / 城市碳排放与减排 | 44 | 10.1088/1748-9326/abbb00 |
| A2 | 2020 | Nature Climate Change | Clam feeding plasticity reduces herbivore vulnerability to ocean warming and acidification | 适应与韧性治理 | 43 | 10.1038/s41558-019-0679-2 |
| A2 | 2020 | Nature Communications | Carbon footprint of global natural gas supplies to China | 城市碳排放与减排 / 中国与东亚城市 | 43 | 10.1038/s41467-020-14606-4 |
| A2 | 2020 | Applied Energy | Assessing the mitigation of greenhouse gas emissions from a green infrastructure-based urban drainage system | 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 43 | 10.1016/j.apenergy.2020.115686 |

## 2021 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A2 | 2021 | Nature Climate Change | Anthropogenic emissions and urbanization increase risk of compound hot extremes in cities | 城市形态与建成环境 / 城市碳排放与减排 / 适应与韧性治理 | 64 | 10.1038/s41558-021-01196-2 |
| A2 | 2021 | Nature Sustainability | Embodied greenhouse gas emissions from building China’s large-scale power transmission infrastructure | 城市形态与建成环境 / 城市碳排放与减排 / 中国与东亚城市 | 61 | 10.1038/s41893-021-00704-8 |
| A2 | 2021 | Sustainable Cities and Society | Mapping local climate zones and their associated heat risk issues in Beijing: Based on open data | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 / 中国与东亚城市 | 58 | 10.1016/j.scs.2021.103174 |
| A2 | 2021 | Urban Climate | Climate change and infrastructure risk: Indoor heat exposure during a concurrent heat wave and blackout event in Phoenix, Arizona | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 | 57 | 10.1016/j.uclim.2021.100787 |
| A2 | 2021 | Sustainable Cities and Society | How will innovation-driven development policy affect sustainable urban land use: Evidence from 230 Chinese cities | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 / 中国与东亚城市 | 57 | 10.1016/j.scs.2021.103021 |
| A2 | 2021 | Sustainable Cities and Society | The Impact of Multiple Dimensions of Urbanization on CO2 Emissions: A Spatial and Threshold Analysis of Panel Data on China's Prefecture-Level Cities | 城市形态与建成环境 / 城市碳排放与减排 / 遥感监测与评估 / 中国与东亚城市 | 57 | 10.1016/j.scs.2021.103113 |
| A2 | 2021 | npj Urban Sustainability | Reflections on crafting a policy toolkit for equitable green infrastructure | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 56 | 10.1038/s42949-021-00014-0 |
| A2 | 2021 | Urban Climate | Spatial downscaling method for air temperature through the correlation between land use/land cover and microclimate: A case study of the Greater Tokyo Area, Japan | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 | 56 | 10.1016/j.uclim.2021.101003 |
| A2 | 2021 | Urban Climate | The effects of land use on spatial pattern of urban green spaces and their cooling ability | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 | 56 | 10.1016/j.uclim.2020.100743 |
| A2 | 2021 | Nature Sustainability | Carbon analytics for net-zero emissions sustainable cities | 城市碳排放与减排 / 城市可持续与系统转型 | 53 | 10.1038/s41893-021-00715-5 |
| A2 | 2021 | Nature Communications | Global scenarios of resource and emission savings from material efficiency in residential buildings and cars | 城市碳排放与减排 / 城市可持续与系统转型 | 52 | 10.1038/s41467-021-25300-4 |
| A2 | 2021 | npj Urban Sustainability | An assessment of urbanization sustainability in China between 1990 and 2015 using land use efficiency indicators | 城市形态与建成环境 / 城市可持续与系统转型 / 中国与东亚城市 | 52 | 10.1038/s42949-021-00032-y |
| A2 | 2021 | Environmental Research Letters | Impacts of California’s climate-relevant land use policy scenarios on terrestrial carbon emissions (CO<sub>2</sub> and CH<sub>4</sub>) and wildfire risk | 城市形态与建成环境 / 城市碳排放与减排 / 适应与韧性治理 | 52 | 10.1088/1748-9326/abcc8d |
| A2 | 2021 | One Earth | Urbanization and agrobiodiversity: Leveraging a key nexus for sustainable development | 城市形态与建成环境 / 城市可持续与系统转型 | 51 | 10.1016/j.oneear.2021.10.012 |
| A2 | 2021 | Cities | Multilevel governance framework for low-carbon development in urban China: A case study of Hongqiao Business District, Shanghai | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 51 | 10.1016/j.cities.2021.103405 |
| A2 | 2021 | Cities | The effects of built environment spatial variation on bike-sharing usage: A case study of Suzhou, China | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 51 | 10.1016/j.cities.2020.103063 |
| A2 | 2021 | Landscape and Urban Planning | Understanding temperature related health risk in context of urban land use changes | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 | 51 | 10.1016/j.landurbplan.2021.104107 |
| A2 | 2021 | npj Urban Sustainability | Infrastructure resilience to navigate increasingly uncertain and complex conditions in the Anthropocene | 城市形态与建成环境 / 适应与韧性治理 | 49 | 10.1038/s42949-021-00016-y |
| A2 | 2021 | Environmental Research Letters | Increasing heat risk in China’s urban agglomerations | 城市气候与热风险 / 适应与韧性治理 / 中国与东亚城市 | 49 | 10.1088/1748-9326/ac046e |
| A2 | 2021 | Cities | Integrated infrastructure-plan analysis for resilience enhancement of post-hazards access to critical facilities | 城市形态与建成环境 / 适应与韧性治理 | 48 | 10.1016/j.cities.2021.103318 |
| A2 | 2021 | Environmental Research Letters | Quantifying the indirect effects of urbanization on urban vegetation carbon uptake in the megacity of Shanghai, China | 城市形态与建成环境 / 城市碳排放与减排 / 中国与东亚城市 | 48 | 10.1088/1748-9326/ac06fd |
| A2 | 2021 | One Earth | Chinese cities exhibit varying degrees of decoupling of economic growth and CO2 emissions between 2005 and 2015 | 城市碳排放与减排 / 中国与东亚城市 | 47 | 10.1016/j.oneear.2020.12.004 |
| A2 | 2021 | Land Use Policy | ‘‘Governance of green infrastructure planning in Addis Ababa, Ethiopia’’ | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2021.105777 |
| A2 | 2021 | Land Use Policy | A GIS-based methodology for sustainable farming planning: Assessment of land use/cover changes and carbon dynamics at farm level | 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2021.105788 |
| A2 | 2021 | Land Use Policy | Understanding cognitive and socio-psychological factors determining farmers’ intentions to use improved grassland: Implications of land use policy for sustainable pasture production | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2020.105250 |
| A2 | 2021 | Nature Sustainability | Effect of strengthened standards on Chinese ironmaking and steelmaking emissions | 城市碳排放与减排 / 中国与东亚城市 | 46 | 10.1038/s41893-021-00736-0 |
| A2 | 2021 | Nature Climate Change | Disturbance suppresses the aboveground carbon sink in North American boreal forests | 城市碳排放与减排 | 45 | 10.1038/s41558-021-01027-4 |
| A2 | 2021 | Nature Climate Change | Global multi-model projections of local urban climates | 城市气候与热风险 | 45 | 10.1038/s41558-020-00958-8 |

## 2022 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A2 | 2022 | Landscape and Urban Planning | Integrating anthropogenic heat emissions and cooling accessibility to explore environmental justice in heat-related health risks in Shanghai, China | 城市气候与热风险 / 城市碳排放与减排 / 适应与韧性治理 / 城市可持续与系统转型 / 中国与东亚城市 | 61 | 10.1016/j.landurbplan.2022.104490 |
| A2 | 2022 | npj Urban Sustainability | Analysis of pandemic outdoor recreation and green infrastructure in Nordic cities to enhance urban resilience | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 56 | 10.1038/s42949-022-00068-8 |
| A2 | 2022 | Land Use Policy | Spatial response of cultivated land use efficiency to the maize structural adjustment policy in the "Sickle Bend" region of China: An empirical study from the cold area of northeast | 城市形态与建成环境 / 适应与韧性治理 / 遥感监测与评估 / 中国与东亚城市 | 51 | 10.1016/j.landusepol.2022.106421 |
| A2 | 2022 | Energy and Buildings | Innovative use of spatial regression models to predict the effects of green infrastructure on land surface temperatures | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 51 | 10.1016/j.enbuild.2021.111564 |
| A2 | 2022 | Landscape and Urban Planning | Urban flood risk and green infrastructure: Who is exposed to risk and who benefits from investment? A case study of three U.S. Cities | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 48 | 10.1016/j.landurbplan.2022.104417 |
| A2 | 2022 | npj Urban Sustainability | Promoting economic and environmental resilience in the post-COVID-19 era through the city and regional on-road fuel sustainability development | 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1038/s42949-022-00078-6 |
| A2 | 2022 | Land Use Policy | European blue and green infrastructure network strategy vs. the common agricultural policy. Insights from an integrated case study (Couesnon, Brittany) | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 47 | 10.1016/j.landusepol.2022.106277 |
| A2 | 2022 | One Earth | Decarbonizing steel making in China through circular economy approaches | 城市碳排放与减排 / 城市可持续与系统转型 / 中国与东亚城市 | 46 | 10.1016/j.oneear.2022.07.012 |
| A2 | 2022 | Nature Climate Change | Regenerative living cities and the urban climate–biodiversity–wellbeing nexus | 城市气候与热风险 | 45 | 10.1038/s41558-022-01390-w |
| A2 | 2022 | Global Environmental Change | Global long-term mapping of surface temperature shows intensified intra-city urban heat island extremes | 城市气候与热风险 / 遥感监测与评估 | 45 | 10.1016/j.gloenvcha.2021.102441 |
| A2 | 2022 | Building and Environment | Modeling heat island exposure and vulnerability utilizing earth observations and social drivers: A case study for Alabama, USA | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 | 45 | 10.1016/j.buildenv.2022.109686 |
| A2 | 2022 | npj Urban Sustainability | Decarbonization scenarios and carbon reduction potential for China’s road transportation by 2060 | 城市碳排放与减排 / 中国与东亚城市 | 44 | 10.1038/s42949-022-00079-5 |
| A2 | 2022 | Environmental Research Letters | Observational evidence of intensified nocturnal urban heat island during heatwaves in European cities | 城市气候与热风险 / 遥感监测与评估 | 44 | 10.1088/1748-9326/aca3ba |
| A2 | 2022 | Environmental Research Letters | Predicting electricity infrastructure induced wildfire risk in California | 城市形态与建成环境 / 适应与韧性治理 | 44 | 10.1088/1748-9326/ac8d18 |
| A2 | 2022 | Environmental Research Letters | Terrestrial carbon sequestration under future climate, nutrient and land use change and management scenarios: a national-scale UK case study | 城市形态与建成环境 / 城市碳排放与减排 | 44 | 10.1088/1748-9326/aca037 |
| A2 | 2022 | Nature | Four research teams powering China’s net-zero energy goal | 城市碳排放与减排 / 中国与东亚城市 | 42 | 10.1038/d41586-022-00801-4 |
| A2 | 2022 | Remote Sensing of Environment | Knowledge-guided land pattern depiction for urban land use mapping: A case study of Chinese cities | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 42 | 10.1016/j.rse.2022.112916 |

## 2023 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A2 | 2023 | Nature Cities | Quantifying the decrease in heat exposure through adaptation and mitigation in twenty-first-century US cities | 城市气候与热风险 / 适应与韧性治理 | 60 | 10.1038/s44284-023-00001-9 |
| A2 | 2023 | Nature | Increased heat risk in wet climate induced by urban humid heat | 城市气候与热风险 / 适应与韧性治理 | 54 | 10.1038/s41586-023-05911-1 |
| A2 | 2023 | One Earth | Modeling conditions for effective and equitable land use governance in tropical forest frontiers | 城市形态与建成环境 / 适应与韧性治理 | 52 | 10.1016/j.oneear.2023.10.013 |
| A2 | 2023 | One Earth | Urban circular carbon economy through electrochemically influenced microbiomes | 城市碳排放与减排 / 城市可持续与系统转型 | 50 | 10.1016/j.oneear.2023.02.011 |
| A2 | 2023 | npj Urban Sustainability | Integration of urban science and urban climate adaptation research: opportunities to advance climate action | 城市气候与热风险 / 适应与韧性治理 | 50 | 10.1038/s42949-023-00113-0 |
| A2 | 2023 | npj Urban Sustainability | Quality of urban climate adaptation plans over time | 城市气候与热风险 / 适应与韧性治理 | 50 | 10.1038/s42949-023-00085-1 |
| A2 | 2023 | npj Urban Sustainability | Rising vulnerability of compound risk inequality to ageing and extreme heatwave exposure in global cities | 城市气候与热风险 / 适应与韧性治理 | 50 | 10.1038/s42949-023-00118-9 |
| A2 | 2023 | Environmental Research Letters | Understanding the differences in the effect of urbanization on land surface temperature and air temperature in China: insights from heatwave and non-heatwave conditions | 城市气候与热风险 / 城市形态与建成环境 / 中国与东亚城市 | 50 | 10.1088/1748-9326/acfc58 |
| A2 | 2023 | Earth's Future | Uncertain Spatial Pattern of Future Land Use and Land Cover Change and Its Impacts on Terrestrial Carbon Cycle Over the Arctic–Boreal Region of North America | 城市形态与建成环境 / 城市碳排放与减排 / 遥感监测与评估 | 50 | 10.1029/2023ef003648 |
| A2 | 2023 | Building and Environment | Machine learning-assisted mapping of city-scale air temperature: Using sparse meteorological data for urban climate modeling and adaptation | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 | 45 | 10.1016/j.buildenv.2023.110211 |
| A2 | 2023 | Applied Energy | Estimating building energy efficiency from street view imagery, aerial imagery, and land surface temperature data | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 | 45 | 10.1016/j.apenergy.2022.120542 |
| A3 | 2023 | Applied Energy | Techno-economic and environmental evaluation on radiative sky cooling-based novel passive envelope strategies to achieve building sustainability and carbon neutrality | 城市气候与热风险 / 城市碳排放与减排 / 城市可持续与系统转型 | 44 | 10.1016/j.apenergy.2023.121679 |
| A3 | 2023 | Nature | Ageing threatens sustainability of smallholder farming in China | 城市可持续与系统转型 / 中国与东亚城市 | 43 | 10.1038/s41586-023-05738-w |
| A3 | 2023 | Global Environmental Change | Comparative analysis of local adaptation processes in the future across peri-urban India to support transformations to sustainability | 适应与韧性治理 / 城市可持续与系统转型 | 43 | 10.1016/j.gloenvcha.2023.102721 |
| A3 | 2023 | Environmental Research Letters | Impacts of urban shrinkage on the built environment and its environmental sustainability: an analytical review | 城市形态与建成环境 / 城市可持续与系统转型 | 43 | 10.1088/1748-9326/acf726 |
| A3 | 2023 | Nature Communications | Increasing deep-water overflow from the Pacific into the South China Sea revealed by mooring observations | 遥感监测与评估 / 中国与东亚城市 | 42 | 10.1038/s41467-023-37767-4 |

## 2024 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A3 | 2024 | Nature Cities | Untapped capacity of place-based peer-to-peer resource sharing for community resilience | 适应与韧性治理 / 城市可持续与系统转型 | 57 | 10.1038/s44284-024-00175-w |
| A3 | 2024 | npj Urban Sustainability | Countering exclusionary infrastructure in apartment waste management: Towards a relational place-based governance in Victoria | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 56 | 10.1038/s42949-024-00149-w |
| A3 | 2024 | Nature Cities | The role of informal ruralization within China’s rapid urbanization | 城市形态与建成环境 / 中国与东亚城市 | 55 | 10.1038/s44284-024-00038-4 |
| A3 | 2024 | Remote Sensing of Environment | A transferable approach to assessing green infrastructure types (GITs) and their effects on surface urban heat islands with multi-source geospatial data | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 55 | 10.1016/j.rse.2024.114119 |
| A3 | 2024 | Nature Cities | Health co-benefits of post-COVID-19 low-carbon recovery in Chinese cities | 城市碳排放与减排 / 中国与东亚城市 | 54 | 10.1038/s44284-024-00115-8 |
| A3 | 2024 | One Earth | Policy documents considering biodiversity, land use, and climate in the European Arctic reveal visible, hidden, and imagined nexus approaches | 城市形态与建成环境 / 适应与韧性治理 | 52 | 10.1016/j.oneear.2023.12.010 |
| A3 | 2024 | npj Urban Sustainability | Characterizing the polycentricity in waste governance: a comparative study on Shanghai, Tokyo, and Hong Kong | 适应与韧性治理 / 城市可持续与系统转型 / 中国与东亚城市 | 51 | 10.1038/s42949-024-00179-4 |
| A3 | 2024 | npj Urban Sustainability | Positive unintended consequences of urbanization for climate-resilience of stream ecosystems | 城市形态与建成环境 / 适应与韧性治理 | 49 | 10.1038/s42949-024-00144-1 |
| A3 | 2024 | Building and Environment | The population exposure risk of urban heat island effect: From the perspective of urban spatial expansion in China | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 / 中国与东亚城市 | 49 | 10.1016/j.buildenv.2024.111565 |
| A3 | 2024 | Building and Environment | Integration of resilient cooling technologies in building stock: Impact on thermal comfort, final energy consumption, and GHG emissions | 城市气候与热风险 / 城市碳排放与减排 / 适应与韧性治理 | 46 | 10.1016/j.buildenv.2024.111666 |
| A3 | 2024 | Nature Communications | The impact of extreme heat on lake warming in China | 城市气候与热风险 / 中国与东亚城市 | 45 | 10.1038/s41467-023-44404-7 |
| A3 | 2024 | Building and Environment | A state-of-the-art review of studies on urban green infrastructure for thermal resilient communities | 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 44 | 10.1016/j.buildenv.2024.111524 |
| A3 | 2024 | Nature Communications | Global property rights and land use efficiency | 城市形态与建成环境 | 42 | 10.1038/s41467-024-52859-5 |
| A3 | 2024 | Nature Communications | Safeguarding China’s long-term sustainability against systemic disruptors | 城市可持续与系统转型 / 中国与东亚城市 | 42 | 10.1038/s41467-024-49725-9 |
| A3 | 2024 | Nature | Resilient anatomy and local plasticity of naive and stress haematopoiesis | 适应与韧性治理 | 42 | 10.1038/s41586-024-07186-6 |
| A3 | 2024 | Global Environmental Change | Assessing the supply risks of critical metals in China's low-carbon energy transition | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 42 | 10.1016/j.gloenvcha.2024.102825 |
| A3 | 2024 | Global Environmental Change | Does stricter sewage treatment targets policy exacerbate the contradiction between effluent water quality improvement and carbon emissions mitigation? An evidence from China | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 42 | 10.1016/j.gloenvcha.2024.102881 |
| A3 | 2024 | Earth's Future | Anthropogenic Influence Has Increased the Nighttime Heat Stress Risks in Eastern China | 城市气候与热风险 / 适应与韧性治理 / 中国与东亚城市 | 42 | 10.1029/2023ef004406 |
| A3 | 2024 | Earth's Future | Understanding the Influence of Urban Form on the Spatial Pattern of Precipitation | 城市形态与建成环境 / 遥感监测与评估 | 42 | 10.1029/2023ef003846 |
| A3 | 2024 | Remote Sensing of Environment | Time-series China urban land use mapping (2016–2022): An approach for achieving spatial-consistency and semantic-transition rationality in temporal domain | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 42 | 10.1016/j.rse.2024.114344 |
| A3 | 2024 | Energy and Buildings | Towards built environment Decarbonisation: A review of the role of Artificial intelligence in improving energy and Materials’ circularity performance | 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 42 | 10.1016/j.enbuild.2024.114491 |
| A3 | 2024 | Energy and Buildings | WITHDRAWN: Optimizing smart building energy systems for sustainable living: A realistic approach to enhance renewable energy consumfaption and reduce emissions in residential buildings | 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 42 | 10.1016/j.enbuild.2024.114354 |
| A3 | 2024 | Habitat International | Multifunctional farmland use transition and its impact on synergistic governance efficiency for pollution reduction, carbon mitigation, and production increase: A perspective of Major Function-oriented Zoning | 城市形态与建成环境 / 城市碳排放与减排 / 适应与韧性治理 | 42 | 10.1016/j.habitatint.2024.103207 |

## 2025 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A3 | 2025 | Nature Cities | Synergistic action on mitigation and adaptation pilot policies to enhance low-carbon resilience of Chinese cities | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 62 | 10.1038/s44284-025-00303-0 |
| A3 | 2025 | Nature Cities | Unlocking urban climate adaptation imaginaries | 城市气候与热风险 / 适应与韧性治理 | 60 | 10.1038/s44284-025-00354-3 |
| A3 | 2025 | Nature Cities | Urban food delivery services as extreme heat adaptation | 城市气候与热风险 / 适应与韧性治理 | 60 | 10.1038/s44284-024-00172-z |
| A3 | 2025 | Nature Communications | Land use-induced soil carbon loss in the dry tropics nearly offsets gains in northern lands | 城市形态与建成环境 / 城市碳排放与减排 | 54 | 10.1038/s41467-025-64929-3 |
| A3 | 2025 | Building and Environment | Quantifying the impact of building material stock and green infrastructure on urban heat island intensity | 城市气候与热风险 / 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 54 | 10.1016/j.buildenv.2025.113068 |
| A3 | 2025 | Building and Environment | Building with nature: Morphological spatial pattern of green infrastructure in urban heat mitigation | 城市气候与热风险 / 城市形态与建成环境 / 遥感监测与评估 / 城市可持续与系统转型 | 53 | 10.1016/j.buildenv.2025.113087 |
| A3 | 2025 | Energy and Buildings | Cool wall claddings for a sustainable future: A comprehensive review on mitigating urban heat island effects and reducing carbon emissions in the built environment | 城市气候与热风险 / 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 | 52 | 10.1016/j.enbuild.2025.115600 |
| A3 | 2025 | Earth's Future | Deep Learning‐Guided Urban Climate Risk Mitigation Through Optimal Spatial Allocation of Green and Cool Roofs | 城市气候与热风险 / 适应与韧性治理 / 遥感监测与评估 | 51 | 10.1029/2024ef005749 |
| A3 | 2025 | Habitat International | Climate gentrification and green infrastructure in the U.S. Great Lakes region: Engaging with heat exposure and adaptation policy | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 / 城市可持续与系统转型 | 51 | 10.1016/j.habitatint.2025.103453 |
| A3 | 2025 | Nature Communications | Exploiting vacant urban residential buildings to promote carbon neutrality in China | 城市碳排放与减排 / 中国与东亚城市 | 49 | 10.1038/s41467-025-62879-4 |
| A3 | 2025 | One Earth | Considering land use complexity and overlap is critical for sustainability planning | 城市形态与建成环境 / 城市可持续与系统转型 | 49 | 10.1016/j.oneear.2025.101247 |
| A3 | 2025 | One Earth | Nation-wide mapping shows linkages between sand mining activities, human land use, and hydrology in Rwanda | 城市形态与建成环境 / 遥感监测与评估 | 49 | 10.1016/j.oneear.2025.101236 |
| A3 | 2025 | Science | China’s urbanization at a turning point—challenges and opportunities | 城市形态与建成环境 / 中国与东亚城市 | 48 | 10.1126/science.adw3443 |
| A3 | 2025 | Earth's Future | Urban Adaptation Strategies Alleviate the Exposure of Future Population to Extreme Heat in China | 城市气候与热风险 / 适应与韧性治理 / 中国与东亚城市 | 48 | 10.1029/2025ef006479 |
| A3 | 2025 | Building and Environment | Assessing the divergent effects of green infrastructure landscape patterns on carbon emission and sequestration in 31 cities across China | 城市形态与建成环境 / 城市碳排放与减排 / 城市可持续与系统转型 / 中国与东亚城市 | 48 | 10.1016/j.buildenv.2025.113110 |
| A3 | 2025 | Global Environmental Change | Intersecting inequalities and urban heat adaptation | 城市气候与热风险 / 适应与韧性治理 | 46 | 10.1016/j.gloenvcha.2025.103003 |
| A3 | 2025 | Earth's Future | Effects of Urbanization and Climate Change on Heat Stress Under Relatively Dry and Wet Warm Conditions in a Semi‐Arid Urban Environment | 城市气候与热风险 / 城市形态与建成环境 | 45 | 10.1029/2024ef004983 |
| A3 | 2025 | Energy and Buildings | Optimizing urban morphology: Evolutionary design and multi-objective optimization of thermal comfort and energy performance-based city forms for microclimate adaptation | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 | 45 | 10.1016/j.enbuild.2025.115750 |
| A3 | 2025 | Habitat International | Does urbanization promote the rural residential energy transition? Evidence from China based on the two-stage dynamic Spatial Durbin model | 城市形态与建成环境 / 城市碳排放与减排 / 遥感监测与评估 / 中国与东亚城市 | 45 | 10.1016/j.habitatint.2025.103473 |
| A3 | 2025 | Energy and Buildings | Urban energy efficiency in China: Examining the role of renewable energy, smart Grids, and sustainable design through spatial and policy perspectives (1990–2022) | 适应与韧性治理 / 遥感监测与评估 / 城市可持续与系统转型 / 中国与东亚城市 | 44 | 10.1016/j.enbuild.2025.115791 |
| A3 | 2025 | Remote Sensing of Environment | Multi-city local climate zone mapping and its quantitative applications on measuring surface urban heat Island in China | 城市气候与热风险 / 遥感监测与评估 / 中国与东亚城市 | 43 | 10.1016/j.rse.2025.114965 |
| A3 | 2025 | Global Environmental Change | Reducing coal use is key to curbing toxic trace elements emissions in China driven by carbon neutrality policy | 城市碳排放与减排 / 适应与韧性治理 / 中国与东亚城市 | 42 | 10.1016/j.gloenvcha.2025.102965 |
| A3 | 2025 | Applied Energy | Every coin has two sides: Dual effects of energy transition on regional sustainable development—A quasi-natural experiment of the New Energy Demonstration City Pilot Policy | 城市碳排放与减排 / 适应与韧性治理 / 城市可持续与系统转型 | 42 | 10.1016/j.apenergy.2025.125772 |

## 2026 年获取队列

| 获取优先级 | 年份 | 期刊 | 标题 | 主题 | 分数 | DOI |
|---|---:|---|---|---|---:|---|
| A3 | 2026 | Nature Communications | Satellite mapping of every building’s function in urban China reveals deep built environment disparities | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 57 | 10.1038/s41467-026-69589-5 |
| A3 | 2026 | Nature Cities | Global mapping of city-level economic growth decoupling from fossil fuels | 城市碳排放与减排 / 遥感监测与评估 | 55 | 10.1038/s44284-026-00440-0 |
| A3 | 2026 | Nature Cities | Spatial planning and the governance of urban greening | 适应与韧性治理 / 遥感监测与评估 | 55 | 10.1038/s44284-026-00427-x |
| A3 | 2026 | Nature Cities | Intercity economic ties amplify natural disasters spillovers in China | 适应与韧性治理 / 中国与东亚城市 | 54 | 10.1038/s44284-026-00399-y |
| A3 | 2026 | Nature Communications | Soil carbon debt from land use change in Brazil | 城市形态与建成环境 / 城市碳排放与减排 | 54 | 10.1038/s41467-026-68340-4 |
| A3 | 2026 | Nature Communications | Local cloud enhancement associated with urban morphology: evidence from observations and idealized large-eddy simulations | 城市形态与建成环境 / 遥感监测与评估 | 53 | 10.1038/s41467-026-68986-0 |
| A3 | 2026 | Energy and Buildings | Understanding the causal impact of built environment attributes on urban heat resilience: A case study of Beijing’s core urban area | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 / 中国与东亚城市 | 49 | 10.1016/j.enbuild.2025.116670 |
| A3 | 2026 | Energy and Buildings | Evaluating blue-green infrastructure for outdoor thermal comfort and energy efficiency in a university campus microclimate: a case study from Xi’an, China | 城市气候与热风险 / 城市形态与建成环境 / 城市可持续与系统转型 / 中国与东亚城市 | 48 | 10.1016/j.enbuild.2025.116640 |
| A3 | 2026 | Building and Environment | Tactile heat risk in outdoor accessible infrastructure: Models, thresholds and mitigation | 城市气候与热风险 / 城市形态与建成环境 / 适应与韧性治理 | 47 | 10.1016/j.buildenv.2025.114147 |
| A3 | 2026 | Building and Environment | Effect of urban green infrastructure on psychological and physiological responses under outdoor heat exposure: An experimental study | 城市气候与热风险 / 城市形态与建成环境 / 城市可持续与系统转型 | 46 | 10.1016/j.buildenv.2025.113811 |
| A3 | 2026 | Energy and Buildings | Unveiling spatial and temporal variations of building energy use and anthropogenic heat emissions in Hong Kong | 城市形态与建成环境 / 城市碳排放与减排 / 遥感监测与评估 / 中国与东亚城市 | 46 | 10.1016/j.enbuild.2026.117663 |
| A3 | 2026 | Habitat International | Promoting or inhibiting? Unraveling the nonlinear and spatially heterogeneous effects of land use efficiency on ecological resilience: Evidence from the Taihang Mountains Region, China | 城市形态与建成环境 / 适应与韧性治理 / 遥感监测与评估 / 中国与东亚城市 | 45 | 10.1016/j.habitatint.2026.103779 |
| A3 | 2026 | Environmental Science &amp; Technology | Land Use, Stream Order, and Temperature Dependences of Methane Emissions across Subtropical Rivers in Southeast China | 城市气候与热风险 / 城市形态与建成环境 / 城市碳排放与减排 / 中国与东亚城市 | 43 | 10.1021/acs.est.5c15434 |
| A3 | 2026 | Remote Sensing of Environment | RURBAN-Map: A knowledge-guided framework for nationwide fine-scale urban-rural land use mapping in China | 城市形态与建成环境 / 遥感监测与评估 / 中国与东亚城市 | 42 | 10.1016/j.rse.2026.115352 |
| A3 | 2026 | Habitat International | Response of carbon balance change and carbon imbalance risk to trade-off and synergy of urbanization-ecological construction in Qinghai-Tibet Plateau | 城市形态与建成环境 / 城市碳排放与减排 / 适应与韧性治理 | 42 | 10.1016/j.habitatint.2025.103669 |

## 各期刊入选数量

| 期刊 | 条目数 |
|---|---:|
| Nature Climate Change | 12 |
| Nature Sustainability | 12 |
| Nature Communications | 12 |
| One Earth | 12 |
| npj Urban Sustainability | 12 |
| Cities | 12 |
| Urban Climate | 12 |
| Sustainable Cities and Society | 12 |
| Global Environmental Change | 12 |
| Environmental Research Letters | 12 |
| Landscape and Urban Planning | 12 |
| Land Use Policy | 12 |
| Building and Environment | 12 |
| Nature Cities | 10 |
| Energy and Buildings | 10 |
| Earth's Future | 8 |
| Remote Sensing of Environment | 6 |
| Habitat International | 6 |
| Nature | 4 |
| Applied Energy | 4 |
| Science | 1 |
| Environmental Science &amp; Technology | 1 |

## 执行规则

- 每篇论文优先尝试保存 PDF。
- 若 PDF 不可得，则保存 HTML 页面快照。
- 若 HTML 也不完整，则尽量保存图表图片和页面截图。
- 获取完成后，再进入拆解。
