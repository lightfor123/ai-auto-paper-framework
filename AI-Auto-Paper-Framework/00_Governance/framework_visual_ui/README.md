# Framework Visual UI

这是 `AI-Auto-Paper-Framework` 的本地可视化总控台与知识导航站。

## 位置

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\index.html`

## 当前定位

它当前承担四类作用：

1. 作为框架总览入口  
2. 作为核心模块的二级导航站  
3. 作为活数据看板  
4. 作为 `01_Data` 与 `08_Case_Deconstruction` 的详情页入口

## 当前文件

### 总控台与共用文件

- `index.html`
- `styles.css`
- `app.js`
- `data.js`
- `module_pages.js`

### 核心模块页

- `data_module.html`
- `story_module.html`
- `methods_module.html`
- `visualization_module.html`
- `writing_module.html`
- `standards_module.html`
- `scouting_module.html`
- `deconstruction_module.html`

### 新增详情页层

- `data_cards_index.html`
- `gold_index.html`
- `remaining_index.html`

以及三个详情目录：

- `data_cards/`
- `deconstruction_gold/`
- `deconstruction_remaining/`

## 当前真实覆盖

### 活数据总控台

当前已接入的代表性真实数量包括：

- inventory 范围：`2018-2026`
- inventory 文件：`225`
- 正式获取队列：`206`
- A1 已获取：`60`
- A1 HTML：`60`
- A1 PDF：`15`
- Gold refined：`15`
- Remaining packets：`45`
- 正式 paper-derived 数据卡：`15`
- 已接入二级页的核心模块：`8`

### 模块活数据页

当前 8 个核心模块页都已接入活数据：

- `01_Data`
- `02_Story`
- `03_Methods`
- `04_Visualization`
- `05_Writing`
- `06_Standards`
- `07_Scouting`
- `08_Case_Deconstruction`

### 详情页层

当前已生成：

- `01_Data` 正式数据卡详情页：`15`
- `08_Case_Deconstruction` Gold refined 详情页：`15`
- `08_Case_Deconstruction` Remaining packet 详情页：`45`

## 活数据机制

站点数字来自：

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkVisualUiData.mjs`

详情页批量生成来自：

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkDetailPages.mjs`

## 使用方式

### 打开总控台

直接打开：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\index.html`

### 刷新活数据

重新运行：

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkVisualUiData.mjs`

### 刷新详情页

重新运行：

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-FrameworkDetailPages.mjs`

## 当前阶段

当前这套 UI 已经从“构成主义风格总览页”推进到：

> 总控台 + 8 个核心模块活数据页 + `01_Data` / `08_Case_Deconstruction` 详情页层

## 下一步可扩展方向

- 给 `01_Data` 的单张数据卡继续做更深的关系页
- 给 `08_Case_Deconstruction` 的 Gold / Remaining 增加跨页跳转
- 继续补模块间联动：
  - 数据卡 -> 对应论文拆解
  - Gold refined -> 对应数据卡
  - Standards -> 对应 access 样本
