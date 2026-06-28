# 研究任务到图表映射表

这个文件用于回答：`当前论文任务是什么，优先画什么图？`

## A. 城市扩张

- 主图优先：
  - 多期土地利用地图
  - 建成区变化图
  - 扩张强度时间折线图
  - Sankey 土地转移图

- 常用来源：
  - Urban Atlas
  - GHSL
  - Landsat
  - GeoPandas / tmap / ggplot2 / matplotlib

## B. 城市热岛

- 主图优先：
  - 地表温度栅格图
  - 热岛强度时序图
  - 温度与 NDVI / NDBI 散点图
  - 分组箱线图

- 常用来源：
  - MOD11A2
  - Landsat ST
  - cartopy / geemap / GeoPandas / ggplot2

## C. 人口暴露

- 主图优先：
  - 人口密度地图
  - 暴露分布图
  - 风险分层柱状图
  - 脆弱群体对比图

- 常用来源：
  - WorldPop
  - GPW
  - GHSL

## D. 公共服务可达性

- 主图优先：
  - 可达性地图
  - 服务覆盖率图
  - Lorenz / inequality 曲线
  - 多模态对比图

- 常用来源：
  - OSM
  - GTFS
  - 天地图
  - Python / R 网络与地图工具

## E. 迁移与流动

- 主图优先：
  - OD 流向图
  - Sankey / alluvial
  - 网络图
  - 时序变化图

- 常用来源：
  - migration datasets
  - GTFS / mobility
  - networkx / ggraph / pydeck / echarts

## F. 空间不平等

- 主图优先：
  - 分级设色图
  - 排序条形图
  - 散点拟合图
  - 分布比较图

- 常用来源：
  - 城市统计
  - WorldPop
  - 可达性数据

## G. 自然地理风险

- 主图优先：
  - 风险栅格图
  - 多时相地图
  - 区域对比图
  - 风险暴露叠置图

- 常用来源：
  - drought
  - flood
  - climate
  - cartopy / GeoPandas / tmap / geemap

## H. 回归与识别结果

- 主图优先：
  - 系数图
  - event study 图
  - 异质性分组图
  - 机制图

- 常用来源：
  - ggplot2
  - matplotlib
  - seaborn
  - plotly
