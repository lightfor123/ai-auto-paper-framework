# QGIS Choropleth Workflow

## Use Case

适用于：

- 城市研究行政区专题图
- 人口、经济、环境等指标的分级设色图
- 自然地理与人文地理中的区域比较地图

## Recommended QGIS Tools

- `native:joinattributestable`
- `native:fixgeometries`
- `native:reprojectlayer`
- `native:fieldcalculator`
- `native:savefeatures`
- 布局导出：
  - `native:printlayouttoimage`
  - `native:printlayouttopdf`

## Standard Workflow

1. 准备行政区边界图层
2. 准备属性表
3. 通过唯一 ID 做表连接
4. 修复几何并统一投影
5. 根据目标变量设置分级方式
6. 在布局中加入比例尺、指北针、图例和标题
7. 导出 `PNG / PDF`

## Output Goal

优先输出：

- 论文用 `PDF`
- 汇报用 `PNG`

## Notes

- 如果变量要进入多面板论文主图，建议地图底图先在 `QGIS` 出，再进入 `R` 做拼版
