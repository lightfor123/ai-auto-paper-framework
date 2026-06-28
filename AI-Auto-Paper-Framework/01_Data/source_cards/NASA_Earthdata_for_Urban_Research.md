# NASA Earthdata 城市研究数据卡

## 基本信息

- 数据名称：NASA Earthdata
- 官方主页：[NASA Earthdata](https://www.earthdata.nasa.gov)
- 这不是单一数据集，而是 NASA 地球科学数据分发与发现总入口
- 对城市研究最常用的数据中心与入口：
  - [SEDAC](https://www.earthdata.nasa.gov/centers/sedac-daac)
  - [LP DAAC](https://lpdaac.usgs.gov)
  - [LAADS DAAC](https://ladsweb.modaps.eosdis.nasa.gov)
  - [Earthdata Search](https://search.earthdata.nasa.gov)

## 这个源是什么

`NASA Earthdata` 更像一个“数据生态入口”，它内部有很多数据中心和产品线。

对城市研究来说，最有价值的不是把它当成一个笼统门户，而是直接抓住几条高频产品线：

1. 夜间灯光
2. 地表温度
3. 植被与绿度
4. 土地覆盖
5. 人口与社会经济栅格
6. 灾害与暴露相关产品

## 为什么对城市研究重要

NASA Earthdata 的优势在于：

1. 全球覆盖
2. 长时间序列
3. 遥感与人类活动数据可联动
4. 数据文档通常较完整
5. 很多产品已能直接在 Earth Engine、LP DAAC、LAADS、SEDAC 环境中取用

## 对城市研究最重要的产品线

下面按“城市研究高频子产品”来拆。

## 一、夜间灯光：Black Marble / VIIRS

### 官方入口

- [Nighttime Lights overview](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/science-domain/nighttime-lights)
- [VNP46A2 product page](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/products/VNP46A2/)
- [Earth Engine VNP46A2](https://developers.google.com/earth-engine/datasets/catalog/NASA_VIIRS_002_VNP46A2)
- [Black Marble User Guide](https://ladsweb.modaps.eosdis.nasa.gov/api/v2/content/archives/Document%20Archive/Science%20Data%20Product%20Documentation/VIIRS_Black_Marble_UG_v1.3_Sep_2022.pdf)

### 产品体系

NASA 官方说明指出，Black Marble 产品套件包含：

- 两个 daily products
- 一个 monthly composite
- 一个 yearly composite

对城市研究最关键的常用产品是：

### 1. `VNP46A2`

- 全名：`VIIRS/NPP Gap-Filled Lunar BRDF-Adjusted Nighttime Lights Daily L3 Global 500m Linear Lat Lon Grid`
- 时间分辨率：`Daily`
- 空间分辨率：`15 arc-second`，约 `500 m`
- 起始时间：`2012-01-19` 起
- 数据格式：`HDF5`
- DOI：[10.5067/VIIRS/VNP46A2.002](https://doi.org/10.5067/VIIRS/VNP46A2.002)

#### 变量/波段

官方 user guide 和 Earth Engine 都明确给出了以下核心层：

- `DNB_BRDF_Corrected_NTL`
  - 月光和大气校正后的夜间灯光辐亮度
  - 单位：`nW·cm^-2·sr^-1`

- `Gap_Filled_DNB_BRDF_Corrected_NTL`
  - 缺口填补后的校正夜间灯光
  - 单位：`nW·cm^-2·sr^-1`

- `DNB_Lunar_Irradiance`
  - 月辐照度
  - 单位：`nW·cm^-2`

- `Latest_High_Quality_Retrieval`
  - 最近一次高质量反演信息

- `Mandatory_Quality_Flag`
  - 强制质量标记
  - 值域：`0-3`，v2.0 另扩展说明了 `lunar eclipse`、`aurora`、`glint` 等质量情形

- `Snow_Flag`
  - 积雪标记
  - 值域：`0-1`

- `QF_Cloud_Mask`
  - 云掩膜质量标记
  - 位编码，含 day/night、land/water 等信息

### 城市研究用途

- 城市扩张
- 经济活动代理
- 夜间活力
- 灾后恢复
- 停电与冲击事件监测
- 城市发展不平衡

### 使用提醒

1. 城市研究中优先使用 `Gap_Filled_DNB_BRDF_Corrected_NTL`
2. 需要结合 `Mandatory_Quality_Flag` 和 `QF_Cloud_Mask`
3. 夜间灯光并不是 GDP，但常被用作经济活动代理变量

## 二、人口与社会经济：SEDAC / GPW

### 官方入口

- [SEDAC DAAC](https://www.earthdata.nasa.gov/centers/sedac-daac)
- [GPW project page](https://www.earthdata.nasa.gov/data/projects/gpw)
- [GPWv4 population count](https://www.earthdata.nasa.gov/data/catalog/esdis-ciesin-sedac-gpwv4-popcount-r11-4.11)
- [GPWv4 population density](https://www.earthdata.nasa.gov/data/catalog/sedac-ciesin-sedac-gpwv4-popdens-r11-4.11)
- [Population Estimator](https://www.earthdata.nasa.gov/data/tools/sedac-population-estimator)

### 核心产品：`GPWv4.11`

`GPWv4.11` 是城市研究里非常常用的人口底盘。

#### 1. Population Count

- 产品名：`GPWv4: Population Count, Revision 11`
- 时间点：`2000, 2005, 2010, 2015, 2020`
- 空间分辨率：`30 arc-second`，约 `1 km`
- 单位：每像元人口数

#### 2. Population Density

- 产品名：`GPWv4: Population Density, Revision 11`
- 时间点：`2000, 2005, 2010, 2015, 2020`
- 空间分辨率：`30 arc-second`
- 单位：`persons/km²`

#### 3. Administrative Unit Center Points with Population Estimates

- 行政单元质心人口估计
- 含人口数、人口密度、行政单元名称、面积等辅助字段

### 城市研究用途

- 城市人口密度
- 人口暴露
- 都市圈人口变化
- 与灯光、热环境、污染叠置分析

## 三、地表温度：MODIS LST

### 官方入口

- [MOD11A2 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD11A2)

### 核心产品：`MOD11A2.061`

- 全名：`Terra Land Surface Temperature and Emissivity 8-Day Global 1km`
- 提供方：NASA LP DAAC
- 时间分辨率：`8 days`
- 空间分辨率：`1 km`
- 时间覆盖：从 `2000-02-18` 起
- DOI：[10.5067/MODIS/MOD11A2.061](https://doi.org/10.5067/MODIS/MOD11A2.061)

### 变量/波段

Earth Engine 页面明确指出它包含：

- `LST_Day_1km`
  - 白天地表温度

- `LST_Night_1km`
  - 夜间地表温度

- `QC_Day`
  - 日间质量控制

- `QC_Night`
  - 夜间质量控制

- `Day_view_time`
- `Night_view_time`
- `Day_view_angle`
- `Night_view_angle`
- `Emis_31`
- `Emis_32`
- `Clear_day_cov`
- `Clear_night_cov`

### 城市研究用途

- 城市热岛
- 昼夜热差
- 绿地降温效应
- 建成环境与温度耦合

## 四、植被与绿度：MODIS NDVI / EVI

### 官方入口

- [MOD13Q1 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD13Q1)

### 核心产品：`MOD13Q1.061`

- 全名：`Terra Vegetation Indices 16-Day Global 250m`
- 时间分辨率：`16 days`
- 空间分辨率：`250 m`
- 时间覆盖：从 `2000-02-18` 起

### 变量/波段

Earth Engine 页面明确给出：

- `NDVI`
  - 归一化植被指数
  - scale：`0.0001`

- `EVI`
  - 增强植被指数
  - scale：`0.0001`

- `DetailedQA`
  - VI quality indicators
  - 含 bitmask

### 城市研究用途

- 城市绿度
- 绿色基础设施
- 热环境缓解
- 城市生态环境质量

## 五、土地覆盖：MODIS Land Cover Type

### 官方入口

- [MCD12Q1 LAADS product page](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/products/MCD12Q1/)
- [MCD12Q1 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MCD12Q1)

### 核心产品：`MCD12Q1.061`

- 全名：`MODIS Land Cover Type Yearly Global 500m`
- 时间分辨率：`Annual`
- 空间分辨率：`500 m`
- 时间覆盖：`2001-2024`

### 变量/波段

Earth Engine 页面明确给出：

- `LC_Type1`
  - IGBP 分类

- `LC_Type2`
  - UMD 分类

- `LC_Type3`
  - LAI 分类

- `LC_Type4`
  - BIOME-BGC 分类

- `LC_Type5`
  - PFT 分类

- `LC_Prop1`
  - FAO LCCS1 land cover layer

- `LC_Prop2`
  - FAO LCCS2 land use layer

- `LC_Prop3`
  - FAO LCCS3 surface hydrology layer

- `LC_Prop1_Assessment`
  - LCCS1 置信度，`0-100%`

- `LC_Prop2_Assessment`
  - LCCS2 置信度

- `LC_Prop3_Assessment`
  - LCCS3 置信度

- `QC`
  - 质量控制层

- `LW`
  - Land / Water mask

### 城市研究用途

- 城市土地覆盖背景
- 建成区周边生态基底
- 城市扩张前后地类变化
- 城市-生态界面研究

## 六、Landsat 系列入口

虽然更常单独归在 `USGS Landsat`，但在 NASA 生态里它仍是城市研究非常高频的遥感入口。

### 代表性产品

- [Landsat 8 Level 2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T2_L2)

### 核心变量类型

- surface reflectance bands
- land surface temperature bands
- QA bands

### 城市研究用途

- 城市扩张
- 建成区提取
- 土地利用/覆盖分类
- 热岛精细分析

## 获取方式

### 统一入口

- [Earthdata Search](https://search.earthdata.nasa.gov)

### 分中心入口

- 夜间灯光：LAADS DAAC
- MODIS 陆地：LP DAAC / Earth Engine
- 人口与社会经济：SEDAC

### 开发友好入口

- Earth Engine 公共数据目录
- NASA / DAAC 官方 API 与下载页

## 对城市研究最有价值的变量组合

### 城市活力与经济代理

- `VNP46A2 Gap_Filled_DNB_BRDF_Corrected_NTL`
- `GPW population density`

### 城市热岛

- `MOD11A2 LST_Day_1km`
- `MOD11A2 LST_Night_1km`
- `MOD13Q1 NDVI/EVI`

### 城市扩张与生态背景

- `MCD12Q1 LC_Type*`
- `Landsat SR/LST`
- `GPW population count`

### 城市暴露与脆弱性

- `GPW population count`
- `MOD11A2`
- 夜间灯光

## 优势

1. 全球覆盖
2. 长时序
3. 城市活动、人口、热环境、植被、土地覆盖都能接起来
4. 文档和引用体系较规范
5. 很适合和 GHSL、WorldPop、OSM 联合使用

## 局限与注意事项

1. `NASA Earthdata` 是平台，不是一个口径统一的单库
2. 不同 DAAC 产品格式、访问方式和 QA 逻辑不同
3. 很多城市研究不能只看主变量，必须同步看 QA 层
4. 500m 或 1km 产品适合区域或都市圈分析，不总适合街区级研究

## 我们后续值得补的点

1. 单独拆 `Black Marble` 子卡
2. 单独拆 `MOD11A2` 城市热环境卡
3. 单独拆 `MCD12Q1` 分类体系解释表
4. 补 `Earthdata Search` 的实际筛选流程说明

## 参考来源

- [NASA Earthdata](https://www.earthdata.nasa.gov)
- [SEDAC DAAC](https://www.earthdata.nasa.gov/centers/sedac-daac)
- [GPW project page](https://www.earthdata.nasa.gov/data/projects/gpw)
- [GPWv4 population count R11](https://www.earthdata.nasa.gov/data/catalog/esdis-ciesin-sedac-gpwv4-popcount-r11-4.11)
- [GPWv4 population density R11](https://www.earthdata.nasa.gov/data/catalog/sedac-ciesin-sedac-gpwv4-popdens-r11-4.11)
- [Population Estimator](https://www.earthdata.nasa.gov/data/tools/sedac-population-estimator)
- [Nighttime Lights overview](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/science-domain/nighttime-lights)
- [VNP46A2 product page](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/products/VNP46A2/)
- [Earth Engine VNP46A2](https://developers.google.com/earth-engine/datasets/catalog/NASA_VIIRS_002_VNP46A2)
- [MOD11A2 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD11A2)
- [MOD13Q1 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD13Q1)
- [MCD12Q1 product page](https://ladsweb.modaps.eosdis.nasa.gov/missions-and-measurements/products/MCD12Q1/)
- [MCD12Q1 Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MCD12Q1)
