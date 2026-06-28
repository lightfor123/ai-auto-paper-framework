# AI 自动论文框架

**一个持续成长的学术研究知识基础设施——不是又一个 AI skill。**

[English](README.md) | 中文

> 市面上的 AI 学术 skill 越来越多：有的润色句子，有的格式化引用，有的生成提纲。单独来看各有用处，但它们彼此孤立，无法积累知识，也无法互相配合。
>
> 这个框架，是那些 skill 插进来的根系。

---

## 核心思路

大多数 AI 研究工具是*叶子*——孤立、无状态、功能单一。这个框架是*根系*：

- 它**吸纳外部 skill**（而不是与它们竞争）
- 它**从论文中学习**，通过系统性拆解提炼模式
- 它**监测领域动向**，从社交媒体和预印本中捕捉信号
- 所有学到的内容持续积累进结构化、可追溯、AI 可调用的知识库

效果复利。每拆解一篇论文，下一篇就更容易写。每整合一个 skill，共享知识底座就更强。

---

## 三个独特的输入通道

### 🔌 外部 Skill 整合
```
07_Scouting/external_skill_repos/
```
市面上的 AI 学术 skill 在快速涌现——这个框架不是取代它们，而是**吸纳它们**。新 skill 经过烟测、模块映射后成为可调用组件：

| Skill | 来源 | 整合状态 |
|-------|------|---------|
| `nature-figure` | GitHub | 参考资产 |
| `nature-polishing` | GitHub | 参考资产 |
| `nature-citation` | GitHub | 已映射 → 05_Writing |
| `nature-response` | GitHub | 已映射 → 05_Writing |
| `academic-research-skills` | Imbad0202/GitHub | 评估中 |
| `journal-adapt-writing-skill` | WantongC/GitHub | 评估中 |

**skill 生态越繁荣，这个框架越强大。**

---

### 📄 论文拆解流水线
```
08_Case_Deconstruction/ + journal_access_lab/
```
论文是领域知识密度最高的来源。这个框架系统性地把论文知识提炼出来：

```
论文 HTML/PDF
    ↓
数据优先包  ← 用了哪些数据集？变量如何构建？
    ↓
故事模式   ← 问题如何框定？研究缺口逻辑是什么？
    ↓
方法卡片   ← 用了什么方法、为什么、稳健性检验怎么做？
    ↓
图表模式   ← 什么图类型、证明什么、样式怎么配？
    ↓
表达库     ← 这本期刊怎么写这类结果？
    ↓
回填 → 01_Data / 02_Story / 03_Methods / 04_Visualization / 05_Writing
```

**当前规模（城市研究示例）：**
- 500 篇论文完成图片提取（3800+ 高清图已索引）
- 60 篇论文完整获取（A1 优先集）
- 15 篇 Gold 精炼拆解，全链路可追溯
- 45 篇标准化数据优先包
- 覆盖 25 本期刊（Nature Cities → 区域期刊）

---

### 📡 社交媒体与趋势情报
```
07_Scouting/social_public_platforms/
```
研究趋势往往在登上期刊之前就已经在社交平台上涌现。本模块监测：

- **创作者观察名单** —— 持续分享前沿成果的研究者
- **平台观察名单** —— 领域洞察汇聚的频道
- **案例候选队列** —— 来自社交信号、值得拆解的论文
- **评论/议题映射** —— 识别领域尚未解决的方法论争议

这些信号持续喂给 `08_Case_Deconstruction/` 流水线，保持拆解队列的时效性。

---

## 框架架构

