# Copernicus Urban Atlas 数据卡

## 基本信息

- 数据名称：Copernicus Urban Atlas，简称 `Urban Atlas` 或 `UA`
- 维护机构：Copernicus Land Monitoring Service, CLMS
- 官方入口：
  - [Urban Atlas 2006](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2006)
  - [Urban Atlas 2012](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2012)
  - [Urban Atlas 2018](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2018)
  - [Urban Atlas 2006-2012 Change](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-change-2006-2012)
  - [Urban Atlas 2012-2018 Change](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-change-2012-2018)
  - [Urban Atlas Street Tree Layer 2012](https://land.copernicus.eu/en/products/urban-atlas/street-tree-layer-stl-2012)
  - [Urban Atlas Building Height 2012](https://land.copernicus.eu/en/products/urban-atlas/building-height-2012)
  - [Urban Atlas Product User Manual](https://library.land.copernicus.eu/products/products_Urban_Atlas_Mapping_Guide_V6.3.html)

## 这个源是什么

`Urban Atlas` 是欧洲城市地区高分辨率土地利用/土地覆盖数据库。

官方手册说明：

- 以 `Functional Urban Area (FUA)` 为基本空间单元
- 最初覆盖 `300+` 个人口超过 `100,000` 的欧洲城市，`2006` 年参考期
- `2012` 和 `2018` 扩展到 `800` 左右、人口超过 `50,000` 的城市
- 覆盖欧盟、EFTA、西巴尔干、英国和土耳其

## 为什么对城市研究重要

这是欧洲城市土地利用研究的核心源之一，因为它同时具备：

1. 城市尺度
2. 高分辨率
3. 统一分类体系
4. 多期可比性
5. 变化层和附加层

它非常适合：

- 城市扩张
- 土地利用结构
- 城市蔓延
- 紧凑度与混合度
- 城市绿地
- 建成区变化
- 与 FUA 边界联动的都市圈土地利用比较

## 产品谱系

### 主状态层

- `Urban Atlas 2006`
- `Urban Atlas 2012`
- `Urban Atlas 2018`

### 变化层

- `Urban Atlas Change 2006-2012`
- `Urban Atlas Change 2012-2018`

### 附加层

- `Street Tree Layer 2012`
- `Street Tree Layer 2018`
- `Building Height 2012`
- `Digital Height Model`，在 PUM 中作为附加层说明

## 空间与时间特征

### 主状态层

- 覆盖：Europe
- 基本空间对象：各 FUA 的矢量图斑
- 投影：`EPSG:3035`, ETRS89 Lambert Azimuthal Equal Area
- 空间表示：`Vector`

### 时间节点

- `Urban Atlas 2006`
  - temporal extent: `2005-2007`
  - update frequency: `6-yearly`

- `Urban Atlas 2012`
  - temporal extent: `2011-2013`
  - update frequency: `6-yearly`

- `Urban Atlas 2018`
  - temporal extent: `2017-2019`
  - 官方当前页面写明 `AsNeeded`
  - 但从产品逻辑上仍承接 6 年序列

### 最小制图单元

官方 PUM 写明：

- urban areas：`0.25 ha`
- rural areas：`1 ha`
- minimum mapping width：`10 m`

## 变量级拆解

`Urban Atlas` 的变量级，核心是：

1. 图斑属性字段
2. `27` 类土地利用/覆盖分类码
3. 变化层的前后时相编码
4. 附加层自己的分类或数值字段

## 一、主状态层变量

根据 PUM Annex，`UA` 主状态层有一套标准属性字段描述。虽然不同年份格式略有差异，核心字段可理解为：

- polygon geometry
- `class code`
- `class name`
- feature id / object id
- area related fields
- source / metadata related fields

对研究最重要的仍然是 `class code`

## 二、27 类 LU/LC 分类体系

官方 PUM 明确：

- `Urban Atlas` 分类共有 `27 classes`
- 分为 `5 thematic groups`
  1. Artificial surfaces
  2. Agricultural areas
  3. Natural and semi-natural areas
  4. Wetlands
  5. Water

### A. Artificial surfaces

这是城市研究最核心的一组，也是层级最多的一组。

#### Urban fabric

- `11100`
  - Continuous urban fabric

- `11210`
  - Discontinuous dense urban fabric

- `11220`
  - Discontinuous medium density urban fabric

- `11230`
  - Discontinuous low density urban fabric

- `11240`
  - Discontinuous very low density urban fabric

#### Other artificial classes

- `11300`
  - Isolated structures

- `12100`
  - Industrial, commercial, public, military and private units

- `12210`
  - Fast transit roads and associated land

- `12220`
  - Other roads and associated land

- `12230`
  - Railways and associated land

- `12300`
  - Port areas

- `12400`
  - Airports

- `13100`
  - Mineral extraction and dump sites

- `13300`
  - Construction sites

- `13400`
  - Land without current use

- `14100`
  - Green urban areas

- `14200`
  - Sports and leisure facilities

### B. Agricultural areas

- `21000`
  - Arable land

- `22000`
  - Permanent crops

- `23000`
  - Pastures

- `24000`
  - Complex and mixed cultivation patterns

### C. Natural and semi-natural areas

- `31000`
  - Forests

- `32000`
  - Herbaceous vegetation associations

- `33000`
  - Open spaces with little or no vegetation

### D. Wetlands

- `40000`
  - Wetlands

### E. Water

- `50000`
  - Water

## 三、分类码背后的关键解释

### 对城市研究特别有价值的类

- `11100` 到 `11240`
  - 城市居住密度梯度

- `12100`
  - 工业、商业和公共设施用地

- `12210-12230`
  - 交通基础设施

- `14100`
  - 城市绿地

- `14200`
  - 体育与休闲设施

### 研究意义

- 城市核心区与低密扩展
- 城市空间分异
- 工业/商业/交通用地占比
- 城市绿地与开放空间

## 四、变化层变量

### `Urban Atlas Change 2006-2012`

- 空间表示：`Vector`
- temporal extent：`2005-2013`
- validation：Validated

### `Urban Atlas Change 2012-2018`

- 空间表示：`Vector`
- temporal extent：`2010-2019`
- validation：Not yet validated

### 变化层的核心变量逻辑

虽然不同格式字段名可能不同，但研究上最重要的是：

- 前时相类别
- 后时相类别
- 变化类型
- 变化面积

这些变量让我们可以直接识别：

- 农地 -> 建成区
- 低密居住 -> 高密居住
- 绿地 -> 建设施工

## 五、Street Tree Layer, `STL`

官方 PUM 说明：

- 从 `2012` 年起提供附加层
- 2012 为部分覆盖
- 2018 继续提供
- 只在 nomenclature level 1 urban mask 内生成

### 变量级定义

- `STL = 1`
  - Tree

- `99`
  - Nodata

### 技术特征

- minimum mapping unit：`500 m²`
- minimum mapping width：`10 m`
- 2012 产品格式：Shapefile
- 2018 产品格式：GeoPackage

### 用途

- 街道树研究
- 城市树冠与热环境
- 绿色基础设施

## 六、Building Height 2012

官方产品页给出的关键信息：

- 2012 年产品
- `10 m` raster
- Europe
- EPSG:3035
- 水平精度 `5 m`
- 垂直精度 `3 m`

### 变量级理解

- 每像元记录 building block height
- 单位：米

### 用途

- 城市三维形态
- 高度梯度
- 建成环境强度

## 获取方式

### 官方方式

- CLMS 产品页直接下载
- 按 area of interest 下载
- 全量打包下载
- CLMS download API
- 2018 年起大体量下载官方更推荐：
  - `Copernicus Data Space Ecosystem (CDSE)`
  - `Copernicus Browser`
  - `S3 / OData / STAC API`

### 文件格式

官方 PUM 与产品页显示的主要格式：

- `Shapefile`：2006、部分 2012 附加层
- `Esri FileGDB`：2012
- `GeoPackage`：2018
- 栅格附加层：10m raster

## 优势

1. 城市土地利用分类细
2. 对欧洲城市覆盖标准化程度高
3. 与 FUA 空间框架一致
4. 有状态层也有变化层
5. 有街道树和建筑高度等高价值附加层

## 局限与注意事项

1. 地理范围主要是欧洲相关国家
2. 2018 当前官方页面仍标注 `Not validated yet`
3. 变化层不等于年度变化，而是阶段变化
4. 如果研究需要真正地块级土地利用，仍需本地 cadastral 或 planning data 补充
5. 需要注意不同年份文件格式和下载方式差异

## 对城市研究最有价值的变量组合

### 做城市扩张

- `11100-11240`
- `12100`
- change layer

### 做城市蔓延和紧凑度

- 各级 urban fabric
- `12210-12230`

### 做绿地与宜居

- `14100`
- `14200`
- `STL`

### 做三维城市形态

- `Building Height`
- urban fabric classes

## 我们后续值得补的点

1. 把 `27` 类进一步按研究含义做成“城市研究解释表”
2. 单独做 `Street Tree Layer` 子卡
3. 单独做 `Building Height` 子卡
4. 补每个年份主图层的标准字段名

## 参考来源

- [Urban Atlas 2006](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2006)
- [Urban Atlas 2012](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2012)
- [Urban Atlas 2018](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-2018)
- [Urban Atlas Change 2006-2012](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-change-2006-2012)
- [Urban Atlas Change 2012-2018](https://land.copernicus.eu/en/products/urban-atlas/urban-atlas-change-2012-2018)
- [Street Tree Layer 2012](https://land.copernicus.eu/en/products/urban-atlas/street-tree-layer-stl-2012)
- [Building Height 2012](https://land.copernicus.eu/en/products/urban-atlas/building-height-2012)
- [Urban Atlas Product User Manual](https://library.land.copernicus.eu/products/products_Urban_Atlas_Mapping_Guide_V6.3.html)
