# Skill 融入主流程说明

这个文件用于把“外部 skill / MCP / Agent 探索”正式接入 `AI-Auto-Paper-Framework` 的主流程，而不是只停留在仓库收藏或聊天记录里。

## 目标

把外部能力探索转成三类正式产出：

1. 可回填到现有模块的规则、模板、脚本、检查清单
2. 可跨模块复用的复合 skill 路线
3. 可验证的测试任务与 smoke test

## 当前已确认的资产层

### 1. 项目内参考层

- `07_Scouting/external_skill_repos`
- `07_Scouting/external_skill_inventory.md`
- `07_Scouting/nature_skills_integration_note.md`

这一层用于保存：

- `SKILL.md`
- `README.md`
- 关键规则页
- 外部参考仓库快照

### 2. 综合吸收层

已确认存在：

- `<WORKSPACE_ROOT>\integrated_skills`
- `<LOCAL_SKILLS_DIR>`

这一层用于保存已经完成归类、吸收和测试的综合成果。

### 3. External Execution Layer

当前新增方向：

- `NanmiCoder/MediaCrawler`

这一层不只是保存单个 `SKILL.md`，而是承接外部执行能力，例如：

- 多平台公开内容抓取
- 登录态缓存
- 评论 / 二级评论采集
- 创作者主页监测
- WebUI 与代理能力

## 当前四条复合 skill 主线

### 1. `research-discovery-workbench`

优先服务：

- `07_Scouting`
- `01_Data`
- `08_Case_Deconstruction`

适合承接的任务：

- 论文发现
- 文献追踪
- 检索策略
- 阅读与结构化评审
- survey corpus 建设

### 2. `paper-authoring-workbench`

优先服务：

- `02_Story`
- `05_Writing`
- `06_Standards`

适合承接的任务：

- 研究故事整理
- 结构规划
- 段落起稿
- 成稿压缩与展开
- 修回与 rebuttal

### 3. `scientific-communication-studio`

优先服务：

- `04_Visualization`
- `05_Writing`

适合承接的任务：

- 论文转汇报
- slide blueprint
- 海报与信息图
- 机制图、流程图、概念图
- 投稿级图版表达

### 4. `research-productivity-toolchain`

优先服务：

- `01_Data`
- `03_Methods`
- `04_Visualization`

适合承接的任务：

- PDF / Office 工作流
- MATLAB / Python / GIS 执行链
- 可复现脚本
- 生产型表格与文档转换

## 正式融入流程

以后外部 skill 探索，统一按下面路径进入本项目：

### Step 1：先归档，不急着安装

先保存：

- `SKILL.md`
- `README.md`
- 关键脚本说明
- 代表性输入输出样例

落点优先放在：

- `07_Scouting/external_skill_repos`
- 或外部综合归档目录

### Step 2：先判断服务哪个模块

每个新发现都必须先回答：

- 它主要服务 `01_Data` 到 `08_Case_Deconstruction` 的哪个模块
- 它是单模块增强，还是跨模块任务链
- 它是规则型、模板型、脚本型，还是 orchestration 型能力

### Step 3：抽取可回填资产

不原样照搬外部 skill，优先抽取：

- 规则
- 模板
- 字段设计
- 操作顺序
- 检查清单
- 脚本入口
- 质量控制点

然后分别写回正式模块。

### Step 4：判断是否升级为复合 skill 路线

满足以下条件时，再从单点参考升级为复合 skill 路线：

- 同一任务跨两个及以上模块
- 已出现稳定输入输出结构
- 已有可复用操作顺序
- 已能定义人工复核点

### Step 5：做 smoke test

至少要有一轮可复现验证，优先形式：

- shared research packet
- 单论文测试包
- 小型 CSV / table / figure / outline 产出测试

如果没有测试通过，就只能算“参考资产”，不能算“已融入流程”。

### Step 6：回写长期状态文件

每次完成一轮有效整合，都要同步更新：

- `CURRENT_STATE.md`
- `DECISIONS.md`
- `WORKLOG.md`

## 模块映射规则

### `07_Scouting`

负责：

- 找新 skill / MCP / Agent 线索
- 做第一轮价值判断
- 决定回填去向
- 决定是否需要接入外部执行层进行持续抓取

输出至少包括：

- 值不值得吸收
- 补哪个模块
- 是否形成案例拆解
- 是否值得升级为复合 skill
- 是否值得升级为平台抓取任务 / creator watch / comment intelligence

### `07_Scouting` 接入 `MediaCrawler` 的额外规则

当侦察任务具有以下特征时，优先考虑接入 `MediaCrawler`：

- 来源于社交媒体或公开内容平台
- 需要关键词搜索
- 需要抓评论 / 二级评论
- 需要跟踪创作者主页
- 需要从平台内容中发现案例、争议点或公众反馈

### `01_Data`

优先吸收：

- 数据抓取与组织流程
- data availability 规范
- 数据交付字段
- record-level discovery 方法

### `02_Story`

优先吸收：

- 论文结构规划
- contribution framing
- reverse outline
- claim-evidence 对齐

### `03_Methods`

优先吸收：

- 预处理脚本套路
- 可复现分析流程
- 工具链桥接方式

### `04_Visualization`

优先吸收：

- 投稿级图版规则
- 机制图 / 流程图 / 示意图方法
- figure QA 清单

### `05_Writing`

优先吸收：

- polishing
- section drafting
- revision
- rebuttal
- reviewer-sensitive phrasing

### `06_Standards`

优先吸收：

- target journal format
- data / code availability
- citation/export 规范
- figure file requirements

### `08_Case_Deconstruction`

优先吸收：

- 全文阅读流程
- 结构化评审模板
- 图表就近解释
- 论文到知识回填链路

## 当前优先级

基于现有综合吸收结果，下一步优先顺序为：

1. 先强化 `research-discovery-workbench`
2. 再强化 `paper-authoring-workbench`
3. 然后补 `scientific-communication-studio`
4. 最后系统补 `research-productivity-toolchain`

原因：

- 前两条最直接服务当前框架的主干扩容
- 后两条更偏执行层和表达层，适合在主干更稳后继续加深

## 重要路径

- 项目主框架：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework`

- 项目内综合吸收目录：
  - `<WORKSPACE_ROOT>\integrated_skills`

- D 盘镜像：
  - `<LOCAL_SKILLS_DIR>`

- 外部 skill 参考库：
  - `<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\external_skill_repos`
