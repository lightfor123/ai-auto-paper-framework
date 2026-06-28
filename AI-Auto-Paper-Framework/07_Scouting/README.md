# 新消息获取模块

这个模块用于持续跟踪“最新数据、最新论文、最新方法、最新话题”。
它也负责承接外部 `skill / MCP / Agent` 探索，并决定这些资产应如何回填到主框架。

## 建议监测对象

- 新发表论文
- 新发布数据库
- 新政策文件
- 新方法教程与代码库
- 新的 `skill / MCP / Agent` 仓库与规则文件
- 学术社交媒体讨论
- 目标期刊最新选题偏好

## 建议渠道

- Google Scholar alerts
- 期刊官网 latest articles
- arXiv、SSRN、Research Square 等预印本平台
- GitHub 与代码仓库
- 本地 skill archive 与 `<LOCAL_SKILLS_DIR>`
- 科研社交媒体
- 会议官网与 workshop 页面
- 媒体与平台抓取工具，例如后续可接入社交媒体爬取流程

## 当前结构补充

除外部 skill 侦察外，`07_Scouting` 现在新增了一条公开平台侦察分支：

- `social_public_platforms/`

这一层用于承接 `MediaCrawler` provider，当前已建立：

- `social_public_platforms/platform_watchlists/`
- `social_public_platforms/creator_watchlists/`
- `social_public_platforms/comment_issue_maps/`
- `social_public_platforms/case_candidate_queue/`
- `social_public_platforms/mediacrawler_provider_contract.md`
- `social_public_platforms/xiaohongshu_execution_bridge.md`

## 建议监测维度

- 主题关键词
- 学科关键词
- 方法关键词
- 数据关键词
- 目标期刊
- 目标作者团队

## 模块输出

这个模块理想上不只是“看到新消息”，还要输出：

- 值不值得跟
- 跟哪个现有专题有关
- 应该补到哪个模块
- 是否形成新的案例拆解
- 是否值得归档为外部 skill 参考资产
- 是否应该升级为复合 skill 或 testbench 任务

## 与 skill 融合的职责

这个模块对外部 skill 的职责不是“越多越好”，而是：

1. 找线索
2. 做第一轮价值判断
3. 决定回填到哪个正式模块
4. 决定是否升级为复合 skill 路线
5. 把有效整合结果写回项目文件

## 与 MediaCrawler 融合的方向

`07_Scouting` 现在不再只是“预留后续可接入”，而是已经有一条基本打通的小红书执行链：

- 五个网页端账号已固化到独立 Edge profile
- `MediaCrawler` 已能通过 CDP 复用现有 `rednote.com` 登录页面
- 当前推荐模式是单账号、低速、搜索优先

对应外部执行池位于：

- `<WORKSPACE_ROOT>\xhs_multi_account_lab\mediacrawler_pool`

当前重点扩展：

1. 平台关键词监测
2. 创作者 / 机构主页跟踪
3. 评论与二级评论抽取
4. 平台舆情与话题 watchlist
5. 抓取结果向案例队列和模块路由回填

这意味着 `07_Scouting` 已经开始从“静态侦察模块”升级为“带公开平台采集执行层的侦察子系统”。

相关说明见：

- `07_Scouting/skill_integration_workflow.md`
- `07_Scouting/skill_source_and_integration_registry.md`
- `07_Scouting/mediacrawler_integration_note.md`
- `07_Scouting/social_public_platforms/README.md`
- `07_Scouting/social_public_platforms/xiaohongshu_execution_bridge.md`
