# USGS Landsat 城市研究数据卡

## 基本信息

- 数据名称：USGS Landsat
- 官方入口：
  - [USGS EarthExplorer](https://earthexplorer.usgs.gov)
  - [Landsat Missions](https://www.usgs.gov/landsat-missions)
  - [Landsat Collections in Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/landsat/)
  - [Landsat 8-9 Collection 2 Level-2 Science Product Guide](https://www.usgs.gov/media/files/landsat-8-9-collection-2-level-2-science-product-guide)
  - [Landsat Collection 2 Quality Assessment Bands](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands)

## 这个源是什么

`Landsat` 是城市研究中最经典、最稳定的中高分辨率长时间序列遥感影像体系之一。

它的核心价值在于：

1. 时间跨度极长，`1972` 至今
2. 空间分辨率适合城市尺度与都市圈尺度研究
3. 可同时支持：
   - 建成区提取
   - 土地利用/覆盖变化
   - 地表温度
   - 水体与绿地
   - 城市扩张和热岛

## 为什么对城市研究重要

城市研究里很多“变化”问题，最后都要落到 Landsat：

- 城市扩张边界怎么提
- 建成区何时扩张
- 热岛怎么测
- 绿地、水体、裸地、建设用地怎么分
- 多个年代的城市格局怎么保持可比

## 代际与时间覆盖

根据 USGS / Earth Engine 官方资料，常见代际如下：

- Landsat 1-5 MSS：`1972-1999`
- Landsat 4 TM：`1982-1993`
- Landsat 5 TM：`1984-2012`
- Landsat 7 ETM+：`1999-2024`
- Landsat 8 OLI/TIRS：`2013-Present`
- Landsat 9 OLI-2/TIRS-2：`2021-Present`

## 城市研究里最应优先使用的产品

### 1. Collection 2 Level-2

这是当前最适合城市研究的主力产品层。

官方说明明确，Landsat 8-9 Collection 2 Level-2 包含：

- Surface Reflectance, `SR`
- Surface Temperature, `ST`
- ST 计算使用的中间波段
- QA masks

### 2. Tier 1 vs Tier 2

Earth Engine 官方说明：

- `Tier 1`：几何和辐射质量更高，适合时间序列分析
- `Tier 2`：未达到 Tier 1 条件的场景，需额外审慎使用

城市研究做长时序时，优先考虑 `Tier 1`。

## 变量级拆解

下面按城市研究最常用的 `Landsat 8/9 Collection 2 Level-2` 为主干记录。

## 一、Landsat 8/9 Level-2

### 官方参考

- [Earth Engine Landsat 9 L2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC09_C02_T2_L2)
- [USGS Science Product Guide](https://www.usgs.gov/media/files/landsat-8-9-collection-2-level-2-science-product-guide)

### A. Surface Reflectance 波段

官方 Earth Engine 页面明确给出：

- `SR_B1`
  - coastal aerosol / ultra blue
  - `0.435-0.451 µm`

- `SR_B2`
  - blue
  - `0.452-0.512 µm`

- `SR_B3`
  - green
  - `0.533-0.590 µm`

- `SR_B4`
  - red
  - `0.636-0.673 µm`

- `SR_B5`
  - near infrared, `NIR`
  - `0.851-0.879 µm`

- `SR_B6`
  - shortwave infrared 1, `SWIR1`
  - `1.566-1.651 µm`

- `SR_B7`
  - shortwave infrared 2, `SWIR2`
  - `2.107-2.294 µm`

#### 统一缩放参数

- scale：`2.75e-05`
- offset：`-0.2`

#### 城市研究用途

- 建成区提取
- NDVI / NDBI / MNDWI 等指数
- 城市地表分类
- 水体、绿地、裸地、建设用地分离

### B. Surface Temperature 相关波段

Level-2 说明中明确 Landsat 8/9 还提供 `ST` 产品及其中间层。

城市研究里最关键的是：

- `ST_B10`
  - Surface Temperature
  - 来源于 TIRS Band 10

以及 ST 计算相关中间层：

- `ST_ATRAN`
  - Atmospheric Transmittance

- `ST_CDIST`
  - Distance to cloud

- `ST_DRAD`
  - Downwelled Radiance

- `ST_EMIS`
  - Emissivity

- `ST_EMSD`
  - Emissivity standard deviation

- `ST_QA`
  - Surface temperature uncertainty / QA related layer

- `ST_TRAD`
  - Thermal Radiance

- `ST_URAD`
  - Upwelled Radiance

### 城市研究用途

- 城市热岛
- 热环境时空演变
- 建成环境与温度耦合
- 绿地降温、蓝空间降温

### C. QA 波段

USGS 官方 QA 说明明确：

- `QA_PIXEL`
  - Pixel quality assessment

- `QA_RADSAT`
  - Radiometric saturation quality assessment

Level-2 还常包含：

- `SR_QA_AEROSOL`
  - aerosol attributes

#### `QA_PIXEL` 的关键含义

官方说明强调，`QA_PIXEL` 用于表示：

- fill
- cloud
- cloud shadow
- snow
- water
- cloud confidence

#### 城市研究用途

- 去云
- 去阴影
- 去雪
- 质量控制

## 二、Landsat 7 ETM+

### 官方 Earth Engine 页面

- [Landsat 7 ETM+ example page](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LE07_C02_T2)

### 关键波段

- `B1` blue
- `B2` green
- `B3` red
- `B4` NIR
- `B5` SWIR1
- `B6_VCID_1` thermal low gain
- `B6_VCID_2` thermal high gain
- `B7` SWIR2
- `B8` panchromatic, `15 m`
- `QA_PIXEL`
- `QA_RADSAT`

### 城市研究用途

- 2000 年代城市扩张
- 热岛研究
- 细化空间纹理时可用全色波段

## 三、Landsat 4/5 TM

### 价值

- 1980s-2012 的城市变化主干数据
- 非常适合拉长时间序列

### 关键波段逻辑

- blue / green / red / NIR / SWIR1 / thermal / SWIR2

### 城市研究用途

- 改革开放后长期城市扩张
- 老工业城市土地变化
- 长期热岛变化

## 四、MSS

### 价值

- 最早可追溯到 1970s
- 分辨率和光谱能力较弱，但对超长时序城市演化仍有意义

### Earth Engine 官方示例关键波段

- `B4` green
- `B5` red
- `B6` NIR1
- `B7` NIR2
- `QA_PIXEL`
- `QA_RADSAT`

## 城市研究里最常用的指标构建

### 城市扩张

- `SR_B5`, `SR_B4`, `SR_B6`
- 常见指数：
  - `NDBI`
  - `NDVI`
  - `MNDWI`

### 城市热岛

- `ST_B10`
- `QA_PIXEL`
- 与 `NDVI`、`NDBI` 联合

### 不透水面与建成环境

- red / NIR / SWIR 组合
- 多时相分类

### 蓝绿空间

- `NDVI`
- `MNDWI`

## 获取方式

### 官方主入口

- [USGS EarthExplorer](https://earthexplorer.usgs.gov)

### 常见平台

- USGS 下载
- Earth Engine

### 文件和产品层

- Level-1
- Level-2
- Tier 1 / Tier 2

## 优势

1. 时间跨度极长
2. 30m 级别非常适合城市研究
3. SR 和 ST 一起提供时非常强
4. QA 体系成熟

## 局限与注意事项

1. 做城市热岛时一定要同步使用 QA
2. 不同代传感器之间做长序列时要注意传感器差异
3. Landsat 7 存在 `SLC-off` 时段问题，需要额外处理
4. 城市研究不要只拿 RGB，可见光，通常要联合 NIR/SWIR/thermal

## 我们后续值得补的点

1. 单独做一张 `Landsat 城市常用指数卡`
2. 单独做一张 `Landsat QA bitmask 解读卡`
3. 单独做一张 `Landsat 热岛工作流卡`

## 参考来源

- [USGS EarthExplorer](https://earthexplorer.usgs.gov)
- [Landsat Missions](https://www.usgs.gov/landsat-missions)
- [Landsat 8-9 Collection 2 Level-2 Science Product Guide](https://www.usgs.gov/media/files/landsat-8-9-collection-2-level-2-science-product-guide)
- [Landsat Collection 2 Quality Assessment Bands](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands)
- [Landsat Collections in Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/landsat/)
- [Landsat 9 Level 2 example](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC09_C02_T2_L2)
- [Landsat 7 ETM+ example](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LE07_C02_T2)
