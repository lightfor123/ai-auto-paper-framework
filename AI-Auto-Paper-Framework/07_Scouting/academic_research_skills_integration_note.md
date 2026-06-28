# Academic Research Skills Integration Note

## Purpose

记录 `Imbad0202/academic-research-skills` 对本项目框架的帮助位置、当前本地状态和后续吸纳顺序。

## Current Check Result

截至 `2026-05-17`，当前已完成：

- GitHub 在线确认
- 仓库浅克隆到临时目录
- 关键文件抓取到项目内参考层

当前已保存到：

- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-README.md`
- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-QUICKSTART.md`
- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-deep-research-SKILL.md`
- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-academic-paper-SKILL.md`
- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-academic-paper-reviewer-SKILL.md`
- `07_Scouting/external_skill_repos/Imbad0202-academic-research-skills-academic-pipeline-SKILL.md`

说明：

- 当前已经进入项目内参考层
- 但尚未进入 `integrated_skills` 的综合吸收层
- 也尚未做本地 smoke test

## Relevance to Our Framework

### 1. deep-research

最适合对接：

- `07_Scouting`
- `08_Case_Deconstruction`

主要价值：

- 把“找文献 / 查证据 / 做综述 / 做 fact-check”统一成一条研究发现链
- 提供从快速 brief 到 systematic review 的多模式分层
- 强调研究阶段与写作阶段之间的中间材料交接

结论：

- 适合作为 `research-discovery-workbench` 的新增强上游参考
- 也适合补 `08_Case_Deconstruction` 的全文阅读前研究准备层

### 2. academic-paper

最适合对接：

- `05_Writing`
- `02_Story`

主要价值：

- 把论文写作拆成 plan / full / outline / revision / abstract / format-convert 等模式
- 强调 style calibration、writing quality check 和章节级写作纪律
- 不主张“全自动替写”，而是 human-in-the-loop

结论：

- 很适合作为 `paper-authoring-workbench` 的新增上游参考
- 尤其适合补我们当前写作模块中“模式化切换”和“质量门”这层

### 3. academic-paper-reviewer

最适合对接：

- `08_Case_Deconstruction`
- `05_Writing`
- 投稿前自检链路

主要价值：

- 多视角 reviewer 框架
- methodology-focused review
- re-review 和 calibration 模式
- read-only reviewer 约束

结论：

- 不只是“帮你审稿”
- 更适合转化为我们内部的：
  - 单篇论文 critique 模板
  - 投稿前自检模板
  - 修回后再审模板

### 4. academic-pipeline

最适合对接：

- `research-discovery-workbench`
- `paper-authoring-workbench`
- 项目级半自动流程设计

主要价值：

- 把 `research -> write -> integrity -> review -> revise -> finalize` 明确成阶段机
- 强调 mandatory checkpoint
- 强调 integrity gate
- 强调 pipeline 只是调度，不直接做所有实质工作

结论：

- 它不应该直接替代我们的框架
- 但非常适合补我们自己的“流程级质量门”和“阶段切换规则”

## What We Should Absorb

当前最值得吸纳的不是全部实现细节，而是下面四类内容：

1. **阶段机**
   - research / write / integrity / review / revise / finalize
2. **质量门**
   - mandatory checkpoint
   - integrity gate
   - re-review
3. **中间产物意识**
   - 每一阶段都应产出可交接材料
4. **human-in-the-loop 约束**
   - AI 辅助，不替代研究判断

## Suggested Write-Back Targets

优先写回：

- `07_Scouting`
  - 研究发现链路与研究阶段输出物
- `08_Case_Deconstruction`
  - 单篇论文 critique / review 结构
- `05_Writing`
  - 写作质量门与 revision discipline
- `00_Governance`
  - 半自动流程的 checkpoint 规则

## Recommended Priority

对当前框架的帮助排序：

1. `academic-pipeline`
2. `deep-research`
3. `academic-paper`
4. `academic-paper-reviewer`

说明：

- 如果按“系统流程建设价值”，`academic-pipeline` 最重要
- 如果按“日常研究可直接复用”，`deep-research` 和 `academic-paper` 也很强

## Operational Notes

1. 这个仓库体量大，不适合原样搬入。
2. 当前最值得做的是提炼阶段机、质量门、输出物和 reviewer 结构。
3. 真正进入综合吸收层前，最好先做一个 shared packet 式本地 smoke test。
