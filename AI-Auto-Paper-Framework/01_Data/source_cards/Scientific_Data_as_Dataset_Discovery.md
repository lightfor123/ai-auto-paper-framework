# Scientific Data 数据发现卡

## 基本信息

- 平台名称：Scientific Data
- 机构：Nature Portfolio
- 官方主页：[Scientific Data](https://www.nature.com/sdata/)
- Data Descriptor 列表页：[Data Descriptors](https://www.nature.com/sdata/articles?type=data-descriptor)

## 这是什么

`Scientific Data` 不是传统意义上的单个数据库，而是一个以 `Data Descriptor` 为核心的开放获取数据论文期刊。

对我们这个项目来说，它最重要的价值不是“直接拿一个固定表”，而是：

1. 发现高质量新数据集
2. 理解数据集的构建逻辑
3. 获取配套元数据、方法、质量控制和潜在下载入口
4. 反向扩容我们的数据知识库

## 为什么对城市研究重要

如果我们想持续扩充城市研究数据源，`Scientific Data` 是高价值种子来源，因为：

1. 经常能找到城市、遥感、交通、人口、土地利用、环境相关数据集
2. 数据论文通常比仓储页面更清楚地解释：
   - 数据如何构建
   - 变量是什么
   - 质量控制怎么做
   - 适用范围和限制是什么
3. 很适合做“读一篇数据论文 -> 拆成数据卡 -> 回填总库”

## 当前平台规模

我核到的最新列表页显示：

- `2026-05-12` 抓取时，`Data Descriptor` 条目约 `7,4xx` 篇
- 列表页可按年份和文章类型浏览
- 最新年份包括 `2026`, `2025`, `2024` 等

这是一个持续增长的平台，不适合用静态思维看待。

## 变量级理解

对 `Scientific Data` 来说，“变量级”不在平台本身，而在每篇 `Data Descriptor` 对应的数据集里。

因此它的变量级工作流应该是：

1. 先识别与城市研究相关的数据论文
2. 再进入论文或配套仓储
3. 再抽取真正的数据集字段和变量

## 平台级可直接记录的字段

### A. 文章层字段

- 标题
- 作者
- 发表日期
- 文章类型，通常是 `Data Descriptor`
- 关键词 / 主题
- 学科方向

### B. 数据集发现层字段

- 数据集名称
- 数据类型
- 空间范围
- 时间范围
- 数据仓储位置
- 下载方式
- 配套代码或仓储

### C. 质量与复现层字段

- 质量控制方法
- 验证方式
- 数据限制
- 许可情况

## 对城市研究特别有价值的主题方向

从平台公开列表页里，我已经能看到和城市研究高度相关的条目方向，例如：

- 中国城市人口预测
- 全球土地利用/土地覆盖异质性
- 城市暴雨径流中的微塑料
- 风机、道路、零售集聚等空间设施数据

这说明 `Scientific Data` 对城市研究的价值非常广，不局限于“城市数据库”标签本身。

## 适合我们的使用方式

### 方式 1：按主题检索

可以围绕这些关键词持续找：

- city
- urban
- urbanization
- built-up
- land use
- mobility
- transportation
- air pollution
- remote sensing
- population
- housing

### 方式 2：按方法和数据类型检索

- raster
- geospatial
- panel
- satellite
- street network
- mobility traces

### 方式 3：按学科和目标期刊扩展

- 城市研究
- 地理学
- 环境研究
- 规划
- 遥感

## 获取方式

- 官网期刊主页
- `Data Descriptor` 列表页
- 进入单篇论文再跳转到仓储或补充材料

## 对我们的 AI 自动论文流程的价值

`Scientific Data` 非常适合接在“新消息获取 -> 数据扩容”这条线上。

理想流程：

1. 定期扫描新发表的 `Data Descriptor`
2. 筛选与城市研究相关条目
3. 用论文拆解模板提取：
   - 数据名
   - 变量
   - 时空分辨率
   - 获取方式
   - 质量控制
4. 回填到 `01_Data`

## 优势

1. 高质量数据发现入口
2. 元数据解释通常比普通仓储更完整
3. 很适合持续扩容知识库

## 局限与注意事项

1. 它本身不是统一格式数据库
2. 变量级信息需要进入具体论文和仓储再抽取
3. 平台规模持续变化，应该以最新列表页为准

## 我们后续值得补的点

1. 建一个“Scientific Data 城市研究观察清单”
2. 按关键词建立定期扫描模板
3. 选 5 到 10 篇城市相关 Data Descriptor 做示范拆解

## 参考来源

- [Scientific Data](https://www.nature.com/sdata/)
- [Data Descriptors](https://www.nature.com/sdata/articles?type=data-descriptor)
