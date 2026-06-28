# High-Resolution Original Figure Policy and Elsevier False-Positive Audit

## 1. Basic Info

- Date: `2026-05-29`
- Module: `04_Visualization` + `journal_access_lab`
- Scope: `core500_recent10y_with_a1` figure acquisition
- Status: `Closed`
- Follow-up closure case:
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\10_Troubleshooting\cases\2026-06-02-core500-high-res-closure.md`

## 2. Trigger

用户明确要求：

- 论文图片下载应以**高清原图**为准；
- 并对 raw 图库做抽查。

抽查目录：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\04_Visualization\figure_library\02_raw_figures\core500_batch20\2024\Habitat International\has_urban_expansion_alleviated_working_residential_spaces_segregation_across_inner_outer_cities_a_multi_scale_study_with`

## 3. Verified Problem

该目录并没有真实论文 figure，而是只有站点图标：

- `Elsevier logo`
- `Elsevier logo with wordmark`
- `RELX group home page`

对应证据：

- `download_manifest.json` 仅保存了上述 3 个 SVG；
- `page_snapshot.html` 标题为：
  - `<title>请稍候…</title>`

这说明原链路中至少存在一类**假成功**：

- 抓到的不是正文页；
- `image_manifest.json` 里也不是正文图；
- 但索引仍可能把它记成已下载。

## 4. Root Cause

### Problem A: 原始抓取优先使用 `img.currentSrc || img.src`

旧实现：

- `Acquire-PaperPackage.ps1`
  - 只记录：
    - `src`
    - `alt`
    - `width`
    - `height`

缺失：

- `srcset`
- `data-src`
- `data-srcset`
- `data-original`
- `data-zoom-image`
- 上层 `<a href>` 指向的大图链接

因此即便页面存在高分辨率原图，也可能只记到：

- 缩略图
- 当前渲染图
- 页脚 logo

### Problem B: Elsevier/ScienceDirect 的等待页被误判为可用页面

旧链路虽然已有 challenge 检测，但对 Elsevier 这类“等待页 + 页脚图标”情况仍不够严格，导致：

- `html_saved = true`
- `image_count = 3`

实际上这 3 张图并非正文 figure。

## 5. Changes Made

### 5.1 高清原图优先规则

已修改：

- `<PROJECT_ROOT>/journal_access_lab\scripts\Acquire-PaperPackage.ps1`
- `<PROJECT_ROOT>/journal_access_lab\scripts\Download-ImageManifestToFigureLibrary.ps1`

当前策略：

1. 在页面抓取时，不再只记录 `src`；
2. 同时记录：
   - `preferred_src`
   - `parent_href`
   - `srcset`
3. `preferred_src` 选择优先级：
   - `data-zoom-image`
   - `data-original`
   - `data-hires`
   - `data-large`
   - `data-src`
   - `srcset` 中最大分辨率项
   - `currentSrc`
   - `src`
   - 父级链接 `a[href]`
4. 下载时优先使用：
   - `preferred_src`
   - 并保留：
     - `original_src`
     - `preferred_src`

### 5.2 当前副问题

在将 `preferred_src` 注入 `Acquire-PaperPackage.ps1` 的 CDP JS 表达式时，暴露出一个真实脚本问题：

- PowerShell here-string 中嵌入 JavaScript 模板字符串时，
- `${title}` / `${html}` 被 PowerShell 提前解释，
- 导致重跑时出现：
  - `html_snapshot_failed: The variable 'html' cannot be retrieved because it has not been set.`
  - 后续又出现：
  - `html_snapshot_failed: The variable 'title' cannot be retrieved because it has not been set.`

这说明：

- 高清原图策略本身方向正确；
- 但 `Acquire-PaperPackage.ps1` 当前仍需完成一轮**字符串转义修复**，才能安全重跑。

## 6. Current Rule Going Forward

从现在开始，figure 下载标准应明确为：

- **优先保存高清原图**
- 不以缩略图、logo、页脚图、站点图标视为完成
- 若站点仅能从 live page 可视区域稳定获取，则：
  - 次优方案为 page-level figure capture
  - 但应明确标记不是原始二进制 figure

## 7. Next Repair Step

下一步应继续：

1. 修复 `Acquire-PaperPackage.ps1` 中嵌入 JS 表达式的 PowerShell 变量转义；
2. 批量筛出 Elsevier / ScienceDirect 的假成功条目；
3. 回退这些条目状态；
4. 按“高清原图优先”规则重新抓取。
# 2026-05-29 live repair addendum

- The repair chain is now validated on real `core500` assets, not only at design level.
- New verified rules:
  - prefer high-res originals,
  - deduplicate `.sml` and `.jpg` pairs in favor of the larger original,
  - skip logos, cover GIFs, and feedback widgets,
  - purge stale `img_*` files before rewriting a paper raw directory.
- New helper:
  - `journal_access_lab/scripts/Repair-Core500HighResGaps.ps1`
  - purpose:
    - rebuild single-paper manifest,
    - reacquire package,
    - run single-paper high-res raw download,
    - apply `Earth's Future` / Wiley CDP fallback when needed.
- Verified repaired sample:
  - `core500_batch20 / 2024 / Habitat International / has_urban_expansion_alleviated_working_residential_spaces_segregation_across_inner_outer_cities_a_multi_scale_study_with`
  - old state: only Elsevier / RELX icons
  - new state: 11 real figure JPGs
- Batch-level live test:
  - `core500_batch20`
  - result:
    - many false-positive Elsevier / Cities / Urban Climate / Habitat International entries were converted into real raw figure directories,
    - two `Earth's Future` items were successfully closed through the CDP-assisted fallback,
    - a smaller unresolved tail remains in ERL / LUP / one Urban Climate item.
- Important current truth:
  - the global `core500` figure library is still **in progress**;
  - it must not be described as fully repaired yet.
