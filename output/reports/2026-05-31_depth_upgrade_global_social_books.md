# Depth Upgrade: Global Sources, Social Trends, Books

date: 2026-05-31
status: completed

## 触发原因

用户指出上一轮调研可能过浅，并质疑为什么一定要考虑中国网站。用户希望加入：

- X/Twitter 和 Reddit 上的投资讨论；
- 当前主流投资趋势和投资动向；
- 更全球化的参考；
- 书籍和投资思想流派；
- 后续网站既严谨又能有趣解释。

这个反馈是成立的。上一轮完成了“官方/监管/基础产品/技术工具”的底座，但缺少“全球社区、市场叙事、社媒情绪和书籍思想”的学习层。

## 修正后的判断

中国网站不是默认中心，也不是必须优先。

更准确的判断是：

- 如果最终主要投资人民币资产、A 股、国内公募基金或境内银行/券商产品，中国监管和投教来源必须作为规则层；
- 如果学习目标包括海外 ETF、美股、全球资产配置、英文社区、X/Twitter 和 Reddit，那么全球信源必须进入学习路线；
- 社媒和社区内容应作为观察层、训练层和问题来源，不应作为投资依据。

## 本轮新增调研范围

### 社区和论坛

- Bogleheads：长期、低成本、分散化、少交易的社区哲学；
- r/Bogleheads：新手常问的指数投资、三基金组合、国际分散等问题；
- r/personalfinance：预算、债务、应急金和投资优先级；
- r/investing / r/investingforbeginners：书单、个股、ETF 和新手困惑。

### X/Twitter

用于观察：

- AI trade；
- crypto ETF / tokenization / RWA；
- 散户情绪；
- 地区市场大涨大跌；
- KOL 如何包装风险。

不用于：

- 直接推荐买卖；
- 采信目标价；
- 采信单一用户收益截图；
- 采信无来源宏观判断。

### 数据和趋势

- ICI 2026 Fact Book：ETF 和基金行业结构；
- Morningstar US fund flows：2026 年 4 月美国基金流向和风险偏好变化；
- AP / Vanda retail activity：散户交易活跃度上升；
- Vanguard 2026 AI outlook：AI 可能带来经济上行，也可能带来股票市场下行风险。

### 书籍和思想流派

新增书籍/流派框架：

- 《小狗钱钱》：金钱观和行动启蒙；
- The Psychology of Money：行为金融和长期主义；
- The Little Book of Common Sense Investing：低成本指数投资；
- The Bogleheads' Guide to Investing：社区化的长期投资流程；
- A Random Walk Down Wall Street：随机性和有效市场；
- The Simple Path to Wealth：极简指数投资；
- The Four Pillars of Investing：投资理论、历史、心理和行业；
- The Intelligent Investor / One Up on Wall Street：主动投资扩展；
- Fooled by Randomness / The Black Swan / When Genius Failed：风险、运气、杠杆和失败案例。

## 交叉验证模型

```text
一个投资观点
  -> 官方规则：这个产品/行为是否合法、有什么风险提示？
  -> 产品文件：费用、持仓、流动性、跟踪标的是什么？
  -> 数据层：资金是否流入？行业规模是否变化？
  -> 机构观点：有哪些主要风险和反方假设？
  -> 社区层：普通人如何理解和误解它？
  -> 社媒层：它如何被包装成情绪和故事？
```

如果一个观点只能在 X/Twitter 或 Reddit 找到支持，不能进入学习路线的“结论层”；只能进入“观点拆解练习”。

## 对网站结构的影响

V1 网站不应只是“课程目录”。它应该像一个分层知识地图：

```text
第一层：我现在要学什么
第二层：为什么这个主题重要
第三层：可靠资料和社区讨论如何交叉验证
第四层：基础测验
第五层：实践任务和复盘
```

新增模块：

- `M70_global_trend_radar`
- `M80_books_and_schools`
- `M90_practice_loop`
- `M95_market_boundary`

新增数据文件建议：

- `site/data/social_trend_radar.json`
- `site/data/book_map.json`
- `site/data/investing_schools.json`

## 更有趣但不降低严谨性的表达方式

可以把网站做成“投资学习驾驶舱”：

- 仪表盘：现金流、风险承受、学习进度；
- 地图：M00 到 M95；
- 雷达：Reddit / X / fund flows 的趋势信号；
- 防火墙：风险红旗；
- 图书馆：书籍和学派；
- 实验室：工具和模拟；
- 考场：基础测验。

但首页不应堆满来源和长报告。来源应该进入每个模块的“查看依据”。

## 本轮新增文件

- `references/research/05_global_social_trend_radar.md`
- `references/research/06_books_and_investing_schools.md`
- `content/learning_routes/v1_expanded_learning_route.md`
- `output/reports/2026-05-31_depth_upgrade_global_social_books.md`

## needs_review

- 用户最终是否主要投资中国境内产品、美股/海外 ETF，还是两者都学习；
- 是否希望网站做成中文为主、英文资料卡辅助，还是双语；
- 是否希望 X/Twitter 和 Reddit 内容进入网站正文，还是只进入“趋势拆解训练场”；
- 是否允许后续按这套 V1 模块直接生成 HTML。
