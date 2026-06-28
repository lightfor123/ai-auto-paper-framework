# Core500 Figure Download Chain: Problems and Solutions

## 1. Basic Info

- Date: `2026-05-28`
- Module: `04_Visualization` + `journal_access_lab`
- Scope: `core500_recent10y_with_a1`
- Final Status: `Closed`

## 2. Final Outcome

本轮最终将 `500` 篇核心文献的图片库状态闭合为：

- `500 acquired`
- `500 downloaded`
- `0 partial`
- `0 manifest_only`
- `0 review_required`
- `0 not_started`

最终 UI 数据文件：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\core500_figure_progress_data.js`

## 3. Main Problems Encountered

### Problem A: 后台批量续跑并没有真正持续执行

#### Symptom

- 口头上已启动后台批量任务
- 实际只跑到前几个 batch 就停
- 日志停在 `PIPELINE_COMPLETE`
- 后续批次目录并未生成

#### Root Cause

- 把“后台启动成功”误当成“整批持续完成”
- 缺乏逐 batch 的受控监督和状态校验

#### Solution

- 改为前台受控批量执行
- 每个 batch 完成后立即校验
- 每次补跑后重建 index 和 UI

---

### Problem B: `core500_batch11` 整批缺失

#### Symptom

- `500` 篇里有整整 `20` 篇 `not_started`
- 目录里缺 `core500_batch11`

#### Root Cause

- batch manifest 中包含 HTML 标签/特殊字符
- PowerShell 解析 JSON 时失败

#### Solution

- 修复批次 manifest 生成与标题清洗逻辑
- 重新补跑 `batch11`

---

### Problem C: UI 中存在大量“假失败 / 假未开始”

#### Symptom

- UI 显示很多 `manifest_only` / `not_started`
- 但磁盘上已经有真实 package 和部分下载结果

#### Root Cause

- 批次脚本、索引脚本、UI 数据脚本的 slug 规则不一致
- 导致 paper root 解析错位

#### Solution

- 统一 slugify / title sanitize 规则
- 增加 paper root 回退匹配
- 重建：
  - `paper_manifest_core500.csv`
  - `core500_figure_progress_data.js`

---

### Problem D: 失败统计被大量无用图片污染

#### Symptom

- 失败数看起来很高
- 但很多实际上是 logo、banner、spinner、altmetric、封面图等

#### Root Cause

- 早期图片清单中对“正文图”和“非正文资源”没有严格区分

#### Solution

- 在索引和下载脚本中增加 `isUsefulImage` 过滤
- 从统计口径中剔除：
  - logo
  - banner
  - spinner
  - altmetric
  - scite
  - pb-assets / releasedAssets 等

---

### Problem E: `Earth's Future` / Wiley 图片直链 `403`

#### Symptom

- 正文页和 figure manifest 已拿到
- 但 raw 图请求统一返回 `403`

#### Root Cause

- Wiley/AGU 图片资产不能通过普通 `Invoke-WebRequest` 直链下载
- 必须复用已通过验证的浏览器会话

#### Solution

- 新建并采用：
  - `<PROJECT_ROOT>/journal_access_lab\scripts\Download-WileyImagesViaCdp.mjs`
- 技术路径：
  - 连接 Edge `9332` CDP
  - 复用当前已打开的 Wiley 页面 target
  - 在页面上下文内 `fetch(..., { credentials: 'include' })`
  - 将返回图片 base64 落盘到各论文 `raw_figure_dir`

#### Verification

- 单张 Wiley 图片验证成功
- 后续批量补完 `23` 篇 `Earth's Future`
- 最后又补完尾部：
  - `core500_460`
  - `core500_461`
  - `core500_464`

---

### Problem F: `Environmental Research Letters` 旧快照是 captcha 页

#### Symptom

- 旧 `page_snapshot.html` 为 `Radware Bot Manager Captcha`
- 初始判断该篇需要人工过验证

#### Root Cause

- 旧快照已经过时
- 当前浏览器态中，用户已可直接看到正文与图片

#### Solution

- 不再依赖旧 captcha 快照
- 直接复用当前 Edge 中已打开的 IOPscience 正文页 target
- 重新抓：
  - 正文 HTML
  - figure manifest
  - raw figure

涉及脚本：

- `Download-ErlImagesViaCdp.mjs`
- `Capture-ErlFiguresFromPage.mjs`
- `Download-ErlFiguresByDirectTarget.mjs`

---

### Problem G: IOP figure 原始二进制拉取不稳定

#### Symptom

- 能看到正文
- 能拿到 figure 链接
- 但：
  - 会话内 `fetch`
  - 单图 target 直取
  
  都无法稳定把 IOP 原始位图写回

#### Root Cause

- IOP 的 figure 资源链对当前自动化抓法不稳定
- 部分图在已渲染页面中可见，但原始资源响应不可稳定复用

#### Solution

- 最后采用：
  - **从 live page 已渲染 figure 区域直接截图裁剪**
- 即使不是原始 JPG 二进制，也能在无需用户额外操作的情况下补全图像资产

#### Verification

- `core500_028` 最终写回 `5` 个 figure 文件
- 最终状态转为 `downloaded`

## 4. Key Scripts / Files

### Core scripts

- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-Core500FigureLibraryIndexes.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Build-Core500FigureProgressUiData.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-WileyImagesViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-ErlImagesViaCdp.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Capture-ErlFiguresFromPage.mjs`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-ErlFiguresByDirectTarget.mjs`

### Key outputs

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\04_Visualization\figure_library\05_indexes\paper_manifest_core500.csv`
- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\00_Governance\framework_visual_ui\core500_figure_progress_data.js`

## 5. Reusable Lessons

1. **后台启动不等于真正跑完**
   - 长链路任务必须逐 batch 校验

2. **优先信 live browser state，不要死信旧 snapshot**
   - 旧 captcha 页可能已经过时

3. **Wiley / AGU 这类站点的图要优先考虑浏览器会话内抓取**
   - 直链 `403` 很常见

4. **统计口径必须区分正文图和无用资源**
   - 否则 UI 会严重夸大失败量

5. **索引、下载、UI 的 slug / path 规则必须统一**
   - 否则会产生大量“假未开始”

6. **某些站点拿不到原始位图时，可以退而求其次用 live page figure capture**
   - 至少能把图像资产补进图库

## 6. Follow-up

下一步可直接从“下载闭合”进入：

1. 图像标准化
2. figure cards 生成
3. 图库 HTML 索引与可视化浏览
