# 2026-05-18 期刊文章可达性批量实测

本轮不是主页级判断，而是基于本机 `Edge` **直连、不走代理、IP 自动授权** 的真实文章页批量实测。

执行环境：

- 可控浏览器：`<PROJECT_ROOT>/journal_access_lab`
- 原始结果：`<PROJECT_ROOT>/journal_access_lab\results\journal_access_results_2026-05-18.jsonl`

判定口径：

- `HTML`：页面内能识别出正文结构信号，例如 `Main / Introduction / Results / Discussion / Methods`
- `PDF`：页面存在主 PDF 下载或查看信号，或直接识别到主 PDF 链接
- `卡点`：当前样本页在本机直连 Edge 环境下仍未打通的真实阻塞位置

## 总体结果

- 主池实测总数：`25`
- `HTML + PDF` 都拿到：`15`
- `HTML` 拿到但 `PDF` 未确认：`1`
- 当前样本页直接卡住：`9`

## A. HTML + PDF 都已打通

| 期刊 | 样本文章标题 | 结论 |
|---|---|---|
| Nature | Increased heat risk in wet climate induced by urban humid heat | HTML + PDF |
| Science | Quantifying the Influence of Climate on Human Conflict | HTML + PDF |
| PNAS | Global urban population exposure to extreme heat | HTML + PDF |
| Nature Communications | Green spaces provide substantial but unequal urban cooling globally | HTML + PDF |
| Nature Cities | Rapid earnings growth in finance concentrates top earnings in a few large cities | HTML + PDF |
| npj Urban Sustainability | More intense and equal compound heatwaves driven by urbanization | HTML + PDF |
| Cities | Cool planning: How urban planning can mainstream responses to climate change | HTML + PDF |
| Nature Climate Change | Building material stock drives embodied carbon emissions and risks future climate goals in China | HTML + PDF |
| Nature Sustainability | Global mapping of urban nature-based solutions for climate change adaptation | HTML + PDF |
| Environmental Research Letters | Urban heat mitigation under realistic roof and land area constraints | HTML + PDF |
| Earth's Future | Urbanization Impacts on Evapotranspiration Across Various Spatio-Temporal Scales | HTML + PDF |
| Communications Earth & Environment | Surface warming in global cities is substantially more rapid than in rural background areas | HTML + PDF |
| Environmental Science & Technology | Impact of Urban Expansion and In Situ Greenery on Community-Wide Carbon Emissions: Method Development and Insights from 11 US Cities | HTML + PDF |
| Applied Energy | The impact of building operations on urban heat/cool islands under urban densification: A comparison between naturally-ventilated and air-conditioned buildings | HTML + PDF |
| Energy and Buildings | On the energy impact of urban heat island and global warming on buildings | HTML + PDF |

## B. 当前样本页可拿 HTML，但 PDF 未确认

| 期刊 | 样本文章标题 | 当前状态 | 卡点 |
|---|---|---|---|
| One Earth | Regional warming from urbanization is disproportionate and strongly driven by city size | HTML 可读 | 当前样本页未识别到主 PDF 下载/查看信号 |

## C. 当前样本页未打通

这 9 本这次不是“代理导致权限丢失”，而是**当前选到的 ScienceDirect 样本页直接返回统一错误页**：

- 页面标题：`ScienceDirect`
- 页面主信号：`There was a problem providing the content you requested`

因此当前卡点不是摘要权限，而是：

> **样本文章页本身没有成功返回正常正文页面**

| 期刊 | 当前卡点 |
|---|---|
| Urban Climate | ScienceDirect 内容页异常 |
| Sustainable Cities and Society | ScienceDirect 内容页异常 |
| Habitat International | ScienceDirect 内容页异常 |
| Global Environmental Change | ScienceDirect 内容页异常 |
| Landscape and Urban Planning | ScienceDirect 内容页异常 |
| Remote Sensing of Environment | ScienceDirect 内容页异常 |
| Land Use Policy | ScienceDirect 内容页异常 |
| Building and Environment | ScienceDirect 内容页异常 |
| Resources Conservation and Recycling | ScienceDirect 内容页异常 |

## 当前可直接进入全文级拆解的期刊

- `Nature`
- `Science`
- `PNAS`
- `Nature Communications`
- `Nature Cities`
- `npj Urban Sustainability`
- `Cities`
- `Nature Climate Change`
- `Nature Sustainability`
- `Environmental Research Letters`
- `Earth's Future`
- `Communications Earth & Environment`
- `Environmental Science & Technology`
- `Applied Energy`
- `Energy and Buildings`

`One Earth` 当前可先按 **HTML 全文级** 使用，但还应补一篇 PDF 明确可达的样本。

## 这轮最重要的结论

1. **期刊核验必须不用代理。**
2. 直连本机 `Edge` 后，之前一批看似受限的文章，实际上已经能直接拿到全文和 PDF。
3. 当前剩下的主要阻塞，不再是机构授权，而是：
   - 某些样本页本身返回异常
   - 某些期刊还需要换更稳的代表文章继续补样本

## 下一步

1. 对 `One Earth` 再补 1 篇 **PDF 明确可达** 的样本
2. 对上面 9 本 ScienceDirect 异常期刊，各换 1 篇代表文章重新测

## 2026-05-18 ScienceDirect �������

�ڽ�һ�����Ը����û���ǰ���û� Edge �Ự����ȷ�ϣ�

- ScienceDirect / Elsevier �����ڿ�����Ҫʣ�������������Ǵ����Ҳ�����ǻ�����Ȩ��
- �����Զ����ӹܵ�ǰ���û� Edge ȥ��ȡ����ҳ DOM ʱ��վ����ܷ��أ�
  - ҳ����⣺���Ժ�
  - ҳ���źţ�Are you a robot?

��˵����ǰ�����ڿ�����ʵ����Ӧ��дΪ��

> **�˹������� Edge �����пɴ򿪣����Զ����ӹܻᴥ�� ScienceDirect ���˻�У�� / ���Զ�����ս��**

��˺����� ScienceDirect / Elsevier �ڿ��Ŀھ�Ӧ����Ϊ��

- �˹��ɴ��ԣ���Ϊ���ж�
- �Զ��������ֻ��Ϊ���Ƿ񴥷�������У�顱�Ĳ���֤��
- �����ٰ��Զ���ʧ��ֱ��д�ɡ���Ȩ�ޡ����ڿ����ɴ

���⣬����������һ�����û� Edge ��������ʱ�Ļ�·�������

- Edge �������޷���������Ŀ¼
- ԭ��������������ƴ���˻�����û�����Ŀ¼·��
- �����ô�����������������Ϊ�ڿ����ʽ��۵�һ����
