# GHSL 数据卡

## 基本信息

- 数据名称：Global Human Settlement Layer，简称 `GHSL`
- 维护机构：European Commission Joint Research Centre，欧洲委员会联合研究中心
- 官方主页：[GHSL 官网](https://human-settlement.emergency.copernicus.eu/about.php)
- 数据总览页：[GHSL datasets](https://human-settlement.emergency.copernicus.eu/datasets.php)
- 下载向导：[GHSL download wizard](https://human-settlement.emergency.copernicus.eu/downloadWizard.php)
- 学科关联：城市研究、城市扩张、城市边界、全球城市比较、人口空间化、建成环境、暴露风险、空间规划
- 当前卡片范围：本卡优先覆盖 `GHSL Data Package R2023A` 的主干产品与直接支持数据，不展开 `UCDB`、`OBAT`、`WUP R2025A` 这些可单独建卡的后续产品

## 这个源为什么重要

`GHSL` 不是单一数据集，而是一整套全球统一口径的人类聚居数据体系。对城市研究来说，它最重要的价值有五个：

1. 提供全球统一口径的建成区、人口和城乡分类
2. 能做跨国、跨区域、跨时期城市比较
3. 能把“城市边界/建成区/人口暴露”放到同一套逻辑下分析
4. 有相对清晰的产品谱系，适合后续接入 AI 检索和工作流
5. 开放、免费、无需注册即可直接下载主包

## GHSL 主产品结构

根据 GHSL 官方总览与下载向导，`R2023A` 主包包含以下核心产品：

1. `GHS-BUILT-S R2023A`：建成面 built-up surface
2. `GHS-BUILT-H R2023A`：建筑高度 building height
3. `GHS-BUILT-V R2023A`：建成体量 built-up volume
4. `GHS-BUILT-C R2023A`：聚落内部特征 settlement characteristics
5. `GHS-POP R2023A`：人口栅格 population grid
6. `GHS-SMOD R2023A`：城乡聚落分类 settlement model / DEGURBA stage I
7. `GHS-DUC R2023A`：行政单元城乡分类 DEGURBA stage II
8. `GHS-SDATA R2023A`：支持数据 supporting data
9. `GHS-BUILT-LAUSTAT R2023A`：欧洲 LAU 建成面统计

对城市研究最关键的通常是前 6 个。

## 时间与空间组织

- 全球覆盖：全球
- 主要时间节点：`1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030`
- 时间间隔：5 年
- 常见坐标系统：
  - `World Mollweide (ESRI:54009)`
  - `WGS84 (EPSG:4326)`，部分产品提供 3 arc-second / 30 arc-second 版本
- 常见空间分辨率：
  - `10 m`：主要用于 2018 年高分辨率观测产品
  - `100 m`
  - `1 km`
  - `3 arc-second`
  - `30 arc-second`

## 变量级产品拆解

下面按“产品 -> 可直接用的变量/波段/分类字段”拆开记录。

### 1. GHS-BUILT-S R2023A

- 产品含义：建成面栅格
- 官方说明：
  - 总建成面
  - 非居住主导建成面 `NRES`
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_buS2023.php)
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/9f06f36f-4b11-47ec-abb0-4f8b7b1d72ea)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_S)

#### 变量/波段

下载主包与 Earth Engine 的命名略有差异：

- 下载包主变量 1：`GHS_BUILT_S_E<epoch>_...`
  - 含义：某一时期总建成面
  - 单位：`m^2`
- 下载包主变量 2：`GHS_BUILT_S_NRES_E<epoch>_...`
  - 含义：某一时期非居住主导建成面
  - 单位：`m^2`
- Earth Engine 对应波段：
  - `built_surface`
  - `built_surface_nres`

#### 特别说明

