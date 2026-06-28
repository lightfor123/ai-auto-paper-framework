# UCDB 数据卡

## 基本信息

- 数据名称：GHS Urban Centre Database，简称 `UCDB`
- 当前重点版本：`GHS-UCDB R2024A`，官方页面称 `Urban Centre Database 2025`
- 维护机构：European Commission Joint Research Centre
- 官方概览页：[UCDB R2024A Overview](https://human-settlement.emergency.copernicus.eu/ucdb2024Overview.php)
- 官方产品页：[GHS-UCDB R2024A](https://human-settlement.emergency.copernicus.eu/ghs_ucdb_2024.php)
- JRC 数据目录：[GHS-UCDB R2024A - GHS Urban Centre Database 2025](https://data.jrc.ec.europa.eu/dataset/1a338be6-7eaf-480c-9664-3a8ade88cbcd)
- 官方说明文档 PDF：[GHSL_UCDB_R2024.pdf](https://human-settlement.emergency.copernicus.eu/documents/GHSL_UCDB_R2024.pdf)

## 这个源是什么

`UCDB` 不是单张栅格，也不是单个统计表，而是一个“全球城市实体属性库”。

它把全球 `11,422` 个经过质量控制的 `urban centres` 作为统一分析对象，基于 `GHSL Data Package 2023` 和 `Degree of Urbanisation` 边界，把多来源数据聚合到城市尺度。

官方说明指出，本版包含：

- `15` 个 thematic domains
- `63` 个 indicator groups
- `473` 个 indicators
- `2,602` 个 attributes

另有第二条数据流：

- 基于 `2025` 固定边界的 `fixed boundary` 数据流
- 基于城市边界随时间变化的 `multi-temporal boundary` 数据流

## 为什么对城市研究很重要

如果说 `GHSL` 解决的是“城市在哪里、建成面多大、人口多少”，那么 `UCDB` 解决的是：

1. 一个城市对象有哪些可直接用于比较的属性
2. 如何在全球尺度上用统一城市边界做跨城分析
3. 如何把气候、暴露、基础设施、发展、环境等数据直接拼到城市级

它非常适合：

- 全球城市比较
- 样本城市筛选
- 城市画像构建
- 跨专题指标拼接
- 做城市层面的回归、聚类、分型、分组和可视化

## 产品结构

根据官方说明文档，`UCDB R2024A` 主要包含 5 个分发产品：

### 1. `GHS_UCDB_GLOBE_R2024A`

- 全球固定边界主表
- 基于 `2025` 年 urban centre 边界
- 格式：`GeoPackage`、`XLSX`

### 2. `GHS_UCDB_REGION_GLOBE_R2024A`

- 按联合国区域拆分的区域版
- 格式：`GeoPackage`、`XLSX`

### 3. `GHS_UCDB_THEME_GLOBE_R2024A`

- 按主题域拆分的专题版
- 格式：`CSV`、`XLSX`、`GeoPackage`

### 4. `GHS_UCDB_CONTRIBUTIONS_R2024A`

- 外部贡献者数据版
- 格式：`CSV`、`XLSX`、`GeoPackage`

### 5. `GHS_UCDB_MTUC_GLOBE_R2024A`

- 多时相城市边界版
- 格式：`CSV`、`XLSX`、`GeoPackage`
- 适合分析城市实体边界随时间变化的动态属性

## 数据访问与许可

- 官方下载：开放、免费、匿名可访问
- 许可：`CC BY 4.0`
- 访问限制：官方数据目录写明 `No limitations`
- 官方说明明确：无需注册即可直接下载

## 空间与时间组织

### 固定边界流

- 城市对象：`urban centres`
- 参考边界：`2025`
- 坐标系统：`World Mollweide, EPSG:54009`
- 栅格化参考分辨率：`1 km`
- 时间覆盖：不同指标不同

### 多时相边界流

- 时间跨度：`1975-2030`
- 步长：以 `5` 年为主，部分变量含年际或特定年份
- 适合做：
  - 城市出生/消亡
  - 动态边界人口和面积
  - 用动态城市边界计算密度和人均指标

## 变量命名规则

官方 PDF 明确写了命名规则：

`<thematic area>_<indicator group>_<attribute identifier>_<year>`

例如官方示例：

- `EX_L10_BUS_2000`
  - `EX`：Exposure
  - `L10`：Low Elevated Coastal Zones 10m
  - `BUS`：built-up surface
  - `2000`：年份

这条规则非常重要，因为它意味着 UCDB 的变量名本身就是一套“压缩过的元数据”。

## 主题域总览

固定边界版的 `15` 个主题域为：

1. General Characteristics
2. GHSL
3. Socioeconomic
4. Land Use Land Cover
5. Exposure
6. Hazard and Risk
7. SDG
8. Climate
9. Emissions
10. Natural Systems
11. Health
12. Water
13. Infrastructures
14. Geography
15. Greenness

多时相边界版目前主要是：

1. General Characteristics
2. Multi-temporal_GHSL

## 变量级拆解

下面按主题域记录“代表性变量”，重点放在城市研究最常直接用到的字段。

注意：

- `UCDB` 全部属性非常多，完整目录以官方 PDF 为准
- 这里记录的是“最值得优先掌握的变量骨架”
- 后续若要做到“全字段字典”，建议再单独做一个 `UCDB_variable_dictionary.md`

### A. General Characteristics

这部分相当于城市主索引与基础画像。

#### 代表性变量

- `GC_UCN_MAI_XXXX`
  - Urban center Main Name
  - 主城市名

- `GC_UCN_LIS_XXXX`
  - Urban center List Name
  - 城市单元内所有城市名称列表

- `GC_CNT_GAD_XXXX`
  - Country Name
  - 基于 GADM 的国家名

- `GC_CNT_UNN_XXXX`
  - Country Name
  - 基于 UN 体系的国家名

- `GC_UCA_KM2_XXXX`
  - Urban Centre Area
  - 单位：`km2`

- `GC_POP_TOT_XXXX`
  - Total Population in the Urban Centre
  - 单位：人口数

- `GC_DEV_WIG_XXXX`
  - World Bank Income Group

- `GC_DEV_USR_XXXX`
  - UN SDG Region

- `GC_PLS_SCR_XXXX`
  - Plausibility
  - 质量或合理性标识

- `GC_UCB_YOB_XXXX`
  - Year of Birth
  - 城市在 GHSL 多时相序列中首次达到 urban centre 条件的年份

- `GC_UCB_YOD_XXXX`
  - Year of Death
  - 城市在序列中不再满足条件的年份

- `GC_UCM_CAP_XXXX`
  - Capital city
  - 是否首都

#### 城市研究意义

- 做城市主表和样本清单
- 用于国家、区域、发展组分层
- 做城市生命周期或新生城市研究

### B. GHSL

这部分是把 `GHSL` 栅格产品聚合到城市尺度后的指标。

#### 代表性变量

- `GH_BUH_MAX_XXXX`
  - Average built-up height 的城市内最大值
  - 单位：`m`

- `GH_BUT_P11_XXXX`
  - Built-up type 某分类占比或面积类指标
  - 这一组通常对应 `GHS-BUILT-C` 的分类体系

- `GH_XST_S23_XXXX`
  - Built-up surface within DoU class 23
  - 单位：`m2`
  - 表示 dense urban cluster 内建成面

#### 这一主题通常会涉及

- 建成面
- 建筑高度
- 建成类型
- 与 DoU 分类交叉的建成面/人口

#### 城市研究意义

- 城市二维扩张与三维增长
- 城市内部空间结构
- 城市紧凑度、层级和密度差异

### C. Socioeconomic

这部分是城市研究最常用的“城市发展与人口结构”块之一。

#### 代表性变量

- `SC_SEC_PCM_XXXX`
  - Percentage of male population
  - 单位：`%`

- `SC_SEC_PCY_XXXX`
  - Percentage of young population
  - `0-14` 岁人口占比
  - 单位：`%`

- `SC_SEC_PCA_XXXX`
  - Percentage of adult population
  - `15-64` 岁人口占比
  - 单位：`%`

- `SC_SEC_PCO_XXXX`
  - Percentage of older population
  - `65+` 人口占比
  - 单位：`%`

- `SC_SEC_HDI_XXXX`
  - Human Development Index

- `SC_SEC_GDI_XXXX`
  - Gender Development Index

- `SC_SEC_GDF_XXXX`
  - Female Gender Development Index

- `SC_SEC_GDM_XXXX`
  - Male Gender Development Index

- `SC_CON_ALF_XXXX`
  - Average latency fixed
  - 固网平均延迟
  - 单位：`ms`

- `SC_CON_ALM_XXXX`
  - Average latency mobile
  - 移动网络平均延迟
  - 单位：`ms`

- `SC_CON_NDM_XXXX`
  - Number of unique devices mobile

#### 城市研究意义

- 城市人口结构
- 老龄化、青年化与人力资本比较
- 数字基础设施与连接性
- 发展水平和性别发展差异

### D. Land Use Land Cover

这部分是城市边界内部土地覆盖组成。

#### 代表性变量

- `LU_HEC_080_XXXX`
  - Permanent water bodies land cover area
  - 单位：`hectares`

- `LU_HEC_112_XXXX`
  - Closed forest, evergreen needle leaf land cover area
  - 单位：`hectares`

- `LU_HEC_115_XXXX`
  - Closed forest (mixed) land cover area

- `LU_HEC_116_XXXX`
  - Closed forest (other) land cover area

- `LU_HEC_121_XXXX`
  - Open forest, evergreen needle leaf land cover area

#### 城市研究意义

- 城市内部蓝绿空间
- 土地覆盖结构
- 生态基底和自然环境背景

### E. Exposure

这部分是“城市里有多少人口、建成区、功能空间暴露于风险之中”。

#### 代表性变量

- `EX_010_NRE_XXXX`
  - Non-residential built-up surface exposed to floods
  - `10` 年一遇洪水
  - 单位：`m2`

官方变量名里的前缀通常同时编码：

- 风险类型
- 重现期或阈值
- 暴露对象

#### 城市研究意义

- 洪水暴露
- 城市资产暴露
- 人口与非住宅建成区脆弱性分析

### F. Hazard and Risk

这部分更偏事件和风险发生，而不只是暴露。

#### 代表性变量

- `HZ_CEV_DRO_XXXX`
  - Droughts occurrence
  - 单位：干旱事件数量

- `HZ_CEV_MHZ_XXXX`
  - Maximum number of hazards per event

#### 城市研究意义

- 多灾种城市风险
- 城市风险事件频率与复合灾害

### G. SDG

这部分对城市论文非常有用，因为很多指标已经是政策或国际框架可直接引用的格式。

#### 代表性变量

- `SD_LUE_LPR_XXXX_YYYY`
  - Land Use Efficiency
  - 即 `SDG 11.3.1` 的土地利用效率指标

- `SD_LUE_LCR_XXXX_YYYY`
  - Land Consumption Rate

- `SD_LUE_PGR_XXXX_YYYY`
  - Population Growth Rate

#### 特点

- 这里的时间维度常是“年份区间”，所以变量名有两个年份占位符
- 例如 `1975-1980`、`1990-2000`、`2010-2020`

#### 城市研究意义

- 城市扩张效率
- 土地消费与人口增长脱钩/耦合
- 可持续城市化比较

### H. Climate

这部分包含观测和投影气候指标。

#### 代表性变量

- `CL_WDS_370_XXXX`
  - Percentage of days with maximum temperature
  - `ssp370` 情景
  - 单位：`%`

- `CL_WDS_585_XXXX`
  - Warm days under `ssp585`
  - 单位：`%`

#### 城市研究意义

- 热暴露
- 气候变化情景下的城市脆弱性
- 城市适应与韧性研究

### I. Emissions

这部分按污染物与部门汇总城市排放。

#### 代表性变量

- `EM_PM2_TRA_XXXX`
  - Total PM2.5 emissions in transport sector
  - 单位：`ton/year`

#### 这一类变量常见维度

- 污染物：`PM2.5`、温室气体等
- 部门：交通、能源、工业等

#### 城市研究意义

- 城市排放画像
- 交通污染贡献
- 环境政策与减排研究

### J. Natural Systems

这部分把城市放在生态与地球系统边界里看。

#### 代表性变量

- `NS_TPA_NAM_XXXX`
  - Name of Terrestrial Protected Areas

- `NS_ESB_P25_XXXX`
  - PM2.5 transgression
  - 单位：transgressions 次数

#### 城市研究意义

- 城市与保护地关系
- 地球系统边界压力
- 城市自然系统约束

### K. Health

这部分主要是健康设施与可达性。

#### 代表性变量

- `HL_SHP_PHA_XXXX`
  - Share of population with access to pharmacies
  - 单位：`%`

- `HL_FDE_HOS_XXXX`
  - Hospitals density
  - 单位：设施数每平方公里

#### 城市研究意义

- 健康设施公平性
- 基础公共服务可达性
- 城市健康韧性

### L. Water

这部分不只是海洋，也包括地下水。

#### 代表性变量

- `WA_GWR_GWB_XXXX`
  - Basin Type
  - 地下水盆地类型

- `WA_GWR_GWR_XXXX`
  - Groundwater recharge

- `WA_GWS_SAL_XXXX`
  - Aquifer Salinity
  - 布尔型

- `WA_MAR_W05_XXXX`
  - Wave significant height
  - 单位：`m`
  - 沿海城市 10km 缓冲区海浪显著波高

#### 城市研究意义

- 城市水资源背景
- 沿海城市海洋暴露
- 城市地下水约束

### M. Infrastructures

这部分很适合做城市网络与基础设施比较。

#### 代表性变量

- `IN_ROA_DEN_XXXX`
  - Road density network
  - 单位：`m/m2`

- `IN_CIS_ALL_XXXX`
  - Critical Infrastructures Spatial Index

- `IN_CIS_TRA_XXXX`
  - Critical Infrastructures Spatial Index for transportation sector

- `IN_CIS_WAT_XXXX`
  - Critical Infrastructures Spatial Index for water sector

#### 城市研究意义

- 交通基础设施密度
- 多部门基础设施覆盖
- 城市韧性与服务能力

### N. Geography

这部分是城市自然地理与区位背景。

#### 代表性变量

- `GE_MRB_MAI_2025`
  - Main Major River Basin

- `GE_MRB_LIS_2025`
  - List of Major River Basin

- `GE_ELV_AVG_2025`
  - Average Elevation
  - 单位：`m`

- `GE_SLC_MPC_2025`
  - Most probable soil class

- `GE_SLC_LST_2025`
  - List of most probable soil classes

- `GE_BIO_A21_XXXX`
  - Share of urban center area in a specific biome class
  - 单位：`%`

- `GE_BIO_A22_XXXX`
  - Share in another biome class
  - 单位：`%`

#### 城市研究意义

- 区位分组
- 地形、流域、土壤与生态背景控制
- 人地关系研究

### O. Greenness

这部分非常适合城市生态、宜居、绿地公平和热环境研究。

#### 代表性变量

- `GR_CTH_AVG_XXXX`
  - Average Canopy Top Height in the built-up area
  - 单位：`m`

- `GR_CTH_STD_XXXX`
  - Standard deviation Canopy Top Height in the built-up area
  - 单位：`m`

- `GR_AVG_GRN_XXXX`
  - Mean greenness in the built-up area
  - 本质上是 built-up area 周边缓冲内的 NDVI 平均值

- `GR_SQM_HGR_XXXX`
  - Built-up area in the highest greenness area
  - 单位：`m2`

#### 城市研究意义

- 城市绿度
- 树冠结构
- 绿色基础设施与热环境

## 多时相边界流的关键变量

多时相版比固定边界版更适合研究“城市自己在变”。

#### 代表性变量

- `MT_UCA_KM2_XXXX`
  - Urban Centre Area
  - 动态边界面积
  - 单位：`km2`

- `MT_POP_TOT_XXXX`
  - Total Population
  - 动态边界人口

#### 使用提醒

官方特别提醒：

- 多时相边界会随年份变化
- 更适合做人均指标、人口密度、动态扩张分析
- 不能和固定 2025 边界结果直接混用而不加说明

## 对城市研究最有价值的变量组合

### 做城市规模与层级

- `GC_UCA_KM2_XXXX`
- `GC_POP_TOT_XXXX`
- `GHSL` 聚合指标

### 做城市扩张与效率

- `MT_UCA_KM2_XXXX`
- `MT_POP_TOT_XXXX`
- `SD_LUE_LPR_XXXX_YYYY`
- `SD_LUE_LCR_XXXX_YYYY`
- `SD_LUE_PGR_XXXX_YYYY`

### 做城市风险与暴露

- `EX_*`
- `HZ_*`
- `WA_*`
- `CL_*`

### 做城市基础设施与宜居性

- `IN_*`
- `HL_*`
- `GR_*`
- `SC_CON_*`

## 优势

1. 全球统一城市边界口径
2. 主题非常广，能快速拼城市画像
3. 变量名体系规范，适合做自动化数据字典
4. 固定边界和动态边界两套逻辑都给了
5. 开放、可下载、文档详细

## 局限与注意事项

1. 它是“城市层聚合库”，不是原始微观数据
2. 有些变量来自外部源，时间口径不完全一致
3. 同一主题内不同指标年份不同，不能默认同期
4. 部分变量受 OSM 完整性和地区覆盖差异影响
5. 不同主题的方法学差异很大，做回归前要逐个核查来源和可比性
6. 多时相版和固定边界版不能混用不说明

## 对我们后续最值得做的扩展

1. 再单独做一份 `UCDB` 全字段字典
2. 把 `15` 个主题域分别拆成子文档
3. 为城市研究高频变量做“优先变量包”
4. 把 `UCDB` 和 `GHSL`、`WorldPop`、`OSM` 建立关联图谱

## 参考来源

- [UCDB R2024A Overview](https://human-settlement.emergency.copernicus.eu/ucdb2024Overview.php)
- [GHS-UCDB R2024A product page](https://human-settlement.emergency.copernicus.eu/ghs_ucdb_2024.php)
- [JRC dataset catalogue entry](https://data.jrc.ec.europa.eu/dataset/1a338be6-7eaf-480c-9664-3a8ade88cbcd)
- [Official PDF documentation](https://human-settlement.emergency.copernicus.eu/documents/GHSL_UCDB_R2024.pdf)
