# 科学绘图代码来源总表

这个文件用于汇总可持续使用的科学绘图代码来源，不只服务城市研究，也服务自然地理、人文地理的科研绘图。

目标不是简单收藏网站，而是建立一个“以后需要某类图时，知道去哪里找可靠代码”的索引层。

## A. 通用统计绘图主力来源

| 来源 | 语言/生态 | 主要价值 | 适合图类 | 备注 |
| --- | --- | --- | --- | --- |
| [R Graph Gallery](https://r-graph-gallery.com/) | R | 常见科研图例丰富，适合快速上手 | 折线、柱状、散点、箱线、网络、地图 | 你已指定，保留为核心源 |
| [Python Graph Gallery](https://python-graph-gallery.com/) | Python | Python 版科研图示例入口 | 常见统计图、地图、网络图 | 与 R Graph Gallery 配套 |
| [From Data to Viz](https://www.data-to-viz.com/) | 通用 | 从数据结构出发选图 | 图表选择 | 非代码库，但极适合选图 |
| [Matplotlib Gallery](https://matplotlib.org/stable/gallery/index.html) | Python | 最基础、最全面的官方示例库 | 几乎全部基础图 | 官方主源 |
| [Seaborn Examples](https://seaborn.pydata.org/examples/index.html) | Python | 统计图和分布图表达强 | 分布、回归、分类比较 | 官方主源 |
| [Plotly Python Examples](https://plotly.com/python/) | Python | 交互图、可视化仪表板 | 交互散点、地图、时间序列 | 官方主源 |
| [Altair Gallery](https://altair-viz.github.io/gallery/index.html) | Python | 声明式绘图，适合整洁数据 | 统计图、交互过滤 | 官方主源 |
| [Bokeh Gallery](https://docs.bokeh.org/en/latest/docs/gallery.html) | Python | 交互与网页嵌入 | 交互图表 | 官方主源 |
| [Lets-Plot Examples](https://lets-plot.org/python/pages/examples.html) | Python | 语法接近 ggplot，表达清晰 | 统计图、分面图 | 官方主源 |
| [HoloViews Gallery](https://holoviews.org/gallery/index.html) | Python | 复杂交互与多维数据表现 | 时空、交互、网格 | 官方主源 |

## B. R 生态核心来源

| 来源 | 语言/生态 | 主要价值 | 适合图类 | 备注 |
| --- | --- | --- | --- | --- |
| [ggplot2 reference](https://ggplot2.tidyverse.org/reference/) | R | ggplot2 官方语法与图层主源 | 所有基础统计图 | 官方 |
| [ggplot2 book](https://ggplot2-book.org/) | R | 从语法到图层逻辑最系统 | 统计图、分面、标注 | 官方/权威 |
| [tmap book](https://r-tmap.github.io/tmap-book/) | R | 地图绘图系统化教程 | 分级设色图、专题地图 | 地理研究强相关 |
| [leaflet for R articles](https://rstudio.github.io/leaflet/) | R | 交互地图 | 点图、底图叠加、热力图 | 地图交互 |
| [ggraph](https://ggraph.data-imaginist.com/) | R | 网络图主力 | 网络结构图 | 人文地理与关系网络适用 |
| [patchwork](https://patchwork.data-imaginist.com/) | R | 多图拼接 | 组图、论文图版 | 论文排版高频 |
| [cowplot](https://wilkelab.org/cowplot/) | R | 出版级图版整理 | 组合图 | 高频辅助 |
| [geocomputation with R](https://r.geocompx.org/) | R | 地理可视化与制图流程 | 地图、空间分析可视化 | 自然地理/城市研究强相关 |

## C. Python 生态核心来源

| 来源 | 语言/生态 | 主要价值 | 适合图类 | 备注 |
| --- | --- | --- | --- | --- |
| [GeoPandas mapping docs](https://geopandas.org/en/stable/docs/user_guide/mapping.html) | Python | 空间矢量绘图基础 | 分级设色图、点线面地图 | 城市/自然地理高频 |
| [Cartopy Gallery](https://scitools.org.uk/cartopy/docs/latest/gallery/index.html) | Python | 地图投影与科学制图 | 区域图、全球图、气候图 | 自然地理强相关 |
| [geocomputation with Python](https://py.geocompx.org/) | Python | 地理分析与制图综合 | 地图、空间分析图 | 地理研究强相关 |
| [NetworkX drawing examples](https://networkx.org/documentation/stable/auto_examples/index.html) | Python | 网络图与关系结构 | 网络图 | 人文地理、交通、迁移 |
| [plotnine](https://plotnine.org/) | Python | ggplot 风格语法 | 统计图 | 适合 R/Python 迁移 |
| [geemap examples](https://geemap.org/notebooks/) | Python | Earth Engine 地图与遥感可视化 | 遥感地图、时序图 | 自然地理与城市遥感 |
| [pydeck gallery](https://deckgl.readthedocs.io/en/latest/gallery/index.html) | Python | 三维地图和流动图 | 3D 地图、OD 流向图 | 城市流动研究有用 |

## D. 地图与地理可视化来源

| 来源 | 语言/生态 | 主要价值 | 适合图类 | 备注 |
| --- | --- | --- | --- | --- |
| [Copernicus Land Monitoring visual examples](https://land.copernicus.eu/) | 多源 | 参考专题地图风格 | 土地覆盖、变化图 | 风格参考 |
| [QGIS Documentation](https://docs.qgis.org/) | GIS | 桌面 GIS 出图思路 | 分析地图、布局图 | 非代码主源，但科研常用 |
| [ArcGIS Pro help](https://pro.arcgis.com/) | GIS | 专题图表达与布局参考 | 地图排版、符号化 | 非代码主源 |
| [Observable Plot](https://observablehq.com/plot/) | JS | 简洁交互统计图 | 交互统计图 | 可迁移思路强 |
| [D3 Gallery](https://d3-graph-gallery.com/) | JS | 非常丰富的定制图形思路 | 流图、网络图、交互图 | 更适合高级灵感 |
| [Apache ECharts examples](https://echarts.apache.org/examples/en/index.html) | JS | 信息图、交互图、地图 | 时间轴、流向、地图 | 可视化灵感强 |

## E. 数据可视化选图与方法来源

| 来源 | 语言/生态 | 主要价值 | 适合用途 | 备注 |
| --- | --- | --- | --- | --- |
| [From Data to Viz](https://www.data-to-viz.com/) | 通用 | 从数据结构选图 | 选图决策 | 很适合做种子轮 |
| [Datawrapper Academy Chart Types](https://academy.datawrapper.de/) | 通用 | 图表表达与误区 | 选图与解释 | 偏新闻，但很实用 |
| [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) | 通用 | 视觉表达原则 | 配色、标注、版式 | 权威方法源 |
| [The Visual Display of Quantitative Information](https://www.edwardtufte.com/tufte/books_vdqi) | 通用 | 经典图表原则 | 论文图表达理念 | 原则性来源 |

## F. 对我们最重要的来源优先级

### 第一层：高频直接可用

1. R Graph Gallery
2. Python Graph Gallery
3. Matplotlib Gallery
4. Seaborn Examples
5. ggplot2 reference
6. GeoPandas mapping docs
7. tmap book
8. Plotly examples

### 第二层：地理研究强相关

1. geocomputation with R
2. geocomputation with Python
3. Cartopy Gallery
4. geemap notebooks
5. leaflet for R
6. pydeck gallery

### 第三层：选图和版式方法

1. From Data to Viz
2. Fundamentals of Data Visualization
3. Datawrapper Academy

## G. 后续扩容原则

以后每发现一个绘图来源，优先回答：

1. 它适合什么语言
2. 它适合什么图表
3. 它适合哪个学科问题
4. 它更适合灵感、代码还是排版