- 100m / 1km 版本记录的是每个网格内“预测的建成面积”
- 2018 年额外提供 10m 观测产品
- 官方文档指出：
  - `GHS_BUILT_S_E2018_..._10`：`BUFRAC`，值域 `0-100`
  - `GHS_BUILT_S_NRES_E2018_..._10`：10m 非居住布尔标识，`0=non-NRES, 1=NRES`

#### 典型研究用途

- 城市扩张
- 建成区边界提取
- 城市蔓延与紧凑度分析
- 与人口叠置计算人口密度、地均人口
- 与夜间灯光、路网、POI 联合做城市形态比较

### 2. GHS-BUILT-H R2023A

- 产品含义：建筑高度
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_buH2023.php)
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/85005901-3a49-48dd-9d19-6261354f56fe)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_H)

#### 变量/波段

- 下载包变量 1：`GHS-BUILT-H_ANBH_GLOBE_R2023A`
  - 含义：`ANBH = Average Net Building Height`
  - 单位：米
  - 类型：Float
- 下载包变量 2：`GHS-BUILT-H_AGBH_GLOBE_R2023A`
  - 含义：`AGBH = Average Gross Building Height`
  - 官方说明为“每单位表面积上的建成体积量”
  - 类型：Float
- Earth Engine 当前暴露的简化波段：
  - `built_height`
  - 含义：平均建筑高度
  - 单位：米

#### 时间与分辨率

- 参考年份：`2018`
- 常用分辨率：`100 m`

#### 典型研究用途

- 城市垂直生长
- 建成环境强度
- 高密度开发识别
- 与人口、热环境、土地价格做三维城市结构分析

### 3. GHS-BUILT-V R2023A

- 产品含义：建成体量 / 建筑体积
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_buV2023.php)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_V)
  - [JRC 检索页](https://data.jrc.ec.europa.eu/dataset/ab2f107a-03cd-47a3-85e5-139d8ec63283)

#### 变量/波段

- 下载包变量 1：`GHS_BUILT_V_E<epoch>_...`
  - 含义：总建成体量
  - 单位：`m^3`
- 下载包变量 2：`GHS_BUILT_V_NRES_E<epoch>_...`
  - 含义：非居住主导建成体量
  - 单位：`m^3`
- Earth Engine 对应波段：
  - `built_volume_total`
  - `built_volume_nres`

#### 方法学关系

- 官方说明指出，该产品由：
  - `GHS-BUILT-S`
  - `GHS-BUILT-H`
  共同推得

#### 典型研究用途

- 用“体量”而不只是“面积”衡量城市开发强度
- 估计住宅/非住宅建成强度
- 支撑人口空间化
- 做城市三维密度和暴露分析

### 4. GHS-BUILT-C R2023A

- 产品含义：聚落内部特征
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_buC2023.php)
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/3c60ddf6-0586-4190-854b-f6aa0edc2a30)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_C)

这个产品对城市研究很重要，因为它开始进入“城市内部结构”。

#### 4.1 官方下载包中的两个核心子层

- `GHS-BUILT-C_FUN_GLOBE_R2023A`
  - 含义：建成空间功能分类
  - 分辨率：`10 m`
  - 值域：
    - `0 = non-BU`
    - `1 = RES`
    - `2 = NRES`

- `GHS-BUILT-C_MSZ_GLOBE_R2023A`
  - 含义：`MSZ = Morphological Settlement Zone`
  - 分辨率：`10 m`
  - 值域：`1-25`
  - 官方解释：依据内部表面特征、土壤封闭/硬化特征、以及居住/非居住功能特征，对聚落形态进行分类

#### 4.2 Earth Engine 暴露的组合分类波段

- 波段名：`built_characteristics`
- 分辨率：`10 m`
- 分类码如下：

