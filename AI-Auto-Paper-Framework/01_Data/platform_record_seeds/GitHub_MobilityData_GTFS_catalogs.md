# GitHub 具体记录种子：MobilityData GTFS catalogs

## 基本信息

- 平台：GitHub
- 仓库：MobilityData/mobility-database-catalogs
- 链接：[GitHub repo](https://github.com/MobilityData/mobility-database-catalogs)
- 主线标签：`城市研究`、`人文地理`

## 这条记录为什么重要

这是一个与城市交通、公共交通和可达性研究高度相关的记录。

它本身不是单城数据，而是 GTFS 目录与抓取生态的一部分，非常适合做：

- 公交/轨道开放数据发现
- 城市公共交通 feed 收集
- 可达性研究的数据源入口

## 平台与数据层理解

当前可明确的是：

- 这是一个 catalog 类仓库
- 它指向的是 `GTFS` feed 生态

而 `GTFS` 本身有稳定 schema，这意味着后续变量级深挖可以非常明确。

## GTFS 变量级骨架

虽然这个仓库本身是 catalog，但它面向的数据标准 `GTFS Schedule` 具有稳定表结构。

最关键的表包括：

- `agency.txt`
- `stops.txt`
- `routes.txt`
- `trips.txt`
- `stop_times.txt`
- `calendar.txt`
- `calendar_dates.txt`
- `shapes.txt`

## 关键字段种子

### `stops.txt`

- `stop_id`
- `stop_name`
- `stop_lat`
- `stop_lon`

### `routes.txt`

- `route_id`
- `route_short_name`
- `route_long_name`
- `route_type`

### `trips.txt`

- `route_id`
- `service_id`
- `trip_id`
- `shape_id`

### `stop_times.txt`

- `trip_id`
- `arrival_time`
- `departure_time`
- `stop_id`
- `stop_sequence`

## 城市研究用途

- 公共交通可达性
- 通勤研究
- 城市出行网络
- 城市交通服务公平性

## 局限

1. 这是 feed catalog，不是统一全球面板
2. 真正变量和质量取决于具体城市 GTFS feed

## 参考来源

- [GitHub repo](https://github.com/MobilityData/mobility-database-catalogs)
