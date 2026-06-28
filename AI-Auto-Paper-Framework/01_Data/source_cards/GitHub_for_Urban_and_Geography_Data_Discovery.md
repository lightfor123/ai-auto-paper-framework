# GitHub 数据发现与复现卡

## 基本信息

- 平台名称：GitHub
- 官方主页：[GitHub](https://github.com)
- 官方探索说明：[Finding inspiration on GitHub](https://docs.github.com/get-started/start-your-journey/finding-inspiration-on-github)
- 官方 topics 说明：[Classifying your repository with topics](https://docs.github.com/articles/classifying-your-repository-with-topics)
- 主题页示例：
  - [geospatial](https://github.com/topics/geospatial)
  - [remote-sensing](https://github.com/topics/remote-sensing)
  - [gis](https://github.com/topics/gis)

## 这是什么

`GitHub` 对我们来说不是“现成数据表仓库”，而是一个：

1. 代码发现平台
2. 复现材料发现平台
3. 地理数据衍生产品发现平台
4. 研究工具链发现平台

它在城市研究、自然地理和人文地理中的价值，主要来自：

- 研究代码
- 数据处理脚本
- 作者公开的附带数据
- 衍生数据目录
- awesome lists / curated lists

## 为什么对当前项目重要

很多真正能帮我们把论文流程自动化的东西，其实不在正式数据库里，而在 GitHub：

- 抓取脚本
- 数据清洗代码
- 地理处理 pipeline
- Earth Engine 脚本
- 城市研究工具包
- 自建索引库

所以在我们的体系里，`GitHub` 的价值更偏：

- `可复现`
- `可自动化`
- `可接工作流`

## 平台级字段

对 `GitHub` 来说，稳定的第一层“变量级”是仓库元数据，而不是研究数据本身。

### 常见 repository 层字段

- repository name
- owner
- description
- topics
- language
- stars
- forks
- last updated
- license
- releases
- tags
- README

### 对我们有用的字段

- `topics`
  - GitHub 官方说明，topic 可帮助发现同主题项目

- `license`
  - 判断能否复用代码或数据

- `last updated`
  - 判断是否还在维护

- `releases`
  - 判断是否有稳定版本

- `README`
  - 判断是否有数据说明、文件结构、使用方式

## 变量级理解

`GitHub` 的变量级也应拆成两层：

### 第一层：仓库元数据

- 仓库名
- owner
- topics
- stars
- license
- 更新日期

### 第二层：仓库内部内容

只有进入具体仓库后，才有机会抽到真正的数据变量，例如：

- CSV 列名
- GeoJSON 字段
- Shapefile 属性
- notebook 中的数据字典

所以 `GitHub` 同样应被标记为：

- `数据发现型`
- `代码与复现型`
- `变量需进入具体 repo 后再抽`

## 如何只服务我们的三条主线

### 城市研究

优先 topics / 搜索词：

- urban
- urban-planning
- transport
- mobility
- openstreetmap
- street-networks
- accessibility
- housing
- urban-heat-island

### 自然地理

优先 topics / 搜索词：

- remote-sensing
- earth-observation
- hydrology
- geomorphology
- climate
- raster
- dem
- landsat
- sentinel

### 人文地理

优先 topics / 搜索词：

- migration
- spatial-analysis
- regional-development
- inequality
- human-mobility
- policy-analysis
- economic-geography

## 官方可确认的发现路径

GitHub 官方文档明确建议：

- 使用 `Explore`
- 使用 `Search`
- 使用 `Topics`

这对我们很有用，因为可以把检索流程标准化。

### 路径 1：按 topic 找

例如：

- `geospatial`
- `remote-sensing`
- `gis`

### 路径 2：按关键词找仓库

例如：

- `urban heat island`
- `city accessibility`
- `landsat urban`
- `human mobility geography`

### 路径 3：按工具链找

例如：

- `osmnx`
- `geemap`
- `whitebox-tools`
- `gdal`

## 已核到的相关方向示例

这次检索里，我已经核到 GitHub topics 和典型地理方向入口，例如：

- [geospatial topic](https://github.com/topics/geospatial)
- [remote-sensing topic](https://github.com/topics/remote-sensing)
- [gis topic](https://github.com/topics/gis)

这些主题页下能稳定发现和我们三条主线高度相关的：

- 数据处理工具
- 地理分析库
- 遥感处理框架
- 城市路网与 OSM 工具

## 对论文流程自动化的价值

`GitHub` 对 AI 自动论文流程尤其重要，因为它经常直接提供：

1. 可运行代码
2. 数据预处理流程
3. reproducible notebooks
4. 与数据库、API、遥感平台对接的脚本

这比单纯“知道有数据集”更进一步。

## 获取方式

- GitHub Search
- Topics 页面
- Explore 页面
- repository README / releases / tags

## 优势

1. 很适合发现复现材料
2. 很适合发现地理研究工具链
3. 很适合把数据获取和处理接进自动化流程

## 局限与注意事项

1. 不是正式数据发布平台
2. 数据质量和维护状态差异很大
3. 很多仓库只给代码，不给数据
4. 真正变量级信息常需要读 README、schema 或数据文件

## 我们后续值得补的点

1. 建一个“GitHub 城市研究工具与数据仓列表”
2. 建一个“GitHub 自然地理工具链观察清单”
3. 建一个“GitHub 人文地理与空间分析观察清单”
4. 选若干高价值 repo 做示范拆解

## 参考来源

- [GitHub](https://github.com)
- [Finding inspiration on GitHub](https://docs.github.com/get-started/start-your-journey/finding-inspiration-on-github)
- [Classifying your repository with topics](https://docs.github.com/articles/classifying-your-repository-with-topics)
- [geospatial topic](https://github.com/topics/geospatial)
- [remote-sensing topic](https://github.com/topics/remote-sensing)
- [gis topic](https://github.com/topics/gis)
