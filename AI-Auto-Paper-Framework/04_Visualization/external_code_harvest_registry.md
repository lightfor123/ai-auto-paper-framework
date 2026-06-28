# 外部代码收割注册表

这个文件记录：我们已经从哪些网站系统吸收了哪些图类，并转成了哪些本地模板。

## A. R Graph Gallery

来源：

- [首页](https://r-graph-gallery.com/)
- [All graphs](https://r-graph-gallery.com/all-graphs.html)
- [Scatterplot section](https://r-graph-gallery.com/scatterplot)
- [Heatmap section](https://r-graph-gallery.com/heatmap.html)
- [Map section](https://r-graph-gallery.com/map)
- [Network section](https://r-graph-gallery.com/network)
- [Ridgeline section](https://r-graph-gallery.com/ridgeline-plot)

已转成本地模板：

- `R/scatter_basic.R`
- `R/histogram_grouped.R`
- `R/boxplot_grouped.R`
- `R/line_timeseries.R`
- `R/barplot_grouped.R`
- `R/lollipop_basic.R`
- `R/density_grouped.R`
- `R/violin_grouped.R`
- `R/choropleth_sf.R`
- `R/od_flow_simple.R`
- `R/heatmap_tile.R`
- `R/correlation_heatmap.R`
- `R/ridgeline_basic.R`
- `R/network_ggraph_basic.R`
- `R/sankey_alluvial_basic.R`
- `R/small_multiples_map_sf.R`
- `R/heterogeneity_facet_plot.R`
- `R/marginal_effect_ribbon.R`
- `R/bubble_map_sf.R`
- `R/bivariate_map_sf.R`
- `R/treemap_basic.R`

## B. Matplotlib / Seaborn

来源：

- [Matplotlib Gallery](https://matplotlib.org/stable/gallery/index.html)
- [Animation gallery](https://matplotlib.org/stable/gallery/animation/index.html)
- [Seaborn examples](https://seaborn.pydata.org/examples/index.html)

已转成本地模板：

- `Python/scatter_regression.py`
- `Python/heatmap_matrix.py`
- `Python/line_timeseries.py`
- `Python/boxplot_grouped.py`
- `Python/violin_grouped.py`
- `Python/coefficient_plot.py`
- `Python/raster_imshow.py`
- `Python/shap_summary_like.py`

## C. GeoPandas / Cartopy

来源：

- [GeoPandas mapping docs](https://geopandas.org/en/stable/docs/user_guide/mapping.html)
- [Cartopy Gallery](https://scitools.org.uk/cartopy/docs/latest/gallery/index.html)

已转成本地模板：

- `Python/choropleth_geopandas.py`
- `Python/cartopy_points_map.py`
- `Python/lst_ndvi_scatter.py`
- `Python/bubble_map.py`

## D. Plotly / pydeck / kepler.gl

来源：

- [Plotly Python](https://plotly.com/python/)
- [Plotly animations](https://plotly.com/python/animations/)
- [pydeck gallery](https://deckgl.readthedocs.io/en/latest/gallery/index.html)
- [kepler.gl](https://kepler.gl/)

已转成本地模板：

- `Python/plotly_timeslider_map.py`
- `Python/od_flow_map.py`
- `Python/network_basic.py`
