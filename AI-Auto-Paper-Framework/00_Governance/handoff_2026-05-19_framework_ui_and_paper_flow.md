# Handoff / 2026-05-19 / Framework UI and Paper Flow

## 1. 当前阶段结论

- 种子轮已完成。
- 第一轮可追溯论文拆解闭环测试已通过。
- 本地可视化站点已经从总览页升级成：
  - 总控台
  - 8 个核心模块活数据页
  - `01_Data` 与 `08_Case_Deconstruction` 的详情页层

## 2. 下一个对话应先看的文件

1. `<PROJECT_ROOT>/AI-Auto-Paper-Framework\CURRENT_STATE.md`
2. `<PROJECT_ROOT>/AI-Auto-Paper-Framework\WORKLOG.md`
3. `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\README.md`

## 3. 论文流当前真实状态

### inventory 层

- 覆盖年份：`2018-2026`
- inventory 文件：`225`

### 获取层

- 正式获取队列：`206`
- A1 已获取：`60`
- A1 HTML：`60`
- A1 PDF：`15`

### 拆解层

- Gold refined：`15`
- Remaining data-first packets：`45`

### 数据回填层

- 正式 paper-derived 数据卡：`15`
- 15 张正式数据卡已带 `[Backfill]` 标记
- Gold 正式索引与 Remaining 候选索引已带索引级标记

## 4. 论文流关键目录

### 论文资产库

- `<PAPER_LIBRARY>`

### 首轮拆解

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\A1_fulltext_round1`

### 高质量论文流

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\08_Case_Deconstruction\high_quality_paper_flow`

关键子目录：

- `A1_gold_refined`
- `A1_remaining_data_first_packets`
- `matrices`

### 数据回填

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\01_Data\paper_derived_source_cards`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\01_Data\paper_derived_gold_backfill_index.md`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\01_Data\paper_derived_remaining_candidate_backfill_index.md`

## 5. UI 当前真实状态

### 入口

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\index.html`

### 当前已做成活数据页的 8 个核心模块

- `01_Data`
- `02_Story`
- `03_Methods`
- `04_Visualization`
- `05_Writing`
- `06_Standards`
- `07_Scouting`
- `08_Case_Deconstruction`

对应页面：

- `data_module.html`
- `story_module.html`
- `methods_module.html`
- `visualization_module.html`
- `writing_module.html`
- `standards_module.html`
- `scouting_module.html`
- `deconstruction_module.html`

### 新增详情页层

#### `01_Data`

- 索引页：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\data_cards_index.html`
- 详情页目录：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\data_cards`
- 当前页数：
  - `15`

#### `08_Case_Deconstruction`

- Gold 索引页：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\gold_index.html`
- Remaining 索引页：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\remaining_index.html`
- Gold 详情页目录：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\deconstruction_gold`
- Remaining 详情页目录：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\deconstruction_remaining`
- 当前页数：
  - Gold：`15`
  - Remaining：`45`

## 6. UI 关键脚本

### 活数据生成

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkVisualUiData.mjs`

作用：

- 生成 `framework_visual_ui\data.js`
- 让总控台和 8 个模块页读取真实数字

### 详情页批量生成

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkDetailPages.mjs`

作用：

- 生成 `data_cards_index.html`
- 生成 `gold_index.html`
- 生成 `remaining_index.html`
- 批量生成：
  - 15 张数据卡详情页
  - 15 个 Gold 详情页
  - 45 个 Remaining 详情页

## 7. 当前 UI 已确认过的关键调整

- `01 / 主模块地图` 已改成 **3x3 等高九宫格**
- 模块文字溢出问题已压过一轮
- 顶部导航与中部视图切换已联动
- `data_module.html` 与 `deconstruction_module.html` 已接上详情页入口

相关样式文件：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\styles.css`

## 8. 后续继续时最自然的方向

优先级最高的不是再补框架说明，而是继续做“联动”：

1. 数据卡 -> 对应 Gold refined / Remaining packet
2. Gold refined -> 对应正式数据卡
3. Remaining packet -> 对应候选数据链索引
4. Standards -> 对应 access 样本或论文资产

## 9. 继续工作时的注意事项

- 默认先读 `CURRENT_STATE.md`
- 默认再看 `WORKLOG.md`
- UI 数据变化后，要重新跑：
  - `Build-FrameworkVisualUiData.mjs`
  - 必要时再跑 `Build-FrameworkDetailPages.mjs`
- 论文拆解回填必须继续带标记，不要写匿名回填
- 不要回退已经修好的 3x3 主模块地图布局

## 10. 一句话交接

当前仓库已经完成：

> 论文资产 -> A1 首轮拆解 -> Gold/Remaining 分层 -> 数据回填 -> 可追溯标记 -> 本地总控台/模块页/详情页可视化

下一个对话可以直接在这个基础上继续做模块间联动，不需要再从 0 回顾框架。
