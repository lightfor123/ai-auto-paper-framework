# 目标期刊城市研究抓取测试（2026-05-13）

## 本轮目标

针对以下 3 个目标期刊，做一轮“城市研究相关文章检索 + 获取方式判断 + 首批拆解测试”：

- Nature Cities
- Cities
- Nature Climate Change

## 获取方式结论

本轮不强制下载 PDF，也不依赖本地保存 HTML。

当前更高效的做法是：

1. 先用期刊官网页面与搜索结果页完成候选筛选。
2. 若网页直接提供摘要或全文 HTML，就直接用于首轮拆解。
3. 若网页只提供摘要页，但摘要信息已足够做“摘要级首轮拆解”，则先记录并拆解。
4. 只有在以下情况，再升级到 PDF：
   - 需要核对图号、表格、附录和稳健性细节
   - 需要抽取更精细的方法设计
   - 需要做全文级精拆

这意味着：

- 本轮“拆解测试”已经可以完成
- 后续若要做“全文级精拆”，再单独补 PDF 下载流程更划算

## 期刊 1：Nature Cities

### 本轮选择逻辑

Nature Cities 是较新的期刊，因此“最新文章”比“最高被引”更有代表性。

### 入选文章

1. `Commuter loss and retention in US employment centers during COVID-19 and its aftermath`
   - 类型：最新城市经济与流动研究
   - 发表：2026-05-12
   - 获取：网页摘要可直接读取
   - 适合补：
     - `01_Data`：移动电话轨迹、通勤网络
     - `03_Methods`：空间网络、机器学习解释
     - `04_Visualization`：时变网络与恢复轨迹图

2. `Global mapping of city-level economic growth decoupling from fossil fuels`
   - 类型：最新城市绿色增长研究
   - 发表：2026-05-11
   - 获取：开放获取网页全文可直接读取
   - 适合补：
     - `01_Data`：NO2 遥感 + 城市 GDP
     - `03_Methods`：城市级 decoupling 分类
     - `04_Visualization`：全球城市分类地图

3. `Decarbonizing emissions from last-mile deliveries in Chinese cities`
   - 类型：最新城市物流与碳排研究
   - 发表：2026-04-28
   - 获取：网页摘要与图表说明可直接读取
   - 适合补：
     - `01_Data`：订单、骑手、站点、城市级排放估计
     - `03_Methods`：大规模城市比较与减排模拟
     - `04_Visualization`：城市排放地图与情景模拟图

## 期刊 2：Cities

### 本轮选择逻辑

`Cities` 更适合优先选“高影响/高引用”的综述或概念框架文章，因为它们更适合作为骨架型知识回填样例。

### 入选文章

1. `How do we understand smart cities? An evolutionary perspective`
   - 发表：2017
   - 外部引用线索：ResearchGate 搜索结果页显示 `659` citations
   - 获取：ScienceDirect 摘要页可直接读取
   - 适合补：
     - `02_Story`：概念型综述的叙事方式
     - `03_Methods`：文献综述与概念框架构建
     - `06_Standards`：城市理论型论文写法

2. `Understanding ‘smart cities’: Intertwining development drivers with desired outcomes in a multidimensional framework`
   - 发表：2018
   - 外部引用线索：ResearchGate 搜索结果页显示 `656` citations
   - 获取：ScienceDirect 摘要页可直接读取
   - 适合补：
     - `02_Story`：从碎片化文献抽框架
     - `03_Methods`：系统综述 + 多维框架搭建
     - `05_Writing`：概念整合型表达

3. `Smart City and information technology: A review`
   - 发表：2019
   - 外部引用线索：ResearchGate 搜索结果页显示 `520` citations
   - 获取：ScienceDirect 摘要页可直接读取
   - 适合补：
     - `03_Methods`：文献计量与综述
     - `04_Visualization`：知识图谱、密度图、引用网络图
     - `07_Scouting`：跟踪高频 smart city 技术话题

## 期刊 3：Nature Climate Change

### 本轮选择逻辑

Nature Climate Change 里“城市研究”分布较散，因此本轮采用“高被引标杆 + 最新城市相关文章”的混合策略。

### 入选文章

1. `Diurnal interaction between urban expansion, climate change and adaptation in US cities`
   - 发表：2018-11-12
   - Nature 页面指标：`315` citations
   - 获取：网页摘要可直接读取
   - 适合补：
     - `01_Data`：城市扩张、气候模型输出、适应情景
     - `03_Methods`：情景模拟与城市气候耦合分析
     - `04_Visualization`：日夜差异与城市气候响应图

2. `Global multi-model projections of local urban climates`
   - 发表：2021-01-04
   - Nature 页面指标：`300` citations
   - 获取：网页摘要可直接读取
   - 适合补：
     - `01_Data`：多模型城市气候投影
     - `03_Methods`：全球尺度城市气候投影框架
     - `04_Visualization`：全球风险地图

3. `Ocean warming weakens the sea–land breeze in coastal megacities`
   - 发表：2026-04-17
   - 获取：开放获取网页摘要可直接读取
   - 适合补：
     - `01_Data`：海温、海陆风、沿海特大城市
     - `03_Methods`：城市局地环流模拟
     - `04_Visualization`：机制解释图与区域热风险图

## 本轮经验

- Nature 系列期刊对摘要级首轮拆解非常友好，很多页面直接给出摘要、图题和方法要点。
- `Cities` 更容易拿到摘要和综述信息，但“最高被引”数字不总是直接在期刊页展示，因此本轮把期刊页和外部引文线索结合使用。
- 对于“测试拆解”，HTML/摘要页已经足够。
- 对于“方法卡回填”“图表风格精拆”“稳健性复用”，后续仍建议获取 PDF 或完整 HTML 正文。
