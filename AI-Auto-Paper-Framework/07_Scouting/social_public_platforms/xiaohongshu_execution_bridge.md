# 小红书执行桥接说明

这份文件用于把 `07_Scouting` 里的 watchlist / creator watch / case queue，桥接到已经打通的 `MediaCrawler` 小红书账号池执行层。

## 1. 当前执行基础

当前真实执行环境不在主框架仓库内部，而在：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool`

相关运行手册：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\RUNBOOK_2026-05-17.md`

当前已确认：

- 已有 5 个可用网页端小红书账号
- 每个账号绑定独立 Edge profile
- 每个账号绑定独立 CDP 端口
- `MediaCrawler` 已能复用已登录 `rednote.com` 页面执行搜索
- 当前最稳模式是：单账号、低速、搜索优先、评论关闭

## 2. 五账号池映射

当前固定映射为：

| 账号 | CDP 端口 | 浏览器 profile |
|---|---:|---|
| xhs01 | 9222 | `browser_profiles/xhs01` |
| xhs02 | 9223 | `browser_profiles/xhs02` |
| xhs03 | 9224 | `browser_profiles/xhs03` |
| xhs04 | 9225 | `browser_profiles/xhs04` |
| xhs05 | 9226 | `browser_profiles/xhs05` |

配置来源：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\accounts.json`

## 3. 主框架与执行池的分工

### 主框架 `AI-Auto-Paper-Framework`

负责：

- 定义 watchlist
- 定义 creator watch
- 决定本轮追什么主题
- 规定哪些结果值得进入 `comment_issue_maps`
- 规定哪些结果值得进入 `case_candidate_queue`
- 决定后续回填到哪个正式模块

### 执行池 `xhs_multi_account_lab\mediacrawler_pool`

负责：

- 账号保活
- 网页端登录态维护
- CDP 复用
- 单账号安全抓取
- 输出原始 jsonl 结果
- 按账号分目录存储

一句话：

> 主框架负责“要抓什么、抓完怎么用”；执行池负责“怎样稳地抓回来”。

## 4. 当前推荐运行策略

基于现有 runbook，第一阶段统一按下面规则执行：

- 一次只用 1 个账号
- 一次只跑 1 个关键词或少量关键词
- 先跑 `search`
- 评论：关
- 子评论：关
- 并发：1
- sleep：3

不建议当前就做：

- 五账号同时跑
- 高频连跑
- 大量评论深抓

## 5. `07_Scouting` 到执行池的映射方式

### Step 1：主题定义

当前第一批主题文件：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\social_public_platforms\platform_watchlists\xiaohongshu_codex_claude_code_research_workflows_watchlist.md`

当前第一批 creator seed：

- `<PROJECT_ROOT>/AI-Auto-Paper-Framework\07_Scouting\social_public_platforms\creator_watchlists\xiaohongshu_codex_claude_code_creator_watch_seed.md`

这里定义：

- 平台范围
- 主题范围
- 核心关键词
- 组合关键词
- 排除词
- 优先保留标准

### Step 2：执行任务

执行层基于上述 watchlist，把关键词转换为单账号搜索任务。

当前核心运行入口：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\run_single_account.py`
- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\scripts\Start-MediaCrawlerSafeTest.ps1`

### Step 3：原始输出

输出按账号写入：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs01`
- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs02`
- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs03`
- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs04`
- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs05`

已确认的成功示例：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool\outputs\xhs01\xhs\jsonl\search_contents_2026-05-17.jsonl`

### Step 4：人工筛选与结构化沉淀

抓回来的原始结果不直接进正式知识层，而是按下面路径推进：

1. 从原始结果里筛出高价值帖子
2. 把稳定输出相关主题的账号推进到 `creator_watchlists`
3. 把评论区常见问题、误解、需求点推进到 `comment_issue_maps`
4. 把值得持续跟踪和复拆的内容推进到 `case_candidate_queue`
5. 最后决定是否回填到：
   - `05_Writing`
   - `04_Visualization`
   - `08_Case_Deconstruction`
   - `07_Scouting`

## 6. 当前第一批主题的回填方向

当前主题是：

- `Codex / Claude Code` 在科研文献阅读、文章写作、图表绘制、PPT 制作等方面的应用分享与最新动向

建议回填方向：

### 文献阅读

- 回填 `07_Scouting`
- 回填 `08_Case_Deconstruction`

### 文章写作

- 回填 `05_Writing`
- 必要时联动 `06_Standards`

### 图表绘制

- 回填 `04_Visualization`

### PPT 制作

- 回填 `08_Case_Deconstruction`
- 必要时联动 `scientific-communication-studio`

### 新 workflow / skill / MCP / agent 组合

- 回填 `07_Scouting`
- 必要时进入 `skill_source_and_integration_registry.md`

## 7. 当前阶段的成功标准

第一阶段不追求“大规模抓取”，只追求三件事：

1. 小红书关键词搜索链路持续稳定
2. 能把抓取结果稳定转成人可筛的候选集
3. 能把候选集继续推进到 `creator watch / comment issue / case candidate` 三层

## 8. 下一步

当前完成后续动作应按这个顺序推进：

1. 把第一批 watchlist 具体拆成关键词任务清单
2. 跑第一代人工任务，验证输出质量
3. 建立首批真实 `comment_issue_map`
4. 建立首批真实 `case_candidate_queue`
5. 再考虑是否补 creator 级独立长期 watch 条目
