# QGIS Point Density Heatmap Workflow

## Use Case

适用于：

- POI 热点
- 事件分布
- 事故、污染源、服务设施密度
- 人口活动或企业分布热点

## Recommended QGIS Tools

- `qgis:heatmapkerneldensityestimation`
- `native:extractbyexpression`
- `native:reprojectlayer`
- `gdal:cliprasterbymasklayer`
- `native:printlayouttoimage`

## Standard Workflow

1. 准备点数据
2. 筛选目标类型点
3. 统一投影
4. 设置核密度参数生成 heatmap
5. 按研究区边界裁剪
6. 与行政区或道路底图叠加
7. 导出 `PNG / PDF`

## Notes

- 这种图适合展示“空间集聚”而不是精确数量比较
