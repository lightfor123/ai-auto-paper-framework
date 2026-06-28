# 社媒与公开平台侦察层

这个目录是 `07_Scouting` 下专门为 `MediaCrawler` provider 预留的执行层分支。

定位：

- `07_Scouting` 继续负责侦察任务定义、筛选、回填和登记
- `social_public_platforms` 负责承接多平台公开内容采集结果
- `MediaCrawler` 作为这一层的抓取执行 provider

## 当前子结构

- `platform_watchlists/`
- `creator_watchlists/`
- `comment_issue_maps/`
- `case_candidate_queue/`
- `mediacrawler_provider_contract.md`
- `xiaohongshu_execution_bridge.md`

## 使用顺序

建议按下面顺序工作：

1. 在 `platform_watchlists/` 定义关键词与平台范围
2. 在 `creator_watchlists/` 定义要跟踪的创作者 / 机构
3. 用 `MediaCrawler` 抓回原始内容与评论
4. 在 `comment_issue_maps/` 提炼争议点、误解点和公众反馈
5. 在 `case_candidate_queue/` 把值得继续跟的内容推进成案例候选
6. 最后再判断是否回填到：
   - `01_Data`
   - `02_Story`
   - `04_Visualization`
   - `08_Case_Deconstruction`

## 第一批试运行焦点

第一批只聚焦：

- 小红书

核心主题是：

- `Codex`
- `Claude Code`
- 它们在科研文献阅读、文章写作、图表绘制、PPT 制作等方面的应用分享与最新动向

已建立的首批真实条目：

- `platform_watchlists/xiaohongshu_codex_claude_code_research_workflows_watchlist.md`
- `creator_watchlists/xiaohongshu_codex_claude_code_creator_watch_seed.md`

并且当前已经有真实可用的执行池：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool`

这意味着本目录现在不只是写 watchlist，而是已经可以桥接到：

- 五账号网页端账号池
- Edge 独立 profile
- `MediaCrawler` 复用现有 `rednote.com` 页面
- 单账号、低速、搜索优先的实际抓取流程

具体桥接说明见：

- `xiaohongshu_execution_bridge.md`

## 核心原则

1. 先抓公开线索，再做人审筛选。
2. 平台原始内容不直接进入正式知识层。
3. 评论与二级评论是高价值信息，不只看正文。
4. 每条线索都要回答“补哪个模块”。
5. `MediaCrawler` 是 provider，不是主框架替代品。
6. 当前优先目标不是抓得多，而是把“小红书搜索 -> 候选筛选 -> comment issue / case queue”这条链跑稳。
