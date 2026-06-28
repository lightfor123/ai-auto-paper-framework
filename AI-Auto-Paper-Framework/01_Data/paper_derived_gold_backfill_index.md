[Backfill]
- backfill_id: BF-2026-GOLD-BACKFILL-INDEX-01DATA
- source_paper: Gold Set 15 paper-derived backfill aggregation
- source_year: 2018-2020
- source_journal: Multi-journal
- source_asset_depth: mixed
- source_deconstruction_level: gold_refined
- target_module: 01_Data
- target_file: 01_Data/paper_derived_gold_backfill_index.md
- backfill_type: data_source_card
- status: formal_backfilled
- confidence: high
- updated_on: 2026-05-19
- supporting_scope: gold-set data provenance aggregation; cross-paper data backfill index
- key_variables: aggregated paper-derived data chains; formal backfill coverage
- evidence_note: compiled from 15 gold refined packets and formal paper-derived source cards
- followup_action: extend this index whenever new gold papers are upgraded into formal data cards
[/Backfill]

# Gold 论文数据回填索引

这份索引用于把 `high_quality_paper_flow` 中已经完成的 Gold refined 论文，正式回填到 `01_Data`。

## 当前已正式回填的 15 条高价值数据链

### 第一批 9 条

1. 城市气候情景与适应参数链
2. 中国碳定价协同收益链
3. 城市气候治理数据材料链
4. 城市热环境遥感与 LCZ 链
5. 中国土地利用长期情景链
6. 城市气候案例库与证据地图链
7. 绿色基础设施规划多源 GIS 链
8. 中国城市空气质量与形态链
9. 京津冀 MRIO 碳流水流网络链

### 第二批 6 条

10. 中国农村能源转型与空气污染影响链
11. 农业生产—土地利用—环境强度链
12. 全球城市化与转型治理材料链
13. 香港 LULC-LST 遥感与 GWR 链
14. 微气候实测与城市形态参数链
15. 湿地冷却效应遥感链

## 这些回填主要解决什么问题

- 让论文拆解不只停留在故事与方法；
- 把论文中的真实数据来源、变量构造和拼接方式沉淀回数据模块；
- 为后续 `01_Data` 扩展提供 paper-driven 的真实样本。

## 当前状态判断

- Gold Set 15 篇现在已经全部完成“数据口径”补齐。
- 其中高频、可复用、可回填的部分，已经沉淀为 15 条正式数据卡。
- A1 非 Gold 论文的候选数据链，已另行整理到：
  - `01_Data/paper_derived_remaining_candidate_backfill_index.md`

## 下一步建议

后续不再只围绕 Gold set 扩卡，而是：

1. 从 A1 非 Gold 的数据前置拆解包中识别重复出现的数据链；
2. 将高频链逐步升级为新的正式 `paper_derived_source_card`；
3. 再视需要拆成：
   - 更细的变量卡；
   - 方法卡；
   - 图表模板；
   - `01_Data` 主表条目。
