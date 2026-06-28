# Skill 来源与流程吸纳登记表

这个文件用于回答两个长期问题：

1. 我们拿到的每个 skill，来自哪里
2. 我们是怎么把它吸纳进自己流程里的

目标不是单纯收藏 skill 名称，而是建立一份可追溯、可复用、可继续扩容的整合登记表。

---

## 登记规则

以后每新增一个外部 skill，至少记录以下字段：

- skill 名称
- 来源仓库 / 作者
- 来源链接
- 我们是怎么发现它的
- 当前本地状态
  - 已装
  - 已抓取关键文件
  - 已进入综合吸收目录
  - 仅发现未归档
- 对应哪条主流程或哪个模块
- 我们准备吸纳什么
  - 规则
  - 模板
  - 脚本
  - 检查清单
  - 任务链
- 当前是否已经完成 smoke test 或本地验证
- 下一步动作

---

## 当前登记

## A. 已直接可调用或已在本地技能目录确认的 skill

### 1. `nature-paper2ppt`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills` 体系中的 `nature-paper2ppt`
- 来源链接：
  - 本机已安装技能目录：`C:\Users\<username>\.codex\skills\nature-paper2ppt`
- 我们是怎么发现它的：
  - 在前一轮 Nature 系列外部 skill 侦察中发现，并确认它是当前机器上唯一已稳定可见的相关外部 skill
- 当前本地状态：
  - 已装
  - 已在本地技能目录确认
  - 已写入项目状态文件
- 对应主流程 / 模块：
  - `08_Case_Deconstruction`
  - 论文分享、组会汇报、journal club 输出链
- 我们准备吸纳什么：
  - 论文到汇报的叙事压缩路径
  - 关键图表驱动的展示组织方法
  - 从论文 PDF / 摘要 / 图注 / 笔记到真实 `.pptx` 的输出链
- 当前验证状态：
  - 已确认可作为当前可直接使用的外部 skill 代表项
- 下一步动作：
  - 后续把“论文 -> 汇报”链路更明确写回 `08_Case_Deconstruction` 与展示输出流程

---

## B. 已抓取关键文件并纳入项目参考层的 skill

### 2. `nature-figure`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-figure-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - `04_Visualization`
- 我们准备吸纳什么：
  - 投稿级图版规则
  - 多面板图组织方式
  - 字体、留白、图注、层级规范
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 拆解成 `04_Visualization` 的图版检查清单与模板规范

### 3. `nature-data`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-data-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - `01_Data`
  - `06_Standards`
- 我们准备吸纳什么：
  - data availability statement
  - repository / DOI / license / metadata 检查项
  - 数据交付规范
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 拆回 `06_Standards` 的数据与代码声明模板

### 4. `nature-polishing`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-polishing-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - `05_Writing`
- 我们准备吸纳什么：
  - 英文学术表达控制
  - 时态、语气、hedging、简洁化
  - Nature 风格句段收敛
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 拆回 `05_Writing` 的英文写作误区与风格适配层

### 5. `nature-citation`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-citation-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - `05_Writing`
  - `06_Standards`
- 我们准备吸纳什么：
  - 引文组织规范
  - 文献与图表引用一致性规则
  - citation/export 规范
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 拆回 `05_Writing` 与 `06_Standards`

### 6. `nature-response`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-response-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - 投稿修回阶段
  - `06_Standards`
- 我们准备吸纳什么：
  - rebuttal / response letter 结构
  - 逐条回应规范
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 在真正进入投稿修回轮时拆成正式模板

### 7. `nature-reader`

- 来源仓库 / 作者：
  - `Yuan1z0825/nature-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\nature-reader-SKILL.md`
- 我们是怎么发现它的：
  - Nature 系列外部 skill 定向侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 未确认本机已装
- 对应主流程 / 模块：
  - `08_Case_Deconstruction`
- 我们准备吸纳什么：
  - 全文阅读链路
  - 图表就近解释
  - 带锚点的 paper reader 结构
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 拆回全文级拆解模板

### 8. `deerflow-academic-paper-review`

