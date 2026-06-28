# 模型结果图法种子

这个文件用于沉淀论文里最常见的模型结果图。

## A. 系数图

### 适合表达

- 多模型结果对比
- 核心解释变量效应
- 不同组估计值

### 高频工具

- ggplot2
- seaborn / matplotlib
- modelsummary / broom 生态

## B. Event Study 图

### 适合表达

- 政策前趋势
- 政策后动态效应

### 典型元素

- 点估计
- 置信区间
- 事件时间 0 线
- 效应 0 线

## C. 异质性图

### 适合表达

- 不同城市类型
- 不同收入组
- 不同区域

### 常见图形

- 分组系数图
- 分面图
- 箱线对比

## D. 边际效应图

### 适合表达

- 非线性关系
- 交互项解释

### 常见图形

- marginal effect line
- ribbon with confidence band

## E. 机制图

### 适合表达

- 作用路径
- 理论框架
- 中介机制

### 常见图形

- 箭头框图
- Sankey / flow
- 分步结果组合图

## F. 机器学习解释图

### 适合表达

- 特征重要性
- 非线性响应
- 局部解释

### 常见图形

- feature importance bar
- partial dependence plot
- SHAP summary plot

## G. 稳健性图

### 适合表达

- 不同样本
- 不同模型设定
- 安慰剂检验

### 常见图形

- 系数森林图
- 分组点图
- 分布图

## H. 推荐优先沉淀的代码模板

1. 系数森林图
2. event study 图
3. 异质性分组图
4. 边际效应 ribbon 图
5. SHAP summary 图
