# OpenStreetMap 数据卡

## 基本信息

- 数据名称：OpenStreetMap，简称 `OSM`
- 项目主页：[OpenStreetMap](https://www.openstreetmap.org)
- 官方 Wiki：
  - [Map features](https://wiki.openstreetmap.org/wiki/Map_features)
  - [Download](https://wiki.openstreetmap.org/wiki/Download)
  - [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
  - [Key](https://wiki.openstreetmap.org/wiki/Key)
  - [Top-level tag](https://wiki.openstreetmap.org/wiki/Top-level_tag)

## 这个源是什么

`OSM` 是一个全球协作式空间要素数据库。它的“变量级”不等于传统表字段，而更接近：

1. 几何对象类型：`node` / `way` / `relation`
2. 主标签系统：`key=value`
3. 附加属性标签：名称、层数、容量、运营信息等

## 为什么对城市研究重要

`OSM` 几乎覆盖了城市研究最常见的空间对象：

- 路网
- 建筑
- POI
- 公共服务设施
- 绿地
- 水体
- 公交与轨道
- 行政边界

它特别适合：

- 可达性分析
- 路网分析
- 建成环境测度
- POI 密度与多样性
- 公共服务公平性
- 土地利用混合度

## 数据模型

### 基础对象

- `node`
- `way`
- `relation`

### 属性机制

- `tag`
  - 格式：`key=value`
  - 示例：`amenity=school`

### 城市研究最重要的顶层 key

- `highway`
- `building`
- `amenity`
- `landuse`
- `leisure`
- `natural`
- `waterway`
- `railway`
- `public_transport`
- `shop`
- `office`
- `tourism`
- `boundary`
- `place`

## 变量级拆解

### A. 道路网络 `highway=*`

#### 主变量

- `highway=motorway`
- `highway=trunk`
- `highway=primary`
- `highway=secondary`
- `highway=tertiary`
- `highway=residential`
- `highway=service`
- `highway=footway`
- `highway=cycleway`
- `highway=pedestrian`
- `highway=path`

#### 常见附加变量

- `name=*`
- `oneway=*`
- `maxspeed=*`
- `lanes=*`
- `surface=*`
- `bridge=*`
- `tunnel=*`
- `sidewalk=*`

### B. 建筑 `building=*`

#### 主变量

- `building=yes`
- `building=residential`
- `building=apartments`
- `building=house`
- `building=commercial`
- `building=retail`
- `building=industrial`
- `building=warehouse`
- `building=school`
- `building=hospital`
- `building=office`

#### 常见附加变量

- `building:levels=*`
- `height=*`
- `roof:shape=*`
- `addr:*`
- `start_date=*`

### C. 公共服务设施 `amenity=*`

#### 代表性变量

- `amenity=school`
- `amenity=university`
- `amenity=hospital`
- `amenity=clinic`
- `amenity=pharmacy`
- `amenity=bank`
- `amenity=post_office`
- `amenity=police`
- `amenity=fire_station`
- `amenity=library`
- `amenity=community_centre`
- `amenity=townhall`
- `amenity=parking`
- `amenity=bus_station`
- `amenity=place_of_worship`

#### 常见附加变量

- `operator=*`
- `opening_hours=*`
- `capacity=*`
- `wheelchair=*`

### D. 商业设施 `shop=*`

#### 代表性变量

- `shop=supermarket`
- `shop=convenience`
- `shop=mall`
- `shop=clothes`
- `shop=bakery`
- `shop=chemist`
- `shop=department_store`

### E. 休闲绿地与土地利用

#### `leisure=*`

- `leisure=park`
- `leisure=pitch`
- `leisure=playground`
- `leisure=sports_centre`
- `leisure=garden`

#### `natural=*`

- `natural=water`
- `natural=wood`
- `natural=tree`
- `natural=grassland`

#### `landuse=*`

- `landuse=residential`
- `landuse=commercial`
- `landuse=industrial`
- `landuse=retail`
- `landuse=forest`
- `landuse=grass`

### F. 公共交通与轨道

#### `railway=*`

- `railway=rail`
- `railway=tram`
- `railway=subway`
- `railway=station`
- `railway=halt`

#### `public_transport=*`

- `public_transport=platform`
- `public_transport=station`
- `public_transport=stop_position`

#### `route=*`

- `route=bus`
- `route=tram`
- `route=subway`
- `route=train`

### G. 行政与地点

#### 代表性变量

- `boundary=administrative`
- `admin_level=*`
- `place=city`
- `place=town`
- `place=suburb`
- `place=neighbourhood`

### H. 水体环境

#### 代表性变量

- `waterway=river`
- `waterway=canal`
- `waterway=stream`
- `natural=water`

## 典型城市研究用途

### 做可达性与公平性

- `highway=*`
- `amenity=hospital/clinic/pharmacy/school`
- `public_transport=*`

### 做城市形态

- `building=*`
- `building:levels=*`
- `landuse=*`
- `highway=*`

### 做商业活力

- `shop=*`
- `amenity=restaurant/cafe/bank`

### 做绿地与环境

- `leisure=park`
- `natural=*`
- `landuse=grass/forest`
- `waterway=*`

## 获取方式

- 官网导出
- Planet 全量
- OSM API
- Overpass API

官方参考：

- [Download](https://wiki.openstreetmap.org/wiki/Download)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)

## 优势

1. 全球覆盖
2. 空间细节强
3. 路网、建筑、POI、绿地都能拿到
4. 很适合城市空间分析

## 局限与注意事项

1. 地区完整度不一致
2. 标签使用有社区差异
3. 清洗成本高
4. 时间一致性不如传统统计库

## 参考来源

- [OpenStreetMap](https://www.openstreetmap.org)
- [Map features](https://wiki.openstreetmap.org/wiki/Map_features)
- [Key](https://wiki.openstreetmap.org/wiki/Key)
- [Top-level tag](https://wiki.openstreetmap.org/wiki/Top-level_tag)
- [Key:amenity](https://wiki.openstreetmap.org/wiki/Key:amenity)
- [Download](https://wiki.openstreetmap.org/wiki/Download)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
