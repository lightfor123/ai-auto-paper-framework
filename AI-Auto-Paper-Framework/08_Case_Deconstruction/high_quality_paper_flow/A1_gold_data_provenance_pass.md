# A1 Gold 数据来源与变量构造精修汇总

这份文档用于把 A1 Gold Set 当前已完成精修的 9 篇论文，在“数据来源与变量构造”这一层再压成统一可复用版本。

## 1. 2018 Nature Climate Change
### Diurnal interaction between urban expansion, climate change and adaptation in US cities
- 数据来源类型：城市扩张参数、气候变化情景、适应措施参数、城市气候模拟输入。
- 时间/空间：美国 21 城市；未来情景比较；城市尺度。
- 核心变量：daytime / nighttime warming、urban expansion intensity、adaptation option response。
- 变量构造重点：把城市扩张、气候情景与适应参数写进同一模拟链，比较单独效应和交互效应。
- 回填建议：进入 `01_Data` 的“城市气候情景 + 适应参数”数据卡。

## 2. 2018 Nature Climate Change
### Air quality co-benefits of carbon pricing in China
- 数据来源类型：宏观政策情景、能源活动、排放数据、空气质量响应、健康估值参数。
- 时间/空间：中国全国；围绕 2030 排放峰值承诺的政策情景。
- 核心变量：policy stringency、emissions reductions、health co-benefits、policy costs。
- 变量构造重点：从碳价情景推导排放变化，再映射到空气质量与健康收益。
- 回填建议：进入 `01_Data` 的“中国 co-benefit 政策评估”数据卡。

## 3. 2020 Nature Climate Change
### Accountability and data-driven urban climate governance
- 数据来源类型：GHG inventories、vulnerability assessments、reporting platforms、city networks、benchmarking tools。
- 时间/空间：跨城市、跨平台、跨治理网络；累积治理材料。
- 核心变量/材料：standardization、transparency、capacity building、accountability audiences。
- 变量构造重点：将治理材料抽象成三类 rationale，并分析 accountability consequences。
- 回填建议：进入 `01_Data` 的“治理数据平台 / 报告材料源”数据卡。

## 4. 2019 Urban Climate
### Exploring the relationship between urban form, land surface temperature and vegetation indices in a subtropical megacity
- 数据来源类型：MODIS LST、NDVI/EVI、LCZ map、城市形态参数。
- 时间/空间：城市内部遥感与分区尺度。
- 核心变量：LST、NDVI、EVI、LCZ、urban form metrics。
- 变量构造重点：先建立 LCZ / 形态分区，再统一比较热环境与植被响应。
- 回填建议：进入 `01_Data` 的“LST + NDVI/EVI + LCZ + 形态参数”数据卡。

## 5. 2018 Global Environmental Change
### Land use projections in China under global socioeconomic and emission scenarios
- 数据来源类型：SSP/RCP、GCAM、FLUS、中国土地利用基础数据。
- 时间/空间：中国，全国；2010–2100。
- 核心变量：crop、forest、bioenergy、carbon regime、socioeconomic drivers。
- 变量构造重点：把全球情景变量映射到中国土地利用变化类别，再形成空间化转移结果。
- 回填建议：进入 `01_Data` 的“全球情景 + 中国土地利用底图 + 空间模拟”数据卡。

## 6. 2019 Nature Climate Change
### Learning about urban climate solutions from case studies
- 数据来源类型：已发表 case studies、项目与政策案例材料。
- 时间/空间：跨案例、跨城市、跨干预类型。
- 核心变量：solution type、city type、outcome evidence、evidence gaps。
- 变量构造重点：把异质案例统一编码成 typology 与 evidence map。
- 回填建议：进入 `01_Data` 的“案例库型数据资产”卡。

## 7. 2019 Environmental Research Letters
### A green infrastructure spatial planning model for evaluating ecosystem service tradeoffs and synergies across three coastal megacities
- 数据来源类型：stormwater、social vulnerability、green access、air quality、urban heat、connectivity GIS 图层。
- 时间/空间：三个 coastal megacities；规划单元/GIS 图层尺度。
- 核心变量：六类 ecosystem service 指标、stakeholder weights、hotspot scores。
- 变量构造重点：标准化多源图层，再进入 SMCE / hotspot 分析。
- 回填建议：进入 `01_Data` 的“多源 GIS 图层 + stakeholder weighting”数据卡。

