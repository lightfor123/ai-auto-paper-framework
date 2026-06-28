# Journal Adapt Writing Skill Integration Note

## Purpose

记录 `WantongC/journal-adapt-writing-skill` 对本项目框架的帮助位置、当前本地状态和后续吸纳顺序。

## Current Check Result

截至 `2026-05-17`，当前已完成：

- GitHub 在线确认
- 仓库浅克隆到临时目录
- 关键文件抓取到项目内参考层

当前已保存到：

- `07_Scouting/external_skill_repos/WantongC-journal-adapt-writing-skill-README.md`
- `07_Scouting/external_skill_repos/WantongC-journal-adapt-writing-skill-SKILL.md`
- `07_Scouting/external_skill_repos/WantongC-journal-adapt-writing-skill-ARCHITECTURE.md`
- `07_Scouting/external_skill_repos/WantongC-journal-adapt-writing-skill-MODULES.md`

说明：

- 当前已经进入项目内参考层
- 尚未进入 `integrated_skills` 的综合吸收层
- 尚未做本地 smoke test

## Relevance to Our Framework

### 1. Dynamic journal adaptation

最适合对接：

- `05_Writing`
- `06_Standards`

主要价值：

- 它不是只给一个静态写作模板
- 而是先用 static base skill，再为“一个稿件 + 一个目标期刊”生成 dynamic writing skill
- 强调 section-by-section 改写，而不是整篇直接重写

结论：

- 这正好补我们当前“已有大量静态写作卡，但缺按目标期刊动态收束”的空缺

### 2. Priority system

最适合对接：

- `05_Writing`
- `06_Standards`

主要价值：

- P1：硬保留技术内容
- P2：目标期刊语料
- P3：领域高质量或实验室示例
- P4：静态基础写作 skill
- P5：清理 AI 味表达

结论：

- 这套优先级框架非常适合直接写回我们自己的写作适配流程

### 3. Corpus-driven style extraction

最适合对接：

- `06_Standards`
- `08_Case_Deconstruction`

主要价值：

- 不只看 author guide
- 还要求从目标期刊真实论文语料里抽 introduction logic、contribution framing、method exposition、discussion scope
- 输出 paper style cards 和 journal style profile

结论：

- 这可以把我们现在的“目标期刊模板卡”推进到“期刊真实写法画像”

### 4. Human gate before revision

最适合对接：

- `05_Writing`

主要价值：

- 先生成 `dynamic_writing_skill.md`
- 必须人工确认后才进入 section revision
- 防止 AI 在未确认规则时直接大改

结论：

- 这很适合补我们的写作模块和 revision discipline

## What We Should Absorb

当前最值得吸纳的是下面几层：

1. **静态 skill + 动态 skill** 的双层写法
2. **目标期刊语料驱动** 的 style profile
3. **Priority 1-5** 的改写优先级系统
4. **section diagnosis -> revision -> revision log** 的三步改写流程
5. **先确认 dynamic skill 再改正文** 的 human gate

## Suggested Write-Back Targets

优先写回：

- `05_Writing/style_adaptation/`
  - 动态换刊适配流程
  - section-level revision discipline
- `05_Writing/submission_materials/`
  - revision log 思路
- `06_Standards/`
  - 目标期刊 style profile 与语料画像
- `08_Case_Deconstruction/`
  - 从全文论文中抽 journal style card 的方法

## Recommended Priority

对当前框架的帮助排序：

1. Priority system
2. Dynamic writing skill generation
3. Section diagnosis / revision / revision log
4. Corpus-driven journal style profile

说明：

- 它和我们当前框架的贴合度非常高
- 尤其适合补 `05_Writing` 与 `06_Standards` 之间还没完全打通的那一层

## Operational Notes

1. 这个 skill 很适合和我们已有的静态写作卡并存，而不是替代它们。
2. 当前建议把它定义为“换刊适配层”而不是“基础写作层”。
3. 真正吸收到综合 skill 前，建议先挑一个目标期刊做小样测试。
