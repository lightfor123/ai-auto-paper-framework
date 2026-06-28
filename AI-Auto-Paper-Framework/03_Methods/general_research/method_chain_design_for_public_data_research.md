# 公开数据研究的方法链条设计

## 基本信息

- 文档类型：方法链条设计说明
- 适用场景：公开数据研究、城市与地理研究、环境与气候研究、跨源数据研究
- 解决的核心卡点：跳出“简单指标构建 -> 重复回归 -> 再造新指标 -> 再分组”的循环
- 关键词：construct proliferation, composite indicator, measurement design, driver decomposition, triangulation, sensitivity analysis

## 这个文档主要解决什么问题

- 当研究问题容易滑向“先造一个指数，再拿它回归”时，如何判断这个新概念是否真的有必要。
- 当公开数据本身不复杂时，如何把复杂度放到更扎实的地方，而不是放到模型名称上。
- 当担心研究沦为“统计描述 + 叙事包装”时，如何把方法链条做成可验证、可拆解、可复用的结构。

## 先判断：问题到底出在哪

常见问题不是“模型不够复杂”，而是下面四类情况：

1. 新概念与旧概念高度重叠，只是换名。
2. 复合指标过度依赖标准化、权重和聚合方式，结果不稳。
3. 研究设计太弱，只能靠回归、异质性、机制表一层层往上补。
4. 数据处理、测量设计、对照基线和不确定性分析做得太薄。

一句话判断：

> 如果一个概念只能生成一个综合分数，却不能约束多个可检验结果，它通常不够强。

## 什么时候真的需要新概念

更适合新建概念的情况：

- 现有变量都只测到了边缘现象，没有测到你真正关心的机制对象。
- 现有文献把几个不同过程混在一个总量里，你需要把它拆开。
- 新概念可以稳定地产生多种可检验含义，而不只是一个分数。
- 更换合理口径后，结论方向仍稳定。

不适合新建概念的情况：

- 只是把已有变量加权平均后改个名字。
- 只是为了让图更好看，或者为了多跑一个回归。
- 理论边界说不清，和相邻概念无法区分。
- 换一种标准化或权重方式，结论就明显漂移。

## 公开数据研究的复杂度应该放在哪里

公开数据不一定把研究复杂度锁死，但它会把复杂度从“模型炫技”转移到下面这些地方：

1. 数据融合  
   - 多源拼接
   - 空间与时间尺度统一
   - 行政边界与观测边界统一

2. 测量设计  
   - 选机制变量而不是万能指数
   - 用阈值、暴露、斜率、份额、距离、分布来表达真实过程

3. 驱动分解  
   - 总变化拆成人口、气候、城市化、产业结构、制度差异等来源

4. 基线设计  
   - 城市 vs 周边
   - 处理组 vs 匹配对照组
   - 政策前 vs 政策后
   - 高暴露组 vs 低暴露组

5. 不确定性处理  
   - 更换阈值
   - 更换空间单元
   - 更换标准化方案
   - 更换聚合方式
   - 报告敏感性而不是把主结果当唯一真值

## 顶刊里更常见的 14 种扎实方法链条

### 1. 机制变量链

不是先造综合指数，而是先找一个更贴近真实机制的变量。

常见形式：

- 湿球温度
- 人均暴露量
- 材料存量
- 夜间灯光强度变化
- NO2 作为化石燃料活动代理

更适合回答：

- 到底是哪一个过程在起作用。
- 风险或变化是通过什么物理、行为或制度通道发生的。

代表样本：