```
AI-Auto-Paper-Framework/
├── 00_Governance/       项目定位 · 路线图 · 可交互仪表盘
├── 01_Data/             数据源卡片 · 变量构建 · 可靠性评级
├── 02_Story/            问题框定 · 缺口逻辑 · 机制链 · 贡献模板
├── 03_Methods/          20+ 方法卡片（DID · 空间杜宾 · GWR · PSM · PCA · LDA……）
├── 04_Visualization/    图表类型索引 · R/Python 代码模板 · 500 篇论文图库
├── 05_Writing/          四层写作模板 · 句型库 · 期刊专属风格指南
├── 06_Standards/        25 本期刊模板，含投稿核查清单
├── 07_Scouting/         外部 skill 注册表 · 社交平台监控
├── 08_Case_Deconstruction/  论文数据包 · 模式矩阵 · Gold 精炼集
├── 09_Templates/        标准化录入表单
└── 10_Troubleshooting/  已知问题与解决方案

journal_access_lab/      论文自动获取
├── scripts/             60+ Node.js & PowerShell 脚本（基于 Edge CDP）
└── inventories/         2018–2026 文章元数据（25 本期刊 × 9 年）
```

---

## 这不是一个 Skill——这是一个框架

| | 普通 AI Skill | 这个框架 |
|---|---|---|
| **覆盖范围** | 单一任务（润色/引用/提纲） | 完整研究生命周期 |
| **记忆** | 无状态，每次从零开始 | 持久、持续增长的知识库 |
| **学习** | 固定于训练时 | 每拆解一篇论文都在扩充 |
| **对外部 skill** | 竞争关系 | 吸纳并整合 |
| **领域** | 通常是通用目的 | 针对特定领域结构化，然后可替换 |
| **可追溯性** | 无 | 每条洞察都能追溯到来源论文 |
| **规模设计** | 单次交互 | 设计支持 200+ 篇论文、25+ 本期刊 |

---

## 领域适配性

城市研究内容只是**示例脚手架**，不是约束。框架为替换而设计：

1. **替换 `06_Standards/`** — 换成你的目标期刊
2. **替换 `08_Case_Deconstruction/` 数据包** — 换成你领域的论文
3. **替换 `01_Data/` 数据源卡片** — 换成你学科的数据集
4. **替换 `07_Scouting/` 观察名单** — 换成相关研究者和平台
5. **保留 `02_Story/`、`03_Methods/`、`05_Writing/`** — 这些基本上是跨领域通用的

可以无缝适配的领域：生态学、经济学、公共卫生、材料科学、计算社会科学、气候科学、城乡规划。

---

## 安装与配置

```bash
git clone https://github.com/lightfor123/ai-auto-paper-framework.git
cd ai-auto-paper-framework
```

**知识模块**（`AI-Auto-Paper-Framework/`）：无需配置，直接浏览和使用 Markdown 模板。

**论文获取脚本**（`journal_access_lab/`）：
```bash
# 配置本地论文存储路径
cp journal_access_lab/config.local.example.json journal_access_lab/config.local.json
# 编辑 config.local.json，设置 "paperLibraryPath"

# 或使用环境变量
export PAPER_LIBRARY_PATH=/path/to/your/paper/library
```

脚本使用 Node.js 内置模块，大多数操作无需 `npm install`。基于 Edge CDP 的脚本需要 Microsoft Edge。

---

## 当前状态（城市研究示例）

| 模块 | 状态 |
|------|------|
| 框架架构（10 个模块） | ✅ 完成 |
| 图库——500 篇论文 | ✅ 3824 张图已索引 |
| A1 论文获取——60 篇 | ✅ HTML 100% |
| Gold 精炼拆解 | ✅ 15 篇，全链路可追溯 |
| 标准化数据优先包 | ✅ 45 篇 |
| 写作模块（4 层） | ✅ 完成 |
| 期刊规范（25 本） | ✅ 完成 |
| 方法卡片（20+ 种） | ✅ 完成 |
| 框架可视化仪表盘 | ✅ 上线 |
| A2 论文扩充 | 🔄 进行中 |
| 模式矩阵扩充 | 🔄 进行中 |

---

## License

MIT — 随意使用、fork、适配到你的领域。
