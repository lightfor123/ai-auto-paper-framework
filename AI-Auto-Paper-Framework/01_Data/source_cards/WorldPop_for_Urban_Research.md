# WorldPop 城市研究数据卡

## 基本信息

- 数据名称：WorldPop
- 官方主页：[WorldPop Hub](https://hub.worldpop.org/)
- 官方数据目录：[WorldPop Data Catalog](https://www.worldpop.org/datacatalog/)
- 官方方法页：[WorldPop Methods](https://www.worldpop.org/methods/)

## 这个源是什么

`WorldPop` 是高分辨率空间人口与人口结构数据平台。

它不是只有“人口栅格”这么简单，而是围绕人口空间化构建了一整套数据体系，包括：

- population count
- population density
- age and sex structures
- births
- pregnancies
- dependency ratios
- degree of urbanisation
- urban change
- covariates

## 为什么对城市研究重要

`WorldPop` 对城市研究很关键，因为它解决了很多地方统计难以解决的问题：

1. 用统一网格表达人口分布
2. 能在 `100m` 左右分辨率上看城市内部人口空间差异
3. 能直接做人口暴露、公服公平、热风险、污染暴露、可达性分析
4. 不只总人口，还有年龄性别结构

## 官方目录当前可见的主要数据类别

根据 WorldPop 官方 hub 和 data catalog 页面，当前主要类别包括：

- Population Count
- Population Density
- Population Weighted Density
- Births
- Pregnancies
- Age and sex structures
- Development Indicators
- Dependency Ratios
- Internal Migration
- Degree of Urbanisation
- Dynamic Mapping
- Global Flight Data
- Global Holiday Data
- Covariates
- Grid-cell surface areas
- Administrative Areas
- Urban change
- Global Settlement Growth

## 变量级理解

对 `WorldPop` 来说，“变量级”主要体现在三层：

1. 数据产品类别
2. 文件命名和人口维度
3. 单像元所表示的人口数量或密度含义

## 一、Population Count

### 产品含义

- 每个网格单元中的人口总数

### 常见特征

- 高分辨率国家级产品通常约 `100m`
- 也有全球或区域拼接产品
- 通常采用 `GeoTIFF`
- 投影通常为 `WGS84`

### 变量含义

- 像元值：该像元估计人口数

### 常见细分

- unconstrained
- constrained

#### unconstrained

- 人口可分配到所有土地单元

#### constrained

- 人口被约束在已识别聚落/建筑区域内

### 城市研究用途

- 城市人口密度
- 城市人口暴露
- 都市圈内部人口重心
- 与热岛、污染、绿地、公服叠置

## 二、Population Density

### 产品含义

- 每个像元的人口密度

### 变量含义

- 单位通常为 `persons per grid cell area` 或折算后的人口密度表达

### 城市研究用途

- 人口集聚
- 低密蔓延 vs 高密紧凑
- 城市人口梯度

## 三、Age and Sex Structures

这是 WorldPop 对城市研究非常有价值的一层。

### 官方说明

官方页面明确说明，年龄性别结构数据：

- 以 `GeoTIFF` 提供
- 分辨率可到 `3 arc seconds`，约 `100m`
- 单位为每格中估计的对应性别与年龄组人数

### 文件命名规则

官方示例说明：

- `{iso}_{gender}_{age group}_{year}_{type}_{resolution}_{release}_{version}.tif`

其中：

- `iso`
  - 三字母国家代码

- `gender`
  - `m` = male
  - `f` = female
  - `t` = both genders

- `age group`
  - `00` = 0-12 months
  - `01` = 1-4 years
  - `05` = 5-9 years
  - ...
  - `90` = 90 years and over

- `year`
  - 数据对应年份

- `type`
  - `CN = constrained`

- `resolution`
  - 如 `100m`

### 变量级理解

每一个文件本身就是一个变量层，例如：

- 某国 `2022` 年 `female 65-69`
- 某国 `2022` 年 `male 0-1`
- 某国 `2022` 年 `total 15-19`

### 城市研究用途

- 老龄化空间分布
- 儿童人口服务设施匹配
- 性别结构空间差异
- 脆弱人群暴露

## 四、Births and Pregnancies

### 产品含义

- 每像元出生人数估计
- 每像元妊娠人数估计

### 城市研究用途

- 妇幼资源配置
- 城市卫生与健康研究
- 母婴服务公平性

## 五、Degree of Urbanisation

### 产品含义

- WorldPop 也提供 `Degree of Urbanisation` 相关数据类别

### 城市研究用途

- 城乡分级
- 样本筛选
- 与 GHSL / DEGURBA 做对照

## 六、Urban Change / Global Settlement Growth

### 产品含义

- 与聚落增长、城市扩张相关的栅格或衍生产品

### 城市研究用途

- 城市演变
- 聚落增长识别
- 城市化速度比较

## 七、Covariates

### 产品含义

- 用于人口建模的辅助变量

### 可能包含的内容方向

- 建筑/聚落相关
- 可达性相关
- 土地覆盖相关
- 夜间灯光相关

### 城市研究用途

- 理解人口空间化建模逻辑
- 选取辅助解释变量

## 常见方法学关键词

官方方法页指出，WorldPop 持续围绕以下方向发展：

- census database
- mapping settlements
- mapping populations
- mapping urban change
- mapping age structures

这意味着它不仅是结果库，也是方法库入口。

## 获取方式

### 官方入口

- [WorldPop Hub](https://hub.worldpop.org/)
- [Data Catalog](https://www.worldpop.org/datacatalog/)

### 开发友好入口

官方页面明确提供：

- API
- `WOPR REST API`

### 文件格式

- 以 `GeoTIFF` 为主

## 对城市研究最有价值的变量组合

### 做人口暴露

- population count
- age and sex structures

### 做城市密度梯度

- population count
- population density
- grid-cell surface areas

### 做脆弱群体公平性

- age/sex
- births
- pregnancies

### 做都市圈内部结构

- constrained population
- degree of urbanisation
- settlement growth

## 优势

1. 分辨率高
2. 人口结构层丰富
3. 很适合和 GHSL、Landsat、OSM、空气质量、热环境叠置
4. 开放获取

## 局限与注意事项

1. 这是模型化人口，不等于原始普查小区数据
2. constrained 和 unconstrained 结果不能混着用而不说明
3. 不同国家年份和类别的覆盖并不完全一致
4. 城市研究中最好记录所用 release、year、resolution 和 type

## 我们后续值得补的点

1. 单独做 `WorldPop constrained vs unconstrained` 说明卡
2. 单独做 `WorldPop age-sex` 变量字典卡
3. 补 `Degree of Urbanisation` 与 `Urban change` 子卡

## 参考来源

- [WorldPop Hub](https://hub.worldpop.org/)
- [WorldPop Data Catalog](https://www.worldpop.org/datacatalog/)
- [WorldPop Methods](https://www.worldpop.org/methods/)
- [WorldPop Age and Sex Structures example](https://hub.worldpop.org/geodata/summary?id=83740)
- [WorldPop Age and Sex Structures listing](https://hub.worldpop.org/geodata/listing?id=38)
