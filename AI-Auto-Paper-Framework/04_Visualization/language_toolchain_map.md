# 绘图语言与工具链地图

这个文件用于回答：`我现在手头的数据和任务，优先用哪条工具链画？`

## A. R 工具链

### 最适合的任务

- 论文投稿图
- 统计图
- 组图排版
- 回归结果图
- 分面图
- 专题地图

### 主力工具

- [ggplot2 reference](https://ggplot2.tidyverse.org/reference/)
- [ggplot2 book](https://ggplot2-book.org/)
- [R Graph Gallery](https://r-graph-gallery.com/)
- [tmap book](https://r-tmap.github.io/tmap-book/)
- [leaflet for R](https://rstudio.github.io/leaflet/)
- [ggraph](https://ggraph.data-imaginist.com/)
- [patchwork](https://patchwork.data-imaginist.com/)
- [cowplot](https://wilkelab.org/cowplot/)
- [gganimate](https://gganimate.com/)

### 优势

- 学术图成熟
- 出版风格控制强
- 拼图、主题、图层语法清晰

### 最适合沉淀的模板

- 系数图
- event study 图
- 箱线图 + 抖动点
- 分面时间趋势图
- 分级设色图
- 多图拼版

## B. Python 工具链

### 最适合的任务

- 数据分析一体化
- 快速科研出图
- 与模型训练、空间分析联动
- 遥感与 geospatial notebook 工作流

### 主力工具

- [Matplotlib Gallery](https://matplotlib.org/stable/gallery/index.html)
- [Seaborn Examples](https://seaborn.pydata.org/examples/index.html)
- [Python Graph Gallery](https://python-graph-gallery.com/)
- [Plotly Python](https://plotly.com/python/)
- [Altair Gallery](https://altair-viz.github.io/gallery/index.html)
- [Bokeh Gallery](https://docs.bokeh.org/en/latest/docs/gallery.html)
- [GeoPandas mapping docs](https://geopandas.org/en/stable/docs/user_guide/mapping.html)
- [Cartopy Gallery](https://scitools.org.uk/cartopy/docs/latest/gallery/index.html)
- [geemap](https://geemap.org/)
- [NetworkX examples](https://networkx.org/documentation/stable/auto_examples/index.html)
- [Lets-Plot examples](https://lets-plot.org/python/pages/examples.html)

### 优势

- 分析与绘图一体化
- 适合遥感、机器学习和空间分析
- 交互图和 notebook 生态强

### 最适合沉淀的模板

- 栅格热图
- 地图 + 标注
- NDVI / LST 时序图
- 机器学习解释图
- 交互式散点与时间序列

## C. GIS 工具链

### 最适合的任务

- 正式专题地图排版
- 高精度地图符号化
- 地理图层叠加
- 布局出图

### 主力工具

- [QGIS Documentation](https://docs.qgis.org/)
- [ArcGIS Pro help](https://pro.arcgis.com/)

### 优势

- 地图符号化强
- 出版地图布局成熟
- 适合复杂矢量排版

### 最适合沉淀的模板

- 分级设色图
- 多图幅地图
- 图例、指北针、比例尺统一布局

## D. 交互与网页地图工具链

### 最适合的任务

- 探索式分析
- 展示型项目
- 流动、网络、轨迹
- 大规模点数据

### 主力工具

- [Plotly Maps](https://plotly.com/javascript/maps/)
- [kepler.gl](https://kepler.gl/)
- [Apache ECharts examples](https://echarts.apache.org/examples/en/index.html)
- [D3 Graph Gallery](https://d3-graph-gallery.com/)
- [Observable Plot](https://observablehq.com/plot/)
- [pydeck gallery](https://deckgl.readthedocs.io/en/latest/gallery/index.html)

### 优势

- 交互强
- 流向与大规模点图优势明显
- 很适合迁移、通勤、轨迹与时间播放

### 最适合沉淀的模板

- OD 流向图
- 时间滑块地图
- 六边形聚合图
- 3D 点密度图

## E. 动态图工具链

### 最适合的任务

- 时序演化
- 政策冲击前后变化
- 城市扩张动态
- 气候风险演化

### 主力工具

- [gganimate](https://gganimate.com/)
- [Plotly animation docs](https://plotly.com/python/animations/)
- [kepler.gl](https://kepler.gl/)
- [matplotlib animation examples](https://matplotlib.org/stable/gallery/animation/index.html)

### 优势

- 表达时间演化强
- 很适合展示复杂时空过程

## F. 如何选工具链

### 如果目标是论文静态图

- 优先：R `ggplot2` / `tmap` / Python `matplotlib`

### 如果目标是地图研究

- 优先：GeoPandas / Cartopy / tmap / QGIS

### 如果目标是交互演示

- 优先：Plotly / kepler.gl / ECharts

### 如果目标是时序动画

- 优先：gganimate / Plotly animation / kepler.gl