- 来源仓库 / 作者：
  - `bytedance/deer-flow`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\deerflow-academic-paper-review-SKILL.md`
- 我们是怎么发现它的：
  - 第二轮外部学术 workflow skill 侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 已进入综合吸收目录
- 对应主流程 / 模块：
  - `07_Scouting`
  - `08_Case_Deconstruction`
  - `research-discovery-workbench`
- 我们准备吸纳什么：
  - 单篇论文结构化 critique
  - methodology / contribution / literature positioning 评审框架
- 当前验证状态：
  - 已进入 `research-discovery-workbench`
- 下一步动作：
  - 进一步拆成项目内的单篇论文评审模板

### 9. `scientific-schematics`

- 来源仓库 / 作者：
  - `K-Dense-AI/claude-scientific-skills`
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\scientific-agent-skills-scientific-schematics-SKILL.md`
- 我们是怎么发现它的：
  - 第二轮科学交流与绘图相关 skill 侦察
- 当前本地状态：
  - 已抓取关键规则文件
  - 已进入综合吸收目录
- 对应主流程 / 模块：
  - `04_Visualization`
  - `scientific-communication-studio`
- 我们准备吸纳什么：
  - 机制图
  - 流程图
  - 系统架构图
  - 示意图 QA 逻辑
- 当前验证状态：
  - 已进入 `scientific-communication-studio`
- 下一步动作：
  - 拆成 `04_Visualization` 的非统计型图示方法分支

### 10. `sciwrite`

- 来源仓库 / 作者：
  - 外部 academic writing skill 参考项
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\sciwrite-SKILL.md`
- 我们是怎么发现它的：
  - 写作类 skill 侦察
- 当前本地状态：
  - 已抓取关键规则文件
- 对应主流程 / 模块：
  - `05_Writing`
- 我们准备吸纳什么：
  - 写作改写与表达质量提升规则
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 与 `nature-polishing` 一并比较后再拆回

### 11. `RE-paper-writing`

- 来源仓库 / 作者：
  - 外部 paper writing 参考项
- 来源链接：
  - 项目内快照：`<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos\RE-paper-writing-README.md`
- 我们是怎么发现它的：
  - 写作类 skill 侦察
- 当前本地状态：
  - 已抓取关键说明文件
- 对应主流程 / 模块：
  - `05_Writing`
- 我们准备吸纳什么：
  - reverse outline
  - claim-support alignment
  - experiments-writing guidance
- 当前验证状态：
  - 参考层已建立
- 下一步动作：
  - 与 `paper-authoring-workbench` 现有内容并表

---

## C. 已进入综合吸收层的复合或上游 skill

### 12. `agent-research-skills`

- 来源仓库 / 作者：
  - `lingzhi227/agent-research-skills`
- 来源链接：
  - 本地归档：`<LOCAL_SKILLS_DIR>\agent-research-skills`
- 我们是怎么发现它的：
  - 第二轮 GitHub 外部 skill 搜索与归档
- 当前本地状态：
  - 已归档
  - 已进入综合吸收层
- 对应主流程 / 模块：
  - `research-discovery-workbench`
  - `paper-authoring-workbench`
  - `scientific-communication-studio`
- 我们已经吸纳了什么：
  - `literature-search`
  - `deep-research`
  - `literature-review`
  - `citation-management`
  - `paper-writing-section`
  - `paper-revision`
  - `rebuttal-writing`
  - `slide-generation`
  - `figure-generation`
- 当前验证状态：
  - 已进入综合吸收目录和 source digest
- 下一步动作：
  - 把 discovery 和 authoring 两条线进一步拆回正式模块

### 13. `paper-writing-skill`

- 来源仓库 / 作者：
  - `SNL-UCSB/paper-writing-skill`
- 来源链接：
  - 本地归档：`<LOCAL_SKILLS_DIR>\paper-writing-skill`
- 我们是怎么发现它的：
  - 第二轮写作类 skill 搜索与归档
- 当前本地状态：
  - 已归档
  - 已进入综合吸收层
- 对应主流程 / 模块：
  - `paper-authoring-workbench`
  - `05_Writing`
- 我们已经吸纳了什么：
  - full writing discipline
  - section-level drafting discipline
  - revision mindset
- 当前验证状态：
  - 已进入 authoring workbench
- 下一步动作：
  - 拆回项目内 section drafting 与 reviewer-facing writing 规则

### 14. `Research-Paper-Writing-Skills`

- 来源仓库 / 作者：
  - `Master-cai/Research-Paper-Writing-Skills`
- 来源链接：
  - 本地归档：`<LOCAL_SKILLS_DIR>\Research-Paper-Writing-Skills`
- 我们是怎么发现它的：
  - 第二轮写作类 skill 搜索与归档
- 当前本地状态：
  - 已归档
  - 已进入综合吸收层
- 对应主流程 / 模块：
  - `paper-authoring-workbench`
  - `05_Writing`
- 我们已经吸纳了什么：
  - reviewer-friendly rewriting
  - 结构清晰化
  - claim-support alignment
- 当前验证状态：
  - 已进入 authoring workbench
- 下一步动作：
  - 与项目写作卡合并整理

---

## D. 本轮新增、已确认存在、待正式吸收的新 skill

### 15. `academic-research-skills`

- 来源仓库 / 作者：
  - `Imbad0202/academic-research-skills`
- 来源链接：
  - GitHub：`https://github.com/Imbad0202/academic-research-skills`
