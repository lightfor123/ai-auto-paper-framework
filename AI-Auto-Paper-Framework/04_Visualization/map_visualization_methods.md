# 地图图法种子

这个文件用于沉淀地理研究最常用的地图图法。

## A. 分级设色图

### 适合表达

- 区域统计值
- 城市间比较
- 风险等级

### 高频工具

- GeoPandas
- tmap
- ggplot2 + sf
- QGIS
- ArcGIS

### 典型场景

- 城市收入差异
- 干旱风险等级
- PM2.5 平均水平

## B. 比例符号图

### 适合表达

- 城市规模
- 设施数量
- 事件频次

### 高频工具

- ggplot2 + sf
- GeoPandas
- Plotly maps

## C. 点密度图

### 适合表达

- 人口分布近似
- 事件分布
- POI 密度

### 高频工具

- GIS
- GeoPandas
- QGIS

## D. 栅格专题图

### 适合表达

- 温度
- 降水
- 风险表面
- NDVI
- 土地覆盖

### 高频工具

- terra
- raster / stars / sf
- Cartopy
- geemap

## E. 小 multiples 地图

### 适合表达

- 多时相比较
- 多变量对比
- 多区域平行比较

### 高频工具

- ggplot2 facet
- patchwork
- matplotlib subplots
- tmap facets

## F. 双变量地图

### 适合表达

- 人口与风险
- 收入与污染
- 温度与绿地

### 注意

- 图例设计难
- 不宜颜色过多

## G. 六边形聚合图

### 适合表达

- 大规模点事件
- 轨迹聚集
- 人口或订单热点

### 高频工具

- kepler.gl
- pydeck
- GeoPandas + hexbin workflow

## H. 流向地图

### 适合表达

- 通勤
- 迁移
- 货流
- 跨境流动

### 高频工具

- ggraph
- networkx
- pydeck
- ECharts
- kepler.gl

## I. 3D 地图

### 适合表达

- 建筑高度
- 人口密度
- 流动强度

### 高频工具

- kepler.gl
- pydeck
- mapbox / deck.gl 生态

## J. 论文地图最常见组合

1. 研究区位置图
2. 主结果分级设色图
3. 多时相对比图
4. 补充栅格或风险图
