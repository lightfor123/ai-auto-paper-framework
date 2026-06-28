# 高质量论文流

这里不是继续囤论文，而是把已经拿到的论文资产压缩成一套可复用、可回填、可直接服务成稿的高质量论文流。

## 当前定位

当前输入主要来自：
- `<PAPER_LIBRARY>`
- `08_Case_Deconstruction\A1_fulltext_round1`

当前目标不是再做一轮泛泛阅读，而是形成一套以后每篇新论文进来都能直接套用的拆解 skill。

## 当前组成

- `A1_gold_set.md`：A1 中优先作为黄金样本的论文池
- `gold_deconstruction_packet_spec.md`：高质量拆解包标准
- `new_paper_intake_template.md`：新论文进入后的入口模板
- `fulltext_deconstruction_template.md`：全文级 / HTML级高质量拆解模板
- `module_backfill_checklist.md`：拆解后如何回填主框架
- `module_backfill_marker_spec.md`：所有回填内容统一使用的标记规范
- `matrices/`：跨论文矩阵
- `A1_gold_refined/`：后续精修版拆解输出目录
- `A1_remaining_data_first_packets/`：A1 其余 45 篇按最新版“数据前置”框架补齐后的标准拆解包

## 新增强调

这套高质量论文流现在把“数据”提升为第一层核心拆解对象之一。
后续每篇论文进入时，不仅要拆故事、方法、图表和写作，还必须显式抽取：

- 原始数据来源
- 时间跨度与空间尺度
- 核心变量与变量构造
- 多源拼接与清洗方式
- 是否值得回填 `01_Data`

## 推荐使用顺序

1. 新论文先完成资产入库
2. 按 `new_paper_intake_template.md` 判断拆解层级
3. 按 `fulltext_deconstruction_template.md` 生成拆解包
4. 判断是否进入 gold set
5. 若进入，则更新矩阵
6. 最后按 `module_backfill_checklist.md` 回填到主框架
