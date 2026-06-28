# GitHub 具体记录种子：world-cities

## 基本信息

- 平台：GitHub
- 仓库：datasets/world-cities
- 链接：[GitHub repo](https://github.com/datasets/world-cities)
- 数据文件：[world-cities.csv](https://raw.githubusercontent.com/datasets/world-cities/main/data/world-cities.csv)
- 主线标签：`城市研究`、`人文地理`

## 这条记录为什么重要

这是一个非常直接的全球城市点位数据种子，适合做：

- 城市名标准化
- 城市点位主索引
- 城市样本匹配
- 与其他城市级数据库做第一步 join

## 仓库级字段

当前可直接识别：

- repository name：`world-cities`
- owner：`datasets`
- type：dataset repository

## 文件级变量

我已经核到其主 CSV 文件的表头，字段包括：

- `name`
- `country`
- `subcountry`
- `geonameid`

## 变量解释

- `name`
  - 城市名

- `country`
  - 国家名

- `subcountry`
  - 次国家级行政区，通常相当于州、省、地区等

- `geonameid`
  - GeoNames id

## 研究用途

- 全球城市名标准化
- 城市主键构建
- 跨数据库匹配
- 地理实体清洗

## 局限

1. 这是基础点位索引，不是高维城市指标库
2. 字段很少，更适合当“连接键”而不是主分析表

## 参考来源

- [GitHub repo](https://github.com/datasets/world-cities)
- [CSV file](https://raw.githubusercontent.com/datasets/world-cities/main/data/world-cities.csv)
