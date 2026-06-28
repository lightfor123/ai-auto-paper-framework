# QGIS Raster Clip And Layout Workflow

## Use Case

适用于：

- 夜间灯光
- 地表温度
- NDVI
- DEM
- 土地利用覆盖

这类栅格专题图的裁剪、叠加与成图。

## Recommended QGIS Tools

- `gdal:cliprasterbyextent`
- `gdal:cliprasterbymasklayer`
- `gdal:warpreproject`
- `gdal:translate`
- `gdal:hillshade`
- `native:printlayouttoimage`
- `native:printlayouttopdf`

## Standard Workflow

1. 准备研究区边界
2. 按研究区裁剪栅格
3. 必要时做重投影
4. 设置色带和 NoData 显示规则
5. 叠加边界、河流、城市点等辅助图层
6. 在布局中控制标题、色带、比例尺与注记
7. 导出 `PNG / PDF`

## Notes

- 城市研究中，这类图最适合和统计结果图拼成多面板主图
