# Nature Skills Integration Note

## Purpose

记录 `Yuan1z0825/nature-skills` 及同类外部 skill 对本项目框架的帮助、当前安装状态和后续整合顺序。

## Current Check Result

截至 `2026-05-13`，当前本地技能目录中确认已安装成功的相关外部 skill 只有：

- `nature-paper2ppt`

当前未在本地技能目录中确认到：

- `nature-figure`
- `nature-data`
- `nature-polishing`
- `nature-citation`
- `nature-response`

说明：

- 这不代表这些 skill 没有价值
- 只代表当前这台机器上的本地安装尚未完成
- 后续若继续安装成功，通常需要重启 Codex 才能稳定可见

## Relevance to Our Framework

### 1. nature-figure

最适合对接：

- `04_Visualization`

主要价值：

- 补论文投稿级图版规范
- 补 Nature 风格多面板图思路
- 补 figure-first 的图版组织逻辑
- 补高标准字体、留白、图注、版面层级规则

结论：

- 对我们当前框架帮助最大
- 适合作为绘图模块从“种子轮”走向“精修轮”的重点外援

### 2. nature-data

最适合对接：

- `01_Data`
- `06_Standards`

主要价值：

- Data availability statement
- repository 选择
- FAIR metadata 思路
- 数据集引用与交付规范

结论：

- 不是补新数据源
- 而是补“数据如何进入规范科研产出”的最后一公里

### 3. nature-polishing

最适合对接：

- `05_Writing`

主要价值：

- 英文学术表达
- Nature 风格句式与行文控制
- 时态、语气、hedging、简洁化

结论：

- 很适合作为写作模块后续扩容的外部参考

### 4. nature-citation

最适合对接：

- `05_Writing`
- `06_Standards`

主要价值：

- 引文组织
- 输出格式
- 文献与图表引用的一致性规范

结论：

- 对后续写作与投稿规范建设有帮助

### 5. nature-paper2ppt

最适合对接：

- `08_Case_Deconstruction`
- 后续论文分享、组会汇报、journal club 输出链

当前已确认能力：

- 从论文 PDF / 摘要 / 图注 / 笔记生成中文 PPTX
- 以论文论证逻辑为主线，而不是机械照搬章节顺序
- 以关键图表为证据组织汇报
- 输出真实 `.pptx`，而不只是大纲

结论：

- 这是目前唯一已装好的外部 Nature 风格 skill
- 可以作为后续“论文 -> 汇报”能力的现成入口

### 6. nature-response

最适合对接：

- `06_Standards`
- 投稿修回阶段

主要价值：

- 回复审稿意见
- rebuttal / response letter 结构
- 逐条回应的规范表达

结论：

- 当前不是最高优先级
- 但在真正进入投稿与修回阶段时会非常有价值

## Recommended Priority

按对当前框架的帮助排序：

1. `nature-figure`
2. `nature-data`
3. `nature-polishing`
4. `nature-citation`
5. `nature-paper2ppt`
6. `nature-response`

说明：

- 如果按“当前已可直接使用”，则 `nature-paper2ppt` 排第一
- 如果按“对框架现阶段建设价值”，则前四项更值得继续补装

## Integration Strategy

### For Visualization

把 `nature-figure` 的价值吸收到：

- 图版布局规则
- 多面板图范式
- 结果图与机制图的页面分工
- 投稿级排版检查清单

### For Data and Standards

把 `nature-data` 的价值吸收到：

- 数据卡之外的“数据交付规范”
- data availability statement 模板
- repository / DOI / license / metadata 检查项

### For Writing

把 `nature-polishing` 与 `nature-citation` 的价值吸收到：

- 学术英语表达库
- 图表引用与文献引用规范
- Nature 风格摘要、引言、讨论的语言控制

### For Presentation

把 `nature-paper2ppt` 作为：

- 论文阅读结果的展示出口
- journal club / 组会 / 汇报自动化能力

## Operational Notes

1. 外部 skill 不建议盲目全装。
2. 先判断它补的是哪个模块，再决定是否整合。
3. 安装完成后通常需要重启 Codex。
4. 长期任务中，应把这类外部能力的整合结果写回项目文档，而不是只留在聊天里。
