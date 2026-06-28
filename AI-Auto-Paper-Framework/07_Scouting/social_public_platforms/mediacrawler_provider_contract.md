# MediaCrawler Provider Contract

这个文件定义 `MediaCrawler` 接入 `07_Scouting/social_public_platforms` 时的最小约定。

## 角色边界

### `MediaCrawler` 负责

- 多平台公开内容抓取
- 关键词搜索
- 指定内容 ID 抓取
- 创作者主页抓取
- 评论与二级评论抓取
- 登录态缓存与代理运行

### 我们的框架负责

- 侦察任务定义
- watchlist 设计
- relevance triage
- 模块路由
- case candidate 管理
- skill / source 登记

## 推荐输入

每次任务至少明确：

- 平台
- 关键词或 creator
- 时间范围
- 抓取模式
  - search
  - detail
  - creator
  - comments
- 目标输出
  - trend
  - controversy
  - candidate case
  - creator tracking

## 推荐输出层次

### L1 原始抓取层

保留：

- 原始记录
- 原始评论
- 平台元数据

### L2 侦察整理层

转成：

- `watchlist_digest.md`
- `platform_signal_digest.md`
- `creator_watch_note.md`
- `comment_issue_map.md`
- `case_candidate_queue.md`

### L3 正式知识回填层

只有在人工筛选后，才回填到正式模块。

## 最小字段建议

每条侦察结果至少保留：

- 平台
- 抓取时间
- 关键词 / creator
- 内容链接或 ID
- 主题标签
- relevance 判断
- 建议回填模块
- 是否进入案例候选

## 不做的事

1. 不把平台原始 JSON 直接视为正式知识卡。
2. 不把平台热度直接当成研究重要性。
3. 不跳过人工筛选直接回填主框架。
