# Executable Plotting Workflow

## Purpose

把绘图模块从“知识库 + 代码种子”升级为“可以在这台电脑上真正产出成品图”的执行工作流。

## Core Principle

绘图能力要分成两层：

1. `知识层`
   - 知道什么研究问题适合什么图
   - 知道哪些网站和 skill 可以提供灵感与规则

2. `执行层`
   - 知道这台电脑上哪些软件可以被直接调用
   - 知道什么类型的图优先交给什么软件
   - 知道怎么产出真正可投稿、可汇报、可复用的成品文件

当前目标是让执行层稳定落地。

## Installed Software Confirmed on This Machine

当前已确认的可用绘图相关软件与入口：

### 1. R

可执行入口：

- `Rscript`
- `D:\Program Files\R\R-4.4.1\bin\x64\Rscript.exe`

定位：

- 统计图
- 回归结果图
- 时间序列图
- 分面图
- 热图
- 地图
- 多面板论文图

当前判断：

- 这是当前最稳的主力自动化绘图引擎之一

### 2. QGIS

可执行入口：

- `<QGIS_BIN>\qgis_process-qgis-ltr.bat`
- `<QGIS_BIN>\python-qgis-ltr.bat`

定位：

- GIS 制图
- 矢量/栅格处理
- 分级设色图
- 空间叠加与裁剪后出图
- 城市研究 / 自然地理 / 人文地理中的地图成图

当前判断：

- 这是当前最稳的空间绘图与空间处理自动化主干

### 3. draw.io

可执行入口：

- `draw.io`

定位：

- 流程图
- 机制图
- 研究设计图
- 系统架构图
- 论文图中的 schematic / framework 图

当前判断：

- 适合作为机制图和流程图的软件主线

### 4. GeoDa

可执行入口：

- `GeoDa`

定位：

- 空间探索分析
- LISA
- Moran's I
- 空间聚类

当前判断：

- 更适合空间统计探索和方法验证
- 不作为当前论文绘图自动化第一主线

### 5. MATLAB

版本与入口：

- `matlab`

定位：

- 矩阵可视化
- 曲面图 / 等值线图
- 数值模拟结果图
- 信号、波形、频谱图
- 工程与模型输出图

当前判断：

- 对自然地理、遥感、工程方法、数值实验类图形很有价值
- 不是论文统计图主线，但在特定任务上是强力补充

### 6. ArcGIS

已确认安装目录：

- `<ArcGIS_HOME>`

当前判断：

- 可作为高级 GIS 备选环境
- 当前先不作为自动化主路径

## External Skill Mapping

### A. nature-figure

主要作用：

- 把统计图和多面板图提升到投稿级标准

对接：

- `R`
- 后续如需要也可对接 `Python`

吸收要点：

- 先定义 figure contract，再画图
- 图是论证结构，不是装饰
- 输出要考虑 SVG / PDF / TIFF
- 优先使用 hero panel + subordinate panels 的逻辑

### B. scientific-schematics

主要作用：

- 机制图
- 流程图
- 系统架构图
- 研究设计图

对接：

- `draw.io`
- 后续如有 AI 图生成环境，也可接更自动的 schematic 流水线

### C. nature-reader

主要作用：

- 全文双语阅读与图表就近组织

对接：

- `08_Case_Deconstruction`

对绘图模块的意义：

- 能帮助后续从论文中更系统地回收图版结构和图表逻辑

## Software Selection Rules

### 1. 统计图与论文主图

优先使用：

- `R`

适用图类：

- coefficient plot
- event study
- scatter
- line
- boxplot
- violin
- heatmap
- ridgeline
- multi-panel composite

### 2. 地图与空间成图

优先使用：

- `QGIS`
- `R` 作为补充

适用图类：

- choropleth
- bubble map
- bivariate map
- raster map
- OD flow map
- small multiples map

规则：

- 涉及真实空间数据处理时优先 `QGIS`
- 已经整理成可绘图表结构时可直接用 `R`

### 3. 机制图 / 流程图 / 框架图

优先使用：

- `draw.io`

适用图类：

- conceptual framework
- research workflow
- method pipeline
- data flow
- platform architecture

### 4. 空间统计探索图

优先使用：

- `GeoDa`

适用图类：

- LISA cluster map
- Moran scatter
- 局部空间聚类探索结果

### 5. 数值模拟与工程图

优先使用：

- `MATLAB`

适用图类：

- surface plot
- contour plot
- matrix image
- simulation curve
- waveform / spectrum
- engineering-style visualization

## Practical Workflow

当前推荐的实际出图流程：

1. 先判断图的任务类型
   - 统计结果图
   - 地图
   - 机制图
   - 空间统计图
   - 数值模拟图

2. 再选软件主线
   - 统计图 -> `R`
   - 地图 -> `QGIS` / `R`
   - 机制图 -> `draw.io`
   - 空间统计图 -> `GeoDa`
   - 数值模拟图 -> `MATLAB`

3. 再调用本项目现有模板或规则
   - 查 `local_template_registry.md`
   - 查 `template_coverage_matrix.md`
   - 查外部 skill 规则

4. 最后导出成品
   - 论文优先：`SVG / PDF / TIFF`
   - 汇报优先：`PNG`

## Current Landing Status

当前已经落地的能力：

- `R` 成品图已经验证可生成
- `QGIS` 自动化入口已确认可调用
- `draw.io` 安装与导出能力已确认
- `GeoDa` 安装路径已确认
- `MATLAB` 安装与执行入口已确认
- 外部 skill 规则已抓取到本地参考库

当前尚未做完的部分：

- 针对 `QGIS` 建更自动化的处理模板
- 针对 `draw.io` 建机制图样板文件策略
- 针对 `MATLAB` 建第一批模板说明
- 把 `nature-figure` 的投稿级规则正式回填到本地模板中

## Next Upgrade Targets

1. 建 `QGIS` 地图工作流模板
2. 建 `draw.io` 机制图模板清单
3. 建 `MATLAB` 数值模拟图模板清单
4. 建投稿级图版检查清单
5. 让 `R / QGIS / draw.io / MATLAB` 都各自产出一张验证样图
