# R Graph Gallery 分类目录

这个文件记录 `R Graph Gallery` 的图类入口，作用是：

1. 后续快速定位某类图的原始来源
2. 决定哪些图需要沉淀成本地模板
3. 逐步建立“已掌握 / 已模板化 / 待补”的状态表

说明：

- `R Graph Gallery` 官方说明当前大约有 `400+` 示例、接近 `50` 类图
- 我们当前不整站镜像代码
- 我们先保存“分类入口 + 本地模板状态”，再把高频图做成自己的模板

官方来源：

- [R Graph Gallery 首页](https://r-graph-gallery.com/)
- [All graphs](https://r-graph-gallery.com/all-graphs.html)
- [About](https://r-graph-gallery.com/about)

## A. 高频基础图

| 图类 | 入口 | 本地状态 | 优先级 |
| --- | --- | --- | --- |
| Scatterplot | [scatterplot](https://r-graph-gallery.com/scatterplot) | 已有模板 | P1 |
| Histogram | [histogram](https://r-graph-gallery.com/histogram) | 已有模板 | P1 |
| Boxplot | [basic boxplot](https://r-graph-gallery.com/262-basic-boxplot-with-ggplot2.html) | 已有模板 | P1 |
| Line chart / time series | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 已有模板 | P1 |
| Barplot | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P1 |
| Lollipop | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P1 |
| Density | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Violin | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Ridgeline | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Heatmap | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P1 |

## B. 地图与空间图

| 图类 | 入口 | 本地状态 | 优先级 |
| --- | --- | --- | --- |
| Background map | [map](https://r-graph-gallery.com/map) | 待补 | P1 |
| Choropleth / thematic map | [map section](https://r-graph-gallery.com/map.html) | 已有模板 | P1 |
| Bubble map | [map section](https://r-graph-gallery.com/map.html) | 待补 | P2 |
| Connection map | [map section](https://r-graph-gallery.com/map.html) | 待补 | P1 |
| Cartogram | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Hexbin map | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |

## C. 结构与关系图

| 图类 | 入口 | 本地状态 | 优先级 |
| --- | --- | --- | --- |
| Network | [network](https://r-graph-gallery.com/network) | 待补 | P1 |
| Sankey / alluvial | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P1 |
| Treemap | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Circular packing | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P3 |
| Hierarchical edge bundling | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P3 |
| Parallel coordinates | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |

## D. 组成与分布扩展图

| 图类 | 入口 | 本地状态 | 优先级 |
| --- | --- | --- | --- |
| Area / stacked area | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Streamchart | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P2 |
| Pie / donut | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P3 |
| Venn diagram | [all graphs](https://r-graph-gallery.com/all-graphs.html) | 待补 | P3 |

## E. 科研高频派生图

这些图不一定是 `R Graph Gallery` 的独立大类，但非常值得我们优先模板化：

| 图类 | 对应来源 | 本地状态 | 优先级 |
| --- | --- | --- | --- |
| Coefficient plot | ggplot2 生态 | 已有模板 | P1 |
| Event study plot | ggplot2 生态 | 已有模板 | P1 |
| Regression fit scatter | scatterplot section | 待补 | P1 |
| Small multiples | 多个 section | 待补 | P1 |
| Marginal scatter | [marginal example](https://r-graph-gallery.com/277-marginal-histogram-for-ggplot2.html) | 待补 | P2 |
| OD flow map | map + network 思路 | 已有模板 | P1 |

## F. 当前本地优先模板化清单

1. Scatterplot
2. Histogram
3. Boxplot
4. Time series line chart
5. Choropleth map
6. Coefficient plot
7. Event study plot
8. OD flow map
9. Heatmap
10. Network graph

## G. 后续维护规则

以后每新增一个本地模板，就在这里更新状态：

- `已索引`
- `已有模板`
- `已实战验证`

