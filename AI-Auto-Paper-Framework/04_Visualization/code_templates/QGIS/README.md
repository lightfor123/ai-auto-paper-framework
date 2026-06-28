# QGIS Templates

## Purpose

这个目录用于保存基于 `QGIS` 的地图绘图与空间处理模板。

当前机器已确认可用入口：

- `<QGIS_BIN>\qgis_process-qgis-ltr.bat`
- `<QGIS_BIN>\python-qgis-ltr.bat`

## Recommended Use

优先用于：

- 行政区专题图
- 分级设色图
- 栅格裁剪与叠加后成图
- 热点 / 密度图
- 缓冲区与可达性空间展示

## First Template Targets

- `choropleth_workflow.md`
- `raster_clip_and_layout_workflow.md`
- `point_density_heatmap_workflow.md`

## Working Rule

QGIS 在本项目中承担的是：

- 空间数据处理
- 地图成图
- 输出可投稿的地图底图与专题图

不是承担：

- 普通统计图主线

这部分优先和 `R` 配合使用：

- `QGIS` 负责空间处理和地图底图
- `R` 负责结果图与多面板拼版
