# Figure Library

这个目录用于沉淀论文配图资产，不是代码模板库。

目标：

- 为后续 `core500_recent10y_with_a1` 的 500 篇论文建立稳定图片资产仓
- 把“下载到的原图”“整理后的标准图”“专题集合”和“索引清单”分开
- 让后续图像下载、筛图、对比、拆解和复用都有固定落点

## 目录结构

### `00_inbox/`
- 临时入口
- 新下载但尚未整理的压缩包、网页导出或人工拖入素材先放这里

### `01_paper_packages/`
- 按论文组织的原始资产包
- 推荐一篇论文一个目录
- 每个目录内可放：
  - 原网页截图
  - PDF
  - figure 提取结果
  - figure manifest

### `02_raw_figures/`
- 从论文中直接提取出的原始图
- 保留原始文件名和原始顺序信息
- 不做裁切、不做重命名污染

### `03_normalized_figures/`
- 标准化后的图
- 可统一命名、补充元数据、生成小预览
- 后续如果要做图库 HTML、卡片页、检索页，这里会是主来源

### `04_collections/`
- 面向任务的专题集合
- 当前已预建：
  - `core500_recent10y_with_a1/`
- 以后可以继续加：
  - `urban_heat/`
  - `land_use_policy/`
  - `network_flow/`
  - `nature_like_reference/`

### `05_indexes/`
- 各类索引文件
- 推荐存：
  - 总清单 CSV
  - figure manifest JSON
  - paper-figure 映射表
  - 下载状态表

### `06_review_sheets/`
- 人工审阅页
- 可放 contact sheet、HTML 索引页、人工筛图记录

## 当前使用原则

1. 原始资产和标准化资产分层保存
2. 一篇论文的图片资产优先保留 paper-level 归档
3. 图库索引优先写入 `05_indexes/`
4. 后续任何批量下载 500 篇论文图片，都先落到这个库，不再散落到临时输出目录