| 值 | 含义 |
| --- | --- |
| 1 | open spaces, low vegetation surfaces |
| 2 | open spaces, medium vegetation surfaces |
| 3 | open spaces, high vegetation surfaces |
| 4 | open spaces, water surfaces |
| 5 | open spaces, road surfaces |
| 11 | built spaces, residential, building height <= 3m |
| 12 | built spaces, residential, 3m < building height <= 6m |
| 13 | built spaces, residential, 6m < building height <= 15m |
| 14 | built spaces, residential, 15m < building height <= 30m |
| 15 | built spaces, residential, building height > 30m |
| 21 | built spaces, non-residential, building height <= 3m |
| 22 | built spaces, non-residential, 3m < building height <= 6m |
| 23 | built spaces, non-residential, 6m < building height <= 15m |
| 24 | built spaces, non-residential, 15m < building height <= 30m |
| 25 | built spaces, non-residential, building height > 30m |

#### 典型研究用途

- 居住/非居住空间识别
- 城市内部功能结构
- 建成空间细分
- 低层/中高层/超高层建成环境识别
- 城市热环境、交通设施、工业用地、商业用地相关分析

### 5. GHS-POP R2023A

- 产品含义：人口栅格
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_pop2023.php)
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/2ff68a52-5b5b-4a22-8f40-c41da8332cfe)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_POP)

#### 变量/波段

- 下载包变量：`GHS_POP_E<epoch>_...`
  - 含义：某一时期的人口数
  - 单位：每格人口数
  - 类型：Float
- Earth Engine 对应波段：
  - `population_count`

#### 来源逻辑

- 官方说明：人口估计与预测来自 `CIESIN GPWv4.11`
- 空间细分时结合了 GHSL 的：
  - 建成面
  - 建成体量
  - 居住/非居住信息

#### 典型研究用途

- 城市人口密度
- 人口暴露
- 城市扩张与人口耦合
- 人均建成面/体量
- 与环境、交通、基础设施做公平性和可达性分析

### 6. GHS-SMOD R2023A

- 产品含义：城乡聚落分类
- 本质：`Degree of Urbanisation stage I`
- 官方入口：
  - [产品页](https://human-settlement.emergency.copernicus.eu/ghs_smod2023.php)
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/a0df7a6f-49de-46ea-9bde-563437a6e2ba)
  - [Earth Engine 目录页](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_SMOD_V2-0)
  - [分类定义页](https://human-settlement.emergency.copernicus.eu/degurbaDefinitions.php)

#### 变量/波段

- 下载包变量：`GHS_SMOD_E<epoch>_...`
- Earth Engine 波段：`smod_code`

#### 二级分类码

| 值 | 含义 |
| --- | --- |
| -200 | No Data |
| 10 | Water |
| 11 | Very low density rural |
| 12 | Low density rural |
| 13 | Rural cluster |
| 21 | Suburban or peri-urban |
| 22 | Semi-dense urban cluster |
| 23 | Dense urban cluster |
| 30 | Urban centre |

#### 说明

- 分辨率：`1 km`
- 官方说明：压缩包还包含 `2020` 年聚落边界的 `GPKG` 文件
- 一级分类可由二级分类聚合得到

#### 典型研究用途

- 统一口径界定城市、郊区、乡村
- 全球城市边界比较
- 城市化阶段识别
- 做城市样本筛选和分层

### 7. GHS-DUC R2023A

- 产品含义：行政单元的 DEGURBA 分类
- 官方入口：
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/dc0eb21d-472c-4f5a-8846-823c50836305)
- 说明：
  - 这是 `Degree of Urbanisation stage II`
  - 基于 `GHS-SMOD` 和 `GHS-POP`
  - 官方说明包含 Excel 总表和按 GADM 层级拆分的 CSV

#### 适用场景

- 如果研究单元是行政区，而不是规则栅格
- 做城市/镇/乡的行政单元分组
- 与政策、财政、统计年鉴等行政单元数据拼接

### 8. GHS-SDATA R2023A

