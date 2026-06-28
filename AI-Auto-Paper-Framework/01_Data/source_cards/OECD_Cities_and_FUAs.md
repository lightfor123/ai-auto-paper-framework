# OECD Cities and Functional Urban Areas 数据卡

## 基本信息

- 数据名称：OECD Definition of Cities and Functional Urban Areas / OECD cities and functional urban areas database
- 维护机构：OECD
- 官方入口：
  - [OECD Definition of Cities and Functional Urban Areas](https://www.oecd.org/en/data/datasets/oecd-definition-of-cities-and-functional-urban-areas.html)
  - [OECD Geographical Definitions](https://www.oecd.org/en/data/datasets/oecd-geographical-definitions.html)
  - [OECD Regions and Cities Atlas](https://www.oecd.org/en/data/tools/oecd-regions-and-cities-atlas.html)
  - [OECD regional statistics landing page](https://www.oecd.org/regional/regional-statistics/)

## 这个源是什么

这是 OECD 用于国际比较的一套城市与功能城市区定义体系，以及围绕这些空间单元发布的城市指标平台。

它的核心不只是“有一批城市数据”，而是先给出：

1. 什么是 `city`
2. 什么是 `functional urban area (FUA)`
3. 如何跨国统一城市边界与通勤圈口径
4. 基于这些边界发布哪些城市指标

官方说明明确：

- `city` 的定义基于人口密度与栅格连续性
- `FUA` 在城市边界基础上，纳入经济上通过通勤相连接的周边地区
- 对于没有通勤流数据的国家，提供 `estimated Functional Urban Areas (eFUAs)`
- 全球大约提供 `9,000` 个、人口至少 `50,000` 的 `eFUAs`

## 为什么对城市研究重要

`OECD` 这套体系非常适合：

1. 统一城市边界和通勤圈口径
2. 做“城市核心区 vs 功能城市区”比较
3. 研究通勤整合、都市圈、都市圈扩张、城市规模等级
4. 做跨国城市比较，尤其是 OECD 和 partner countries

如果 `Eurostat` 更像欧洲城市统计库，那么 `OECD FUA` 更像城市边界与功能区定义框架加指标平台。

## 核心概念

### 1. City

- 基于 `degree of urbanisation`
- 依赖人口密度和栅格连续性识别高密度城市核心

### 2. Functional Urban Area, `FUA`

- 在 `city` 基础上扩展
- 使用通勤流识别经济上相连的腹地
- 目标是捕捉真正的劳动和生活都市圈

### 3. estimated FUA, `eFUA`

- 对没有可用通勤流数据的国家使用估计方法
- 不遵循行政边界
- 用于世界范围的城市比较

## 数据结构

根据 OECD 官方数据说明，这个源可以拆成三层：

### A. 定义与边界层

- 城市列表
- FUA 列表
- 城市边界 shapefiles
- FUA 边界 shapefiles
- FUA 内 municipalities 对应表

### B. 指标层

- OECD cities and functional urban areas database
- OECD Regions and Cities Atlas 中的 cities/FUAs 指标

### C. 全球扩展层

- eFUA 边界
- `Cities in the World: A New Perspective on Urbanisation` 相关比较框架

## 空间单元

### 城市核心区

- 适合研究高密度核心城市本体

### FUA

- 适合研究都市圈
- 尤其适合：
  - 通勤联系
  - 就业腹地
  - 城市外围扩张
  - 核心区与周边区一体化

### municipality list

- 适合把本地行政数据映射进 FUA

## 变量级理解

`OECD Cities and FUAs` 和 `UCDB` 不同，它不是一个单表式的完整字段字典入口。对它来说，“变量级”需要分成两类理解：

1. 边界定义变量
2. 指标平台变量

## 一、边界与定义变量

这部分是最基础也最重要的变量层。

### 代表性字段类型

- `country`
  - 国家

- `city name`
  - 城市名

- `FUA name`
  - 功能城市区名

- `core city / commuting zone`
  - 核心区与通勤区区分

- `municipality membership`
  - 某 municipality 是否属于某 FUA

- `population threshold`
  - 例如全球 `eFUA` 至少 `50,000` 人

- `commuting flow based linkage`
  - 是否由通勤联系纳入 FUA

#### 城市研究意义

- 都市圈边界统一
- 通勤圈研究
- 样本筛选
- 行政单元向 FUA 映射

## 二、指标平台变量

OECD 官方并没有在主定义页直接给出完整变量字典，但官方说明和 Atlas 页面可确认其常用指标主题包括：

- demographic trends
- economic performance
- labour market dynamics
- environmental statistics

另一个 OECD official page 明确指出：

- `Local Data Portal` 覆盖 `100+ indicators`
- `10 key themes`
- 覆盖 `225,000+ municipalities and local areas`

虽然这和 FUA 数据平台不完全同一层，但说明 OECD 城市系统可关联到很丰富的城市和地方指标。

### 典型指标主题

#### A. Demography

- population
- population growth
- age structure
- migration related indicators

#### B. Economy

- GDP 或经济表现相关指标
- productivity
- business dynamics

#### C. Labour market

- employment
- unemployment
- labour force dynamics

#### D. Environment / Climate

- emissions
- environment quality
- climate related local indicators

#### E. Transport / Accessibility

- transport related local indicators
- 通勤与可达性相关比较

## 数据条目层级

基于官方页面，目前对城市研究最有价值的具体条目可理解为：

### 1. List of FUAs by country

- 各国 FUA 列表
- 适合建立国家内都市圈清单

### 2. Boundaries shapefiles for cities

- 城市核心区边界

### 3. Boundaries shapefiles for FUAs

- 功能城市区边界

### 4. List of municipalities in FUAs and cities

- 对应关系表
- 对做行政数据映射特别关键

### 5. eFUA boundaries worldwide

- 全球估计功能城市区边界
- 适合全球城市比较

### 6. OECD Regions and Cities Atlas indicators

- 城市/FUA 指标可视化和导出入口

## 获取方式

### 官方主入口

- [OECD Definition of Cities and Functional Urban Areas](https://www.oecd.org/en/data/datasets/oecd-definition-of-cities-and-functional-urban-areas.html)
- [OECD Regions and Cities Atlas](https://www.oecd.org/en/data/tools/oecd-regions-and-cities-atlas.html)

### 典型获取内容

- 边界 shapefile
- 各国城市与 FUA 列表
- municipality 对应关系表
- Atlas 中的指标数据

## 对城市研究最常用的变量组合

### 做都市圈边界统一

- city boundary
- FUA boundary
- municipality membership

### 做城市核心区与都市圈对比

- city population
- FUA population
- city area
- FUA area

### 做通勤都市圈研究

- core city indicator
- commuting zone membership

### 做全球比较

- eFUA boundary
- population thresholded urban systems

## 优势

1. 城市与都市圈定义很强
2. 跨国可比性高
3. 适合城市研究里经常最棘手的“边界口径”问题
4. 可与 Eurostat、GHSL、WorldPop、国家统计和本地行政数据联动

## 局限与注意事项

1. 它的第一价值是“定义与边界”，不是所有研究都能直接从这里拿到细颗粒指标
2. 各类指标常需要通过 Atlas 或其他 OECD 平台补取
3. FUA 定义高度依赖通勤逻辑，未必适合所有研究问题
4. eFUA 是估计边界，不等于官方行政或统计边界

## 适合怎样用

- 当论文需要“都市圈口径”而不是行政市口径时，优先考虑它
- 当要做跨国城市比较时，把它作为边界标准非常有价值
- 当要把地方行政单元拼到都市圈时，`municipality membership` 尤其关键

## 我们后续值得补的点

1. 单独抽出 `boundary files` 与 `indicator platform` 两张子卡
2. 补一份 OECD Atlas 常用城市指标字典
3. 补 `eFUA` 方法说明和常见研究使用范式

## 参考来源

- [OECD Definition of Cities and Functional Urban Areas](https://www.oecd.org/en/data/datasets/oecd-definition-of-cities-and-functional-urban-areas.html)
- [OECD Geographical Definitions](https://www.oecd.org/en/data/datasets/oecd-geographical-definitions.html)
- [OECD Regions and Cities Atlas](https://www.oecd.org/en/data/tools/oecd-regions-and-cities-atlas.html)
- [Regions, cities and local statistics](https://www.oecd.org/regional/regional-statistics/)
