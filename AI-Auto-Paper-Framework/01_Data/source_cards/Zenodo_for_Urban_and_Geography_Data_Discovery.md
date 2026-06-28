# Zenodo 数据发现卡

## 基本信息

- 平台名称：Zenodo
- 官方主页：[Zenodo](https://zenodo.org/)
- 官方介绍：[About Zenodo](https://about.zenodo.org/)
- 社区入口：[Communities](https://zenodo.org/communities)

## 这是什么

`Zenodo` 是 CERN 与 OpenAIRE 生态支持的开放科研仓储平台。

它不是固定结构的“城市数据库”或“自然地理数据库”，而是一个用来发布和归档：

- dataset
- software
- poster
- presentation
- report
- image
- video
- lesson

等科研对象的平台。

对我们当前框架来说，它的角色不是“主数据库”，而是：

1. 城市研究数据发现入口
2. 自然地理数据发现入口
3. 人文地理数据发现入口
4. 论文配套数据、代码和补充材料发现入口

## 为什么对当前项目重要

在城市研究、自然地理、人文地理里，很多有价值的数据并不在大型官方数据库里，而是以这些形式出现：

- 论文作者自建数据集
- 某一地区或专题的衍生空间数据
- 数据处理脚本和复现包
- 阶段性更新版本的数据产品

这类东西常常会被发到 `Zenodo`。

## 官方可确认的平台级特征

官方介绍页说明：

- 每个已发布 record 都有持久化标识符 `DOI`
- 元数据可搜索
- 开放元数据遵循 `CC0`
- 支持 rich metadata
- 支持 API
- 支持 communities

这些点对我们很重要，因为它意味着：

1. 适合长期引用
2. 适合追踪版本
3. 适合纳入知识库

## 平台级字段

对 `Zenodo` 来说，真正稳定的“变量级”首先是 record 元数据字段，而不是某个具体数据表字段。

### 常见 record 层字段

- title
- creators / authors
- publication date
- resource type
- version
- DOI
- description
- keywords
- license
- communities
- related identifiers
- files list

### 对我们有用的字段

- `resource type`
  - 判断它是 dataset 还是 software

- `keywords`
  - 判断是否属于城市研究、自然地理或人文地理

- `license`
  - 判断是否可复用

- `files list`
  - 判断里面是数据、代码、文档还是混合包

- `related identifiers`
  - 判断是否挂接论文、GitHub repo 或项目页

## 变量级理解

`Zenodo` 的变量级应该分两层：

### 第一层：平台 record 元数据

这层是所有 record 都稳定存在的，可直接记录。

### 第二层：具体数据集内部变量

这层只有进入单条 record 的文件或文档后才能抽取。

因此在我们的体系里，`Zenodo` 不应被误写成“变量已知数据库”，而应被定义为：

- `数据发现型源`
- `变量需进入具体 record 后再抽`

## 如何只服务我们的三条主线

后续使用 `Zenodo` 时，只保留三类主题：

### 城市研究

关键词种子：

- urban
- city
- cities
- built-up
- land use
- land cover
- urban expansion
- urban heat island
- transport
- mobility
- housing
- accessibility

### 自然地理

关键词种子：

- climate
- precipitation
- temperature
- hydrology
- watershed
- DEM
- geomorphology
- land cover
- vegetation
- disaster
- drought
- flood

### 人文地理

关键词种子：

- migration
- population
- regional development
- inequality
- spatial justice
- economic geography
- human mobility
- policy
- governance

## 典型发现路径

### 路径 1：找论文配套数据

- 论文标题
- 作者
- DOI
- project name

### 路径 2：找专题地理数据

- 主题词 + area
- 例如 `urban heat island China`
- 例如 `flood exposure city`

### 路径 3：找可复现数据包

- `dataset`
- `software`
- `code`
- `supplementary`

## 已核到的相关实例

我在本轮检索里已经核到了一些和当前方向相关的公开记录，例如：

- [Global urban and rural settlements (GURS) and global urban envelopes (GUE) dataset](https://zenodo.org/records/19630155)
- [UD-GeoDataNavigation](https://zenodo.org/records/10810330)
- [awesome-gee-community-datasets](https://zenodo.org/doi/10.5281/zenodo.17063591)

这些例子说明，`Zenodo` 在城市与地理数据发现上确实有价值。

## 获取方式

- 官网搜索
- communities
- DOI record 页面
- API

## 优势

1. DOI 和版本管理友好
2. 容易发现论文配套数据和代码
3. 很适合找城市研究与地理研究里的“作者自建数据”

## 局限与注意事项

1. 不是统一结构数据库
2. 质量差异较大
3. 变量级信息必须进入具体 record 再抽
4. 同名或多版本数据需要特别记录版本号

## 我们后续值得补的点

1. 建一份“Zenodo 城市研究观察清单”
2. 建一份“Zenodo 自然地理观察清单”
3. 建一份“Zenodo 人文地理观察清单”
4. 做 5 到 10 条 record 的示范拆解

## 参考来源

- [Zenodo](https://zenodo.org/)
- [About Zenodo](https://about.zenodo.org/)
- [Zenodo Communities](https://zenodo.org/communities)
- [Global urban and rural settlements (GURS) and global urban envelopes (GUE) dataset](https://zenodo.org/records/19630155)
- [UD-GeoDataNavigation](https://zenodo.org/records/10810330)
- [awesome-gee-community-datasets](https://zenodo.org/doi/10.5281/zenodo.17063591)