- 产品含义：支持数据
- 官方入口：
  - [JRC 目录页](https://data.jrc.ec.europa.eu/dataset/7520c0f6-a54c-41e7-8f13-1ea3abfac320)

#### 当前已知条目

- `GHS-SDATA_LDS-QUANT_GLOBE_R2023A`
  - 含义：多时相 `GHS-BUILT` 生产用 Landsat 影像数量支持层
  - 分辨率：`100 m`
- `GHS-SDATA_WUP2018-BOUNDARIES_GLOBE_R2023A`
  - 含义：UN World Urbanization Prospects 2018 城市边界估计数据
  - 作用：为 `GHS-POP` 多时相生产提供城市边界支持

#### 用途

- 不是最常直接上手的分析层
- 但对理解主产品生成逻辑、检查边界和质量控制很有帮助

## 城市研究最常用的变量组合

如果从城市研究任务出发，`GHSL` 里最有价值的组合通常是：

1. `built_surface + population_count`
   - 用于人口密度、城市扩张、土地开发强度
2. `built_surface + built_height + built_volume_total`
   - 用于二维扩张与三维增长联合分析
3. `built_surface_nres + built_volume_nres + GHS-BUILT-C_FUN`
   - 用于居住/非居住功能结构分析
4. `smod_code + population_count`
   - 用于城市-郊区-乡村统一划分
5. `built_characteristics`
   - 用于城市内部结构细分与图件表达

## 获取方式

- 官方说明：开放、免费、可匿名访问主数据下载
- 官网下载入口：
  - [GHSL download wizard](https://human-settlement.emergency.copernicus.eu/downloadWizard.php)
  - [JRC Data Catalogue](https://data.jrc.ec.europa.eu/collection/GHSL)
- 开发友好入口：
  - [Google Earth Engine GHSL catalog](https://developers.google.com/earth-engine/datasets/tags/ghsl)

## 可靠性与注意事项

### 优势

- 全球统一口径
- 多时相，适合长周期城市演化
- 建成面、人口、城乡分类能互相衔接
- 公开透明，方法文档比较完整

### 注意事项

1. `GHSL` 不是地方统计，适合做全球/区域比较，不一定等于地方官方口径
2. `2018` 的高分辨率产品与多时相插值产品不能混为一个概念
3. `NRES` 是“非居住主导”而不是完整土地用途分类体系
4. `SMOD` 很适合全球统一比较，但未必等同各国本土“城市定义”
5. 如果研究非常依赖城市内部精细功能区，仍需结合 OSM、POI、地籍、规划和本地开放数据

## 我们后续还应补的点

1. `GHS-BUILT-C_MSZ` 的 1-25 类全量图例
2. `GHS-DUC` 的具体字段名与表结构
3. `GHS-UCDB R2024A` 的变量级卡片
4. `GHS-OBAT R2024A` 的建筑级属性字段
5. `WUP R2025A` 的长期预测变量

## 适合在论文里怎么用

- 全球或跨国城市扩张比较
- 用统一口径定义城市边界
- 比较城市二维扩张与三维增长
- 评估城市人口暴露与建成环境关系
- 作为夜间灯光、遥感地表温度、空气污染、交通可达性的底层空间框架

## 参考来源

- [GHSL overview](https://human-settlement.emergency.copernicus.eu/dataToolsOverview.php)
- [GHSL datasets](https://human-settlement.emergency.copernicus.eu/datasets.php)
- [GHSL download wizard](https://human-settlement.emergency.copernicus.eu/downloadWizard.php)
- [GHSL Data Package 2023 report landing page](https://human-settlement.emergency.copernicus.eu/documents/GHSL_Data_Package_2023.pdf)
- [GHS-BUILT-S Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_S)
- [GHS-BUILT-H Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_H)
- [GHS-BUILT-V Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_V)
- [GHS-BUILT-C Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_BUILT_C)
- [GHS-POP Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_POP)
- [GHS-SMOD Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/JRC_GHSL_P2023A_GHS_SMOD_V2-0)
