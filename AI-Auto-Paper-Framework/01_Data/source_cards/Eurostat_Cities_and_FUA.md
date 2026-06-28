# Eurostat Cities / Functional Urban Areas 数据卡

## 基本信息

- 数据名称：Eurostat `City statistics (urb)`，常与 `Cities`、`Functional Urban Areas (FUA)`、`Urban Audit` 一起出现
- 维护机构：Eurostat
- 官方入口：
  - [Cities 信息页](https://ec.europa.eu/eurostat/web/cities/information-data)
  - [City statistics metadata](https://ec.europa.eu/eurostat/cache/metadata/en/urb_esms.htm)
  - [Cities and Functional Urban Areas geodata](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/cities-functional-urban-areas)
  - [Eurostat API guide](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-getting-started/api)

## 这个源是什么

这是欧洲城市统计的主干体系。它不是一个单表，而是：

1. 城市与功能城市区的边界数据
2. 面向城市生活质量与城市运行的统计数据库
3. 一套标准变量与指标编码系统

官方元数据显示：

- City 层面有 `130+` variables 和 `50+` indicators
- 数据覆盖 `City (C)`、`Functional Urban Area (FUA)`，有时也包括国家层
- 时间覆盖最早可回到 `1990`
- 数据按 `20` 张主题表发布，外加 `perception survey` 表

## 为什么对城市研究重要

`Eurostat Cities` 非常适合：

1. 欧洲城市横向比较
2. 做城市社会经济、住房、教育、环境、交通、旅游等指标拼表
3. 与 `GISCO` 的城市/FUA 边界联动
4. 做城市质量、宜居、福利、环境、公服与结构差异研究

## 空间层级与编码

官方元数据给出的空间编码规则：

- `CC###C`：City
- `CC###F`：Functional Urban Area

示例：

- `BE001C`：Brussels city
- `BE001F`：Brussels FUA

## 数据发布结构

根据 Eurostat 官方元数据，数据发布在以下表组中：

### 城市层 `urb_cgc`

- `urb_cpop1`
- `urb_cpopstr`
- `urb_cpopcb`
- `urb_cfermor`
- `urb_clivcon`
- `urb_ceduc`
- `urb_ctour`
- `urb_clma`
- `urb_cecfi`
- `urb_ctran`
- `urb_cenv`

### FUA 层 `urb_luz`

- `urb_lpop1`
- `urb_lpopstr`
- `urb_lpopcb`
- `urb_lfermor`
- `urb_llivcon`
- `urb_leduc`
- `urb_llma`
- `urb_ltran`
- `urb_lenv`

### 感知调查

- `urb_percep`

## 变量命名规则

Eurostat 官方元数据说明，变量编码结构为：

- 前两位：主题域代码
- 中间数字：变量编号
- 后缀 `V`：Variable
- 后缀 `I`：Indicator

官方给出的例子：

- `DE1040V`
  - `Population on the 1st of January, 0-4 years, total`
- `DE1040I`
  - `Proportion of population aged 0-4 years`

## 变量级骨架

### A. Demography `DE`

#### 官方可确认的变量

- `DE1040V`
  - 1 月 1 日人口，`0-4` 岁，总计

- `DE1040I`
  - `0-4` 岁人口占比

- `DE1001V` 至 `DE1139V`
  - 1 月 1 日人口，按年龄组和性别
  - 来源：Eurostat `City statistics - demography` 手册

#### 典型用途

- 城市人口规模
- 年龄结构
- 老龄化
- 性别结构
- 出生地与国籍结构

### B. Social Aspects `SA`

#### 代表性变量

- `SA1001V`
  - housing 类变量

- `SA1050V`
  - Average prices for buying a house

- `SA1051V`
  - Average prices for buying an apartment

#### 典型用途

- 住房负担
- 生活条件
- 健康与犯罪环境

### C. Economic / Labour `EC`

#### 代表性变量

- `EC1001V`
  - Economically active population, total

- `EC1002V`
  - Economically active population, male

- `EC1003V`
  - Economically active population, female

- `EC1174V` 至 `EC1176V`
  - Economically active population aged `20-64`

#### 典型用途

- 劳动力参与
- 城市就业结构
- 经济活跃度

### D. Education and Training `TE`

#### 代表性变量

- `TE2025V`
  - Population aged `25-64` with low ISCED level

- `TE2028V`
  - Population aged `25-64` with higher ISCED level

- `TE2031V`
  - Population aged `25-64` with another ISCED level group

#### 典型用途

- 教育水平
- 城市人力资本
- 技能与创新潜力

### E. Environment `EN`

#### 代表性变量

- `EN4008V`
  - Municipal waste generated
  - 单位：`1 000 tonnes`

#### 典型用途

- 城市环境压力
- 废弃物管理

### F. Transport and Travel `TT`

#### 代表性变量

- `TT1057V`
  - Number of private cars registered

- `TT1060V`
  - Number of deaths in road accidents

- `TT1080V`
  - Average retail price of a monthly public transport ticket

#### 典型用途

- 机动化水平
- 交通安全
- 出行成本

### G. Culture and Recreation `CR`

#### 代表性变量

- `CR1003V`
  - Number of cinema seats

- `CR1005V`
  - Cinema attendance

- `CR1007V`
  - Number of museum visitors

#### 典型用途

- 文化消费
- 城市文化设施
- 城市旅游休闲功能

## 表级含义速记

- `urb_cpop1` / `urb_lpop1`：人口年龄性别
- `urb_cpopstr` / `urb_lpopstr`：人口结构
- `urb_cpopcb` / `urb_lpopcb`：国籍与出生地
- `urb_cfermor` / `urb_lfermor`：出生死亡生育
- `urb_clivcon` / `urb_llivcon`：住房、健康、犯罪、生活条件
- `urb_ceduc` / `urb_leduc`：教育
- `urb_clma` / `urb_llma`：劳动市场
- `urb_cecfi`：经济与财政
- `urb_ctran` / `urb_ltran`：交通
- `urb_cenv` / `urb_lenv`：环境
- `urb_ctour`：文化与旅游

## 配套空间数据

统计指标应和 `GISCO` 的城市与 FUA 边界一起用：

- city polygons
- FUA polygons
- 多种投影与下载格式

## 获取方式

- 在线数据库
- Eurostat API
- GISCO geodata 下载

API 规则官方示例：

- `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/DATASET_CODE?lang=EN`

## 优势

1. 欧洲城市统计标准库
2. 同时有 City 和 FUA
3. 变量编码规范
4. 统计与边界体系联动好
5. 主题覆盖面广

## 局限与注意事项

1. 变量和年份可得性并不完全一致
2. 有些国家或城市并非全量填报
3. 完整字段字典还需继续补

## 参考来源

- [Cities information on data](https://ec.europa.eu/eurostat/web/cities/information-data)
- [City statistics metadata](https://ec.europa.eu/eurostat/cache/metadata/en/urb_esms.htm)
- [Cities and FUA geodata](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/cities-functional-urban-areas)
- [Eurostat API guide](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-getting-started/api)
- [City statistics manual](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79914.pdf)
- [City statistics - demography](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79918.pdf)
- [City statistics - labour](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/133612.pdf)
- [City statistics - education](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79921.pdf)
- [City statistics - environment](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79922.pdf)
- [City statistics - transport](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79923.pdf)
- [City statistics - culture and recreation](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/79924.pdf)