- Nature: [Increased heat risk in wet climate induced by urban humid heat](https://www.nature.com/articles/s41586-023-05911-1)
- Nature Climate Change: [Building material stock drives embodied carbon emissions and risks future climate goals in China](https://www.nature.com/articles/s41558-025-02527-3)

### 2. 暴露核算 + 驱动分解链

不是只给出“总风险值”，而是把风险拆成多个可解释来源。

常见形式：

- 总暴露 = 气候变化贡献 + 人口增长贡献 + 城市扩张贡献
- 总变化 = 基底水平变化 + 暴露人口变化 + 空间扩展变化

更适合回答：

- 总结果到底是谁驱动的。
- 同一个趋势背后，不同城市为何机制不同。

代表样本：

- PNAS: [Global urban population exposure to extreme heat](https://doi.org/10.1073/pnas.2024792118)

### 3. 多维结构链

不把复杂对象压成一个总分，而是保留几个有顺序关系的维度。

常见形式：

- efficiency / capacity / benefit
- intensity / inequality / population-weighted exposure
- stock / flow / risk

更适合回答：

- 同一个“高值”到底来自效率高、规模大，还是分布不均。
- 为什么一个城市在某一维表现好，但另一维表现差。

代表样本：

- Nature Communications: [Green spaces provide substantial but unequal urban cooling globally](https://www.nature.com/articles/s41467-024-51355-0)
- npj Urban Sustainability: [More intense and equal compound heatwaves driven by urbanization](https://www.nature.com/articles/s42949-026-00363-8)

### 4. 过程参数链

不是造一个静态指数，而是估计一个有过程含义的响应参数。

常见形式：

- 每增加 1% 不透水面，SUHI 增强多少
- 每增加一单位绿地，降温能力提高多少
- 每发生一次冲击，暴露变化多少

更适合回答：

- 系统对某个驱动的响应强度是多少。
- 同样的驱动，在不同背景下为何反应不同。

代表样本：

- Remote Sensing of Environment: [Divergent urbanization-induced impacts on global surface urban heat island trends since the 1980s](https://www.sciencedirect.com/science/article/pii/S0034425723002018)

### 5. 类型学 / 结构化映射链

当概念仍不够稳时，先做可追溯的结构化分类或证据地图，往往比硬造指数更扎实。

常见形式：

- intervention typology
- pattern atlas
- evidence map
- profile classification
- pathway matrix

更适合回答：

- 文献或城市样本到底有哪些稳定类型。
- 哪类机制组合反复出现。

代表样本：

- Nature Sustainability: [Global mapping of urban nature-based solutions for climate change adaptation](https://www.nature.com/articles/s41893-022-01036-x)

### 6. 强设计链

当研究目标是影响识别，而不是状态描述时，真正要升级的是设计，而不是指数。

常见形式：

- matched comparison
- natural experiment
- event study
- DID
- meta-analysis restricted to strong designs

更适合回答：

- 一个政策或冲击是否真的导致结果变化。
- 某个经典关系是否在跨研究证据中稳定存在。

代表样本：

- Science: [Quantifying the Influence of Climate on Human Conflict](https://pubmed.ncbi.nlm.nih.gov/24031020/)
- Nature Cities: [Rapid earnings growth in finance concentrates top earnings in a few large cities](https://www.nature.com/articles/s44284-026-00407-1)

### 7. 时序演化链

不是拿单一年份做静态比较，而是直接研究对象如何随时间演化。

常见形式：

- decade-scale trend
- Mann-Kendall + Theil-Sen
- turning point / structural break
- long-run decoupling

更适合回答：

- 变化到底是短期波动还是长期趋势。
- 城市发展是否正在改变暴露、结构或不平等的方向。

代表样本：

- Nature Communications: [Improved human greenspace exposure equality during 21st century urbanization](https://www.nature.com/articles/s41467-023-41620-z)
- Communications Earth & Environment: [A century of decoupling size and structure of urban spaces in the United States](https://www.nature.com/articles/s43247-020-00082-7)

### 8. 多尺度嵌套链

不是只在一个空间尺度上定义问题，而是在相同方法框架下跨尺度比较。

常见形式：

- country -> state -> county -> city
- region -> metro -> district -> neighborhood
- global sample + within-city subsample

更适合回答：

- 一个结论是否只在某个尺度成立。
- 同一机制在大尺度和小尺度上是否一致。

代表样本：

- Nature Communications: [Contrasting inequality in human exposure to greenspace between cities of Global North and Global South](https://www.nature.com/articles/s41467-022-32258-4)

### 9. 体验暴露链

不是把居住地暴露当作真实暴露，而是用人的移动、活动和接触过程来重新定义暴露。

常见形式：

- experienced segregation
- activity-space exposure
- home-based vs mobility-based comparison
- daytime vs nighttime exposure

更适合回答：

- 静态居住地指标是否高估或低估真实社会接触。
- 人在一天中的移动如何改变不平等体验。

代表样本：

- Nature Communications: [Mobility patterns are associated with experienced income segregation in large US cities](https://www.nature.com/articles/s41467-021-24899-8)

### 10. 网络可达与韧性链

不是只看“设施数量”或“人均设施”，而是把人口和设施看成互动网络。

常见形式：

- population-facility network
- accessibility under disruption
- equality vs resilience trade-off
- service reallocation optimization

更适合回答：

- 设施系统在冲击下还能否维持公平可达。
- 优化公平之后会不会削弱系统韧性，反之亦然。

代表样本：

- npj Urban Sustainability: [Equality of access and resilience in urban population-facility networks](https://www.nature.com/articles/s42949-022-00051-3)

### 11. 文本抽取测量链

当直接统计数据缺位时，不是退回粗糙代理变量，而是从制度文本、披露文件、政策文件中提取可重复的测量对象。

常见形式：

- disclosure-based measure
- policy text extraction
- adaptation lexicon
- hand-collected corpus + NLP coding

更适合回答：

- 一个原本“不可见”的治理行为、适应行动或制度响应能否被系统测量。
- 文本里的规划承诺或财务披露能否转成面板化研究对象。

代表样本：

- Communications Earth & Environment: [Financial constraints and short-term planning are linked to flood risk adaptation gaps in US cities](https://www.nature.com/articles/s43247-023-01163-z)

### 12. 阈值与容量约束链

不是默认系统线性运行，也不是默认设施容量无限，而是把阈值、拥挤和容量限制直接纳入问题结构。

常见形式：

- basic service threshold
- capacity-limited accessibility
- nonlinear response
- threshold amplification

更适合回答：

- 为什么平均水平看似不差，但底层群体仍然严重受损。
- 为什么系统在某个阈值之后突然出现不平等放大。

代表样本：

- npj Urban Sustainability: [Spatially compounding effects of cumulation and thresholds amplify urban inequality in megacities](https://www.nature.com/articles/s42949-025-00312-x)

### 13. 形态几何链

不是只看城市规模，而是直接测城市的形状、结构、方向性和空间组织。

常见形式：

- shape / compactness / fragmentation
- route morphology
- monocentric vs polycentric organization
- directional or geometric measure

更适合回答：

- 为什么同样规模的城市会产生不同的环境或交通结果。
- 空间形态本身是否构成关键机制。

代表样本：

- Nature Communications: [Urban development pattern’s influence on extreme rainfall occurrences](https://www.nature.com/articles/s41467-024-48533-5)
- Nature Communications: [Morphology of travel routes and the organization of cities](https://www.nature.com/articles/s41467-017-02374-7)

### 14. 数据库构建 + 情景模拟链

不是直接套现成表，而是先构建高分辨率、长时序数据库，再把它接到情景或反事实推演。

常见形式：

- new inventory / stock database
- historical reconstruction
- SSP scenario coupling
- ensemble projection

更适合回答：

- 如果城市系统继续按当前轨迹发展，会走向什么结果。
- 一个结构性变量在未来情景中会如何转化成风险或排放压力。

代表样本：

- Nature Climate Change: [Building material stock drives embodied carbon emissions and risks future climate goals in China](https://www.nature.com/articles/s41558-025-02527-3)
- Nature Communications: [Mapping global urban land for the 21st century with data-driven simulations and Shared Socioeconomic Pathways](https://www.nature.com/articles/s41467-020-15788-7)
- Nature Communications: [Inequality in human exposure to future climate extremes](https://www.nature.com/articles/s41467-025-63385-3)

## 顶刊更少依赖什么

下面这些做法在普通论文里常见，但很容易走向空心化：

- 先把 5-10 个公开指标拼成一个总分。
- 权重主要来自统计方便而不是理论。
- 主结果高度依赖某一种标准化和聚合方法。
- 只拿综合指数跑 FE / DID / GWR，然后靠异质性扩表。
- 用 PCA 或 SEM 替代概念辨析和测量验证。

要点不是“PCA 不能用”，而是：

> PCA、SEM、回归只能处理你已经测好的对象，不能替你定义对象。

## 一个更稳的选题推进顺序

建议按下面顺序推进，而不是上来就造指数：

1. 先写研究对象  
   - 我到底想测哪个过程、风险、分配结构或机制位置。

2. 再写竞争定义  
   - 文献里相近概念有哪些。
   - 我这个对象和它们的边界差异是什么。

3. 再写测量方案  
   - 是单变量、分解指标、多维结构，还是过程参数。

4. 再写基线与对照  
   - 和谁比，在哪个时间点比，用哪个空间尺度比。

5. 再写验证方案  
   - 外部结果验证
   - 多口径复算
   - 阈值敏感性
   - 空间尺度敏感性

6. 最后才决定模型  
   - 描述
   - 分解
   - 分类
   - 回归
   - 因果识别

## 如何判断“我现在该不该造新指标”

至少先过下面 8 个问题：

1. 这个对象是否已经有成熟变量可直接使用。
2. 新指标是否比旧变量多带来至少一个新的可检验含义。
3. 新指标是否能拆出有理论意义的组成部分。
4. 指标结果是否对标准化、权重和聚合方式过度敏感。
5. 更换空间尺度后，主结论是否仍成立。
6. 更换时间窗口后，主结论是否仍成立。
7. 是否存在外部结果可以验证它不是空分数。
8. 如果不用这个指标，研究是否其实也能成立。

如果第 8 个问题答案是“能”，那就要高度怀疑这个指标是否真的必要。

## 如何让图不再只能画“指数地图”

如果不想陷入“一个指数 + 一张分布图 + 一张回归表”，优先考虑：

- 分解瀑布图
- 机制链 Sankey
- 暴露贡献拆分图
- efficiency / capacity / benefit 三联图
- 城市 vs 周边对照图
- 响应斜率地图
- 阈值敏感性曲线
- 分布不均衡 Lorenz / Gini 图
- 城市类型谱系图

## 与现有方法卡的配套关系

这份文档不是替代已有方法卡，而是决定“先用哪类方法，再决定具体模型”。

建议配套关系：

- 如果重点是多源测量对象构建：先看 `data_preprocessing/multi_source_indicator_harmonization.md`
- 如果重点是想压缩变量但担心概念失真：再看 `general_research/principal_component_analysis.md`
- 如果重点是政策或冲击影响识别：再接 `econometrics/`
- 如果重点是空间异质性或空间外溢：再接 `geography_and_spatial/`

## 最后一句判断

复杂研究不等于复杂模型。

对公开数据研究来说，更高级的方法链条通常是：

> 更真实的测量对象 + 更清楚的分解结构 + 更合适的对照基线 + 更透明的敏感性分析 + 最后才是模型。

## 更新时间

- 2026-05-21
