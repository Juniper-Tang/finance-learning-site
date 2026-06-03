# 03 Official Learning Sources

date: 2026-05-31

## 推荐来源包

### 1. 个人财务安全

| Source | What to learn | Website module |
| --- | --- | --- |
| CFPB Emergency Fund | 应急金是什么，为什么先准备现金缓冲 | M00 |
| consumer.gov Budget | 预算、收入、支出、储蓄 | M00 |

可转化成的解释：

> 投资像开车上高速，应急金像刹车和安全带。不是为了让车更快，而是为了出事时不失控。

### 2. 风险和资产配置

| Source | What to learn | Website module |
| --- | --- | --- |
| Investor.gov Asset Allocation | 目标期限、风险承受、资产配置、分散化 | M10, M20 |
| SEC Asset Allocation Guide | 股票、债券、现金和目标期限 | M20 |
| FINRA Risk | 风险不能消除，只能管理 | M10 |

可转化成的解释：

> 资产配置不是猜哪个会涨，而是决定你能承受哪种天气。

### 3. 基金基础

| Source | What to learn | Website module |
| --- | --- | --- |
| 中国证券投资基金业协会基金基础知识 | 基金的集合理财、专业管理、组合投资、独立托管 | M30 |
| 公募基金投资者教育工作指引 | 基金投教要覆盖认知、技能、理念 | M30 |
| FINRA Mutual Funds | 基金费用、招募说明书、基金仍可能亏损 | M30 |

可转化成的解释：

> 基金像把很多人的钱放进一个透明规则的篮子里，由专业管理人管理，但篮子里的资产仍会涨跌。

### 4. 股票基础

| Source | What to learn | Website module |
| --- | --- | --- |
| 上交所股票投资 | 交易时间、费用、风险揭示、科创板门槛 | M40 |
| 深交所投教中心 | 证券知识、业务规则、产品知识、风险认知 | M40 |
| 中国投资者网 | 基础知识、投资指南、风险警示、适当性知识 | M40, M50 |

可转化成的解释：

> 股票不是屏幕上的红绿数字，而是一家公司的一小份权益和一整套交易规则。

### 5. 适当性和反诈骗

| Source | What to learn | Website module |
| --- | --- | --- |
| 金融机构产品适当性管理办法 | 风险等级、投资者评估、禁止误导销售 | M10, M50 |
| 中国银行金融知识普及月材料 | 高收益高风险、保本高收益警示 | M50 |

可转化成的解释：

> 如果一个产品说自己既能保本又能高收益，你要先问：风险到底被谁藏起来了？

## 后续资料采集格式

每新增一个来源，建议写成 source card：

```yaml
id: SRC-ORG-001
title:
url:
publisher:
source_type: regulator|exchange|association|official_edu|commercial|open_source|community
source_reliability: A|B|C|D|E|F
claim_credibility: 1|2|3|4|5|6
constraint_strength: C0|C1|C2|C3|C4|C5
use_in_modules:
  - M00_money_safety
use_allowed_as: proof|strong_evidence|context|lead|needs_review
notes:
last_checked: YYYY-MM-DD
```
