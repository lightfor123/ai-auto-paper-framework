# 论文拆解：Predicting electricity infrastructure induced wildfire risk in California

## 拆解深度

- 当前版本：全文级自动初版（HTML+PDF）
- 状态说明：本轮已完成真实论文资产入库，并基于保存的正文页面生成首版拆解包。

## 基本信息

- 标题：Predicting electricity infrastructure induced wildfire risk in California
- 年份：2022
- 期刊：Environmental Research Letters
- 原文链接：https://doi.org/10.1088/1748-9326/ac8d18
- PDF：已获取
- HTML 页面：已获取
- 图片数量：27
- 资产目录：`<PAPER_LIBRARY>\2022\Environmental Research Letters\predicting_electricity_infrastructure_induced_wildfire_risk_in_california`

## 一句话总结

- 这篇论文已完成真实资产入库，当前可继续向研究问题、数据、方法、图表和可回填条目做精修。

## 自动识别到的正文章节线索

- Abstract / Introduction / Results / Discussion / Methods / Conclusion / Data availability / Code availability / References

## 获取状态

- PDF 路径：<PAPER_LIBRARY>\2022\Environmental Research Letters\predicting_electricity_infrastructure_induced_wildfire_risk_in_california\predicting_electricity_infrastructure_induced_wildfire_risk_in_california.pdf
- HTML 路径：<PAPER_LIBRARY>\2022\Environmental Research Letters\predicting_electricity_infrastructure_induced_wildfire_risk_in_california\page_snapshot.html
- 图片清单：<PAPER_LIBRARY>\2022\Environmental Research Letters\predicting_electricity_infrastructure_induced_wildfire_risk_in_california\image_manifest.json
- 获取错误：无

## 正文证据摘录（自动整理）

```text
abstract views 10 CITATIONS 10 Total citations 6 Recent citations 3.9 Field Citation Ratio n/a Relative Citation Ratio Submit Submit to this Journal Share this article Article information Dates Received 6 June 2022 Accepted 26 August 2022 Published 9 September 2022 Peer review information Method : Single Anonymous Revisions: 2 Screened for originality? No Buy this article in print Journal RSS Sign up for new issue notifications 1748-9326/17/9/094035 Abstract This paper examines the use of risk models to predict the timing and location of wildfires caused by electricity infrastructure. Our data include historical ignition and wire-down points triggered by grid infrastructure collected between 2015–2019 in Pacific Gas & Electricity territory along with various weather, vegetation, and very high resolution data on grid infrastructure including location, age, and materials. With these data we explore a range of machine learning methods and strategies to manage training data imbalance. The best area under the receiver operating characteristic we obtain is 0.776 for distribution feeder ignitions and 0.824 for transmission line wire-down events, both using the histogram-based gradient boosting tree algorithm with under-sampling. We then use these models to identify which information provides the most predictive value. After line length, we find that weather and vegetation features dominate the list of top important features for ignition or wire-down risk. Distribution ignition models show more dependence on slow-varying vegetation variables such as burn index, energy release content, and tree height, whereas transmission wire-down models rely more on primary weather variables such as wind speed and precipitation. These results point to the importance of improved vegetation modeling for feeder ignition risk models, and improved weather forecasting for transmission wire-down models. We observe that infrastructure features make small but meaningful improvements to risk model predictive power. Export citation and abstract BibTeX RIS Previous article in issue Next article in issue Original content from this work may be used under the terms of the Creative Commons Attribution 4.0 license . Any further distribution of this work must maintain attribution to the author(s) and the title of the work, journal citation and DOI. 1. Introduction Although wildfire ignitions triggered by the power grid in California only count 8% of events in California [ 1 ], these ignitions often result in large fires, causing extensive damage because they coincide with hot and windy conditions. For example, California’s 2018 Camp Fire, in which the failure of a transmission line ignited a fire that killed 84 people, resulted in $9.3 billion in housing damage, and eventually led pacific gas & electricity (PG&E) to file for bankruptcy [ 2 ]. As reported in [ 3 ], PG&E calculates an average cost of ignition to be $5.2 million. Most existing wildfire risk modeling research focuses on env
```

## 后续人工精拆重点

- 研究问题与叙事主线
- 数据来源、空间尺度与时间范围
- 方法设计、识别策略与稳健性
- 关键图表如何服务主结论
- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目
