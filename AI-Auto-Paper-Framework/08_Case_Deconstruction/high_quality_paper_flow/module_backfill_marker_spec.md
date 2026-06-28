# 模块回填标记规范

以后所有论文拆解结果回填到主框架时，必须显式带上统一标记，避免后面分不清：

- 这条内容来自哪篇论文；
- 是摘要级、HTML 级还是 PDF 级拆解；
- 是正式回填、候选回填还是待核验；
- 当前回填到了哪个模块；
- 后续是否还要继续扩写。

## 一、每条回填至少要带的最小标记

```text
[Backfill]
- backfill_id:
- source_paper:
- source_year:
- source_journal:
- source_asset_depth:
- source_deconstruction_level:
- target_module:
- target_file:
- backfill_type:
- status:
- confidence:
- updated_on:
[/Backfill]
```

## 二、字段解释

- `backfill_id`
  - 唯一编号
  - 推荐格式：`BF-<YEAR>-<JOURNALSHORT>-<SLUG>-<MODULE>`
- `source_paper`
  - 原始论文标题
- `source_year`
  - 论文年份
- `source_journal`
  - 期刊名
- `source_asset_depth`
  - `HTML+PDF` / `HTML only` / `image-assisted`
- `source_deconstruction_level`
  - `gold_refined` / `data_first_packet` / `summary_level`
- `target_module`
  - `01_Data` / `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards`
- `target_file`
  - 具体回填到哪个文件
- `backfill_type`
  - 推荐值：
    - `data_source_card`
    - `story_pattern`
    - `method_pattern`
    - `figure_pattern`
    - `writing_pattern`
    - `journal_standard_note`
    - `candidate_note`
- `status`
  - 推荐值：
    - `candidate`
    - `draft_backfilled`
    - `formal_backfilled`
    - `needs_verification`
- `confidence`
  - 推荐值：
    - `high`
    - `medium`
    - `low`
- `updated_on`
  - 使用绝对日期，例如 `2026-05-19`

## 三、推荐附加字段

如果该条回填价值较高，建议继续补：

```text
- supporting_scope:
- key_variables:
- evidence_note:
- followup_action:
```

## 四、写法原则

1. 每一条正式回填都要可追溯到具体论文。
2. 不要把候选回填和正式回填混在一起。
3. 如果只是从 HTML 首轮拆解推出来的弱结论，必须把 `status` 标成 `candidate` 或 `needs_verification`。
4. 如果已经进入 Gold refined 并回填到正式卡，可标为 `formal_backfilled`。
5. 同一篇论文回填到多个模块时，必须分别编号，不要共用一个模糊标记。

## 五、示例

```text
[Backfill]
- backfill_id: BF-2019-URBANCLIMATE-LST-LCZ-01DATA
- source_paper: Exploring the relationship between urban form, land surface temperature and vegetation indices in a subtropical megacity
- source_year: 2019
- source_journal: Urban Climate
- source_asset_depth: HTML+PDF
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_source_cards/PaperDerived_Urban_Thermal_RemoteSensing_LCZ_Data_Chain.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: urban thermal environment, remote sensing, LCZ
- key_variables: LST, NDVI, EVI, LCZ, urban form metrics
- evidence_note: derived from full-text refined packet and data provenance pass
- followup_action: may later split into separate LST product card and LCZ mapping card
[/Backfill]
```

## 六、当前应用范围

这套标记规范当前至少应用到：

- `01_Data/paper_derived_source_cards/`
- `01_Data/paper_derived_gold_backfill_index.md`
- `01_Data/paper_derived_remaining_candidate_backfill_index.md`
- 后续写回 `02_Story / 03_Methods / 04_Visualization / 05_Writing / 06_Standards` 的条目

## 七、最低执行要求

从现在开始：

- 新增任何回填内容，都必须带标记；
- 老文件可逐步补，不要求一口气全部返工；
- 但新一轮新增内容，不能再出现“回填了但没标来源”的情况。