- 我们是怎么发现它的：
  - 用户本轮点名提出后，按“新的 skill”重新搜索 GitHub 确认
- 当前本地状态：
  - 已发现
  - 已确认仓库存在
  - 已抓取关键文件到项目本地参考层
- 对应主流程 / 模块：
  - `07_Scouting`
  - `08_Case_Deconstruction`
  - `05_Writing`
  - 可进一步映射到 `research-discovery-workbench` 与 `paper-authoring-workbench`
- 我们准备吸纳什么：
  - `research -> write -> review -> revise -> finalize` 的完整 academic pipeline
  - `deep-research`
  - `academic-paper`
  - `academic-paper-reviewer`
  - `academic-pipeline`
- 当前验证状态：
  - 已完成本地参考层归档
  - 尚未做本地 smoke test
- 下一步动作：
  - 继续拆解 `README.md / SKILL.md / QUICKSTART.md`
  - 再判断拆回 discovery 还是 authoring 主线

### 16. `journal-adapt-writing-skill`

- 来源仓库 / 作者：
  - `WantongC/journal-adapt-writing-skill`
- 来源链接：
  - GitHub：`https://github.com/WantongC/journal-adapt-writing-skill`
- 我们是怎么发现它的：
  - 用户本轮点名提出后，按“新的 skill”重新搜索 GitHub 确认
- 当前本地状态：
  - 已发现
  - 已确认仓库存在
  - 已抓取关键文件到项目本地参考层
- 对应主流程 / 模块：
  - `05_Writing`
  - `06_Standards`
  - `paper-authoring-workbench`
- 我们准备吸纳什么：
  - 目标期刊定制适配写法
  - static skill + dynamic skill 的组合思路
  - section-by-section journal adaptation
  - 用目标期刊语料生成局部写作规则
- 当前验证状态：
  - 已完成本地参考层归档
  - 尚未做本地 smoke test
- 下一步动作：
  - 继续拆解 `README.md / skill/SKILL.md`
  - 评估如何并入 `05_Writing` 与 `06_Standards`

---

## 当前使用原则

1. 先记录来源，再谈吸收。
2. 先判断它补哪个模块，再决定是否升级成复合 skill。
3. 先抽规则、模板、脚本、检查清单，不原样照搬。
4. 经过 smoke test 或本地验证后，才算真正并入流程。
5. 每轮整合完成后，同步更新：
   - `CURRENT_STATE.md`
   - `DECISIONS.md`
   - `WORKLOG.md`

---

## E. External Execution System Candidate

### 17. `MediaCrawler`

- 来源仓库 / 作者：
  - `NanmiCoder/MediaCrawler`
- 来源链接：
  - GitHub：`https://github.com/NanmiCoder/MediaCrawler`
- 我们是怎么发现它的：
  - 用户明确指出 `07_Scouting` 需要接入的 GitHub 项目是 `NanmiCoder/MediaCrawler`
- 当前本地状态：
  - 已在线确认仓库存在与能力边界
  - 当前尚未抓取到项目本地参考层
- 对应主流程 / 模块：
  - `07_Scouting`
- 我们准备吸纳什么：
  - 多平台公开内容采集
  - 关键词搜索
  - creator watch
  - 评论 / 二级评论抓取
  - WebUI
  - 代理与登录态复用经验
- 当前验证状态：
  - 已完成在线仓库与 README 级能力确认
  - 尚未做本地归档与 smoke test
- 下一步动作：
  - 先把它定位为 `07_Scouting` 的社媒 / 平台公开内容 provider
  - 再拆关键词监测 / 评论 intelligence / creator watch / 平台案例队列四块落到本项目