## 8. 2019 Cities
### Effects of urban form on air quality in China
- 数据来源类型：AQI / 六类污染物指标、城市形态指标。
- 时间/空间：中国 288 城市；2015 年；城市尺度。
- 核心变量：AQI、PM2.5、PM10、CO、SO2、NO2、O3、urban form metrics。
- 变量构造重点：把城市形态拆成可量化指标，再进入空间计量模型。
- 回填建议：进入 `01_Data` 的“中国城市空气质量 + 城市形态指标”数据卡。

## 9. 2019 One Earth
### Mapping Carbon and Water Networks in the North China Urban Agglomeration
- 数据来源类型：city-level MRIO、carbon emissions、water use、intercity trade、economic output。
- 时间/空间：京津冀；2012 年；城市群网络尺度。
- 核心变量：embodied carbon flows、embodied water flows、upstream/downstream roles、economic-environmental imbalance。
- 变量构造重点：用 MRIO 把贸易关系转成隐含碳流和水流，再识别网络角色。
- 回填建议：进入 `01_Data` 的“城市级 MRIO + 资源环境流”数据卡。

## 10. 2019 Nature Communications
### Impacts of air pollutants from rural Chinese households under the rapid residential energy transition
- 数据来源类型：居民能源消费、排放因子、空气质量响应、健康与 climate forcing 参数。
- 时间/空间：中国全国；覆盖长期能源转型过程。
- 核心变量：fuel structure、emissions reductions、population-weighted PM2.5、avoided deaths、climate forcing。
- 变量构造重点：从农村能源转型推导排放，再传导到 PM2.5、健康和气候。
- 回填建议：进入 `01_Data` 的“中国农村能源转型 + 排放影响”数据卡。

## 11. 2018 Nature Sustainability
### Progress towards sustainable intensification in China challenged by land-use change
- 数据来源类型：农业产量、cropland、灌溉/水、氮磷投入、温室气体、土地利用变化。
- 时间/空间：中国全国；1987–2010。
- 核心变量：crop production、water consumption、excess nitrogen、excess phosphorus、GHG、environmental intensity。
- 变量构造重点：同时比较总量变化与单位产出环境强度，并用反事实区分 management 与 land-use change 作用。
- 回填建议：进入 `01_Data` 的“农业生产—土地利用—环境强度”数据卡。

## 12. 2019 Nature Sustainability
### Sustainability and resilience for transformation in the urban century
- 数据来源类型：全球城市化统计、SDG / global urban agenda、理论与政策材料。
- 时间/空间：全球城市系统；当代城市化背景。
- 核心变量/材料：sustainability、resilience、transformation、policy alignment。
- 变量构造重点：把概念关系重组为框架，而不是数值估计。
- 回填建议：进入 `01_Data` 的“全球城市化统计与政策框架材料源”条目。

## 13. 2020 Urban Climate
### Effects of land use and land cover pattern on urban temperature variations: A case study in Hong Kong
- 数据来源类型：卫星影像、LST、LULC 分类、NDBI/NDVI/NDWI/NDBaI、elevation、wind speed。
- 时间/空间：香港；多年份和季节；遥感像元到局部分析单元。
- 核心变量：LST、hotspot、LULC classes、多个遥感指数与地理气象因子。
- 变量构造重点：先做 LULC 和指数提取，再比较 OLS / GWR 下的空间异质性。
- 回填建议：进入 `01_Data` 的“LULC + LST + 遥感指数 + GWR”数据卡。

## 14. 2018 Building and Environment
### Study on correlation between air temperature and urban morphology parameters in built environment in northern China
- 数据来源类型：46 点位实测气温、邻近气象站数据、GIS 形态参数。
- 时间/空间：天津；2015.1–2016.7；微尺度点位。
- 核心变量：Tmax / Tmin / Tavg / Tavg-day / Tavg-night、GnPR、SVF、PAVE、BDG 等。
- 变量构造重点：把微气候实测与 GIS 参数在点位尺度配对，进入多元模型与 parametric study。
- 回填建议：进入 `01_Data` 的“微气候实测 + 城市形态参数”数据卡。

## 15. 2019 Landscape and Urban Planning
### Quantifying the cooling-effects of urban and peri-urban wetlands using remote sensing data: Case study of cities of Northeast China
- 数据来源类型：Landsat-8 TIRS、LST、湿地/绿地分类、周边建成环境特征、水文连通性信息。
- 时间/空间：东北中国城市中的湿地斑块尺度。
- 核心变量：NCCI、NCEI、wetland area、shape complexity、hydrologic connectivity、surrounding building density/height。
- 变量构造重点：由 LST 反演 cooling effect，再连接到斑块几何和连通性指标。
- 回填建议：进入 `01_Data` 的“蓝绿空间冷却效应遥感数据链”卡。
