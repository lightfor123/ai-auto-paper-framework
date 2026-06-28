# MediaCrawler Integration Note for `07_Scouting`

## Purpose

记录把 `07_Scouting` 侦察模块接入 `NanmiCoder/MediaCrawler` 的目标、当前判断和能力扩展方向。

仓库地址：

- `https://github.com/NanmiCoder/MediaCrawler`

## Why MediaCrawler Fits `07_Scouting`

`MediaCrawler` 不是通用学术 research harness，而是一个面向多平台公开内容抓取的社媒 / 内容平台采集工具。  
它最适合补 `07_Scouting` 当前较弱的一段：

- 学术社交媒体
- 平台内容趋势
- 创作者 / 机构主页动态
- 关键词舆情和平台讨论
- 评论区反馈与二级评论

当前仓库公开支持的平台包括：

- 小红书
- 抖音
- 快手
- B站
- 微博
- 百度贴吧
- 知乎

它支持的关键抓取方式包括：

- 关键词搜索
- 指定帖子 / 内容 ID 抓取
- 创作者主页
- 评论与二级评论
- 登录态缓存
- IP 代理池
- 评论词云
- WebUI

## Correct Positioning Inside Our Framework

`MediaCrawler` 适合并入 `07_Scouting`，但**只能作为一个 provider / adapter 分支**，不能替代整个框架。

正确定位应是：

- 我们的框架继续负责：
  - 侦察任务定义
  - watchlist
  - relevance triage
  - module routing
  - skill registry
  - case deconstruction 建议
- `MediaCrawler` 负责：
  - 多平台公开内容抓取
  - 登录态复用
  - 社媒平台页面与评论采集

也就是说：

> `MediaCrawler` 是 `07_Scouting` 的“社媒与平台公开内容采集执行层”，不是整个侦察系统本体。

## What `07_Scouting` Should Gain After Integration

接入 `MediaCrawler` 后，`07_Scouting` 应从“静态监测渠道列表”升级为更可执行的公开内容侦察模块。

建议新增 5 个能力面：

### 1. Platform Signal Collection

新增来源：

- 小红书研究笔记 / 关键词
- 抖音相关视频 / 评论
- B站讲解视频 / 评论区
- 微博热点讨论
- 贴吧帖子与回复
- 知乎问答 / 专栏 / 评论

### 2. Topic Watchlist Monitoring

围绕主题关键词建立 watchlist，例如：

- 城市更新
- 韧性城市
- 热岛
- 碳中和
- 遥感
- 空间计量
- 智慧城市
- 城市治理

然后通过 `MediaCrawler` 周期性抓：

- 新帖子
- 新讨论
- 高互动内容
- 评论区争议点

### 3. Creator / Institution Tracking

可跟踪：

- 特定创作者
- 实验室 / 研究机构账号
- 政策解读账号
- 数据可视化创作者
- 行业知识型账号

让 `07_Scouting` 不只看关键词，还能看“谁在持续产出相关内容”。

### 4. Comment-Level Intelligence

评论和二级评论对侦察特别有价值，可用于抽取：

- 常见问题
- 公众误解
- 高频争议点
- 平台真实反馈
- 潜在案例线索

这部分可以回填到：

- `02_Story`
- `07_Scouting`
- `08_Case_Deconstruction`

### 5. Public Discourse to Research Routing

`MediaCrawler` 抓回来的内容不能只留在 JSON / CSV 里，而应进入我们的主流程判断：

- 这是不是一个新议题线索
- 这是不是一个值得拆的案例
- 这是不是一个新数据源入口
- 这是不是一个图表 / 叙事灵感来源

## Suggested Integration Shape

### A. As a `07_Scouting` provider branch

最推荐的形态是：

- `07_Scouting` 保持主控
- `MediaCrawler` 作为 `social_public_platforms` 方向的执行 provider

建议抽象成一条独立分支，而不是把所有侦察逻辑写死在 `MediaCrawler` 里。

### B. Suggested task families

优先落地的侦察任务：

1. 学术 / 方法关键词平台监测
2. 目标议题舆情与讨论监测
3. 指定创作者 / 机构主页监测
4. 评论区问题抽取
5. 平台案例候选收集

### C. Suggested outputs

`MediaCrawler` 输出不应直接等于最终产出。建议在 `07_Scouting` 层转换为：

- `watchlist_digest.md`
- `platform_signal_digest.md`
- `creator_watch_note.md`
- `comment_issue_map.md`
- `case_candidate_queue.md`

## What We Should Absorb from MediaCrawler

当前最值得吸纳的不是所有平台实现细节，而是下面几类能力：

1. **多平台统一入口**
2. **关键词 / detail / creator 采集模式**
3. **登录态缓存**
4. **评论与二级评论抓取**
5. **WebUI**
6. **代理池与稳定运行经验**

## What Not to Do

1. 不要把 `07_Scouting` 整体改写成“社媒爬虫模块”。
2. 不要把 `MediaCrawler` 当成通用研究框架替代品。
3. 不要跳过抓取后的 relevance 筛选和模块路由。
4. 不要让平台原始抓取结果直接污染正式知识层。

## Priority

整合顺序建议：

1. 先吸收 **关键词监测**
2. 再吸收 **评论 / 二级评论**
3. 再吸收 **创作者主页监测**
4. 最后补 **WebUI / 代理池 / 运行稳定性**

## Immediate Write-Back Targets

这次整合后，优先写回：

- `07_Scouting/README.md`
- `07_Scouting/skill_integration_workflow.md`
- `07_Scouting/skill_source_and_integration_registry.md`
- `CURRENT_STATE.md`
- `DECISIONS.md`
- `WORKLOG.md`
