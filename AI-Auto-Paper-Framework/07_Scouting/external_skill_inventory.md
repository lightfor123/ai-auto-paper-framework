# External Skill Inventory

## Purpose

记录已检索和已抓取到本项目中的外部 skill 参考资产，并标注它们对当前框架的帮助位置。

## GitHub Access Note

当前机器访问 GitHub 时应优先走代理：

- `HTTP_PROXY=http://127.0.0.1:7890`
- `HTTPS_PROXY=http://127.0.0.1:7890`
- `ALL_PROXY=http://127.0.0.1:7890`

在当前环境下：

- `GitHub API` 和 `raw.githubusercontent.com` 通过代理可稳定访问
- `git clone` 整仓下载仍可能因为 SSL 读流中断失败

因此当前推荐策略是：

1. 先通过 GitHub API 查看仓库结构
2. 再按需抓取 `README.md`、`SKILL.md` 和关键说明文件
3. 后续真正需要完整仓库时，再单独重试整仓下载

## Downloaded Local References

这些文件已下载到：

- [external_skill_repos](</<WORKSPACE_ROOT>/AI-Auto-Paper-Framework/07_Scouting/external_skill_repos>)

### A. Nature Skills

- `nature-figure-SKILL.md`
- `nature-data-SKILL.md`
- `nature-polishing-SKILL.md`
- `nature-citation-SKILL.md`
- `nature-response-SKILL.md`
- `nature-reader-SKILL.md`

对应框架模块：

- `nature-figure` -> `04_Visualization`
- `nature-data` -> `01_Data / 06_Standards`
- `nature-polishing` -> `05_Writing`
- `nature-citation` -> `05_Writing / 06_Standards`
- `nature-reader` -> `08_Case_Deconstruction`
- `nature-response` -> 投稿修回阶段

### B. Writing and Review

- `sciwrite-SKILL.md`
- `deerflow-academic-paper-review-SKILL.md`
- `RE-paper-writing-README.md`

对应框架模块：

- `sciwrite` -> `05_Writing`
- `academic-paper-review` -> `08_Case_Deconstruction / 07_Scouting`
- `RE-paper-writing` -> `05_Writing`

### C. Scientific Diagram Support

- `scientific-agent-skills-scientific-schematics-SKILL.md`

对应框架模块：

- `04_Visualization`

说明：

- 这类 skill 不直接替代我们的统计绘图模板
- 但对“机制图、流程图、架构图、示意图”很有补充价值

### D. Newly Added Research Workflow Skills

- `Imbad0202-academic-research-skills-README.md`
- `Imbad0202-academic-research-skills-QUICKSTART.md`
- `Imbad0202-academic-research-skills-deep-research-SKILL.md`
- `Imbad0202-academic-research-skills-academic-paper-SKILL.md`
- `Imbad0202-academic-research-skills-academic-paper-reviewer-SKILL.md`
- `Imbad0202-academic-research-skills-academic-pipeline-SKILL.md`
- `WantongC-journal-adapt-writing-skill-README.md`
- `WantongC-journal-adapt-writing-skill-SKILL.md`
- `WantongC-journal-adapt-writing-skill-ARCHITECTURE.md`
- `WantongC-journal-adapt-writing-skill-MODULES.md`

对应框架模块：

- `academic-research-skills/deep-research` -> `07_Scouting / 08_Case_Deconstruction`
- `academic-research-skills/academic-paper` -> `05_Writing / 02_Story`
- `academic-research-skills/academic-paper-reviewer` -> `08_Case_Deconstruction / 投稿前自检`
- `academic-research-skills/academic-pipeline` -> 流程级 orchestration / checkpoint / integrity gate
- `journal-adapt-writing-skill` -> `05_Writing / 06_Standards`

说明：

- `academic-research-skills` 更像流程级研究与写作套件
- `journal-adapt-writing-skill` 更像“目标期刊动态适配层”
- 两者都不应原样照搬，而应拆成规则、阶段、模板与检查点回填

### E. External Execution Expansion Direction

- `NanmiCoder/MediaCrawler`

对应框架模块：

- `07_Scouting`

预期帮助位置：

- 多平台公开内容采集
- 关键词监测
- 创作者主页跟踪
- 评论与二级评论抽取
- 平台案例与舆情线索发现

说明：

- `MediaCrawler` 不是通用研究框架
- 它更像 `07_Scouting` 的社媒 / 平台公开内容采集执行层
- 因此它的吸收方式应是“provider / adapter 并入”，不是“整体替代”

## High-Value Conclusions

### 1. 对当前框架最有增益的新增候选

按现阶段帮助排序：

1. `nature-figure`
2. `nature-data`
3. `nature-reader`
4. `nature-polishing`
5. `nature-citation`
6. `academic-paper-review`
7. `scientific-schematics`

### 2. 新发现

相比前一轮，这次有两个新增重点：

- `nature-reader`
  - 很适合接到 `08_Case_Deconstruction`
  - 它不是摘要，而是“全文双语、图表就近、带锚点”的 paper reader

- `scientific-schematics`
  - 很适合补我们的绘图模块中“论文机制图 / 流程图 / 系统架构图”的空缺

### 3. 当前不建议的做法

- 不建议继续执着整仓 `git clone`
- 不建议把所有外部 skill 都当成“立即安装项”
- 不建议把外部 skill 原封不动搬进框架

更合理的方式是：

- 先本地保存关键规则文件
- 再把有价值的方法、模板、规范回填到正式模块

## Next Integration Targets

最值得下一步吸收的方向：

1. 从 `nature-figure` 提炼投稿级图版规范，补入 `04_Visualization`
2. 从 `nature-data` 提炼数据交付与 data availability 规范，补入 `06_Standards`
3. 从 `nature-reader` 提炼全文阅读与拆解链路，补入 `08_Case_Deconstruction`
4. 从 `scientific-schematics` 提炼示意图与流程图方法，补入 `04_Visualization`
5. 从 `academic-research-skills` 提炼 research / integrity / review / revise 的阶段机与质量门
6. 从 `journal-adapt-writing-skill` 提炼动态换刊适配、优先级系统与 revision log 流程
7. 从 `MediaCrawler` 提炼关键词监测、creator watch、评论 intelligence 和平台案例候选收集，扩充 `07_Scouting`
