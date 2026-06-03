# Investment Learning Whitepaper Knowledge Structure V1

date: 2026-05-31
status: confirmation_draft
scope: knowledge architecture and content blueprint only
do_not_touch: `site/`

## 0. 本稿定位

本稿用于重构网站的知识结构，不用于继续改当前网站视觉或页面代码。

当前用户反馈说明：旧版“学习地图 + 卡片 + 少量模块样板”仍然太浅，且把内容堆在首页，不能作为可长期阅读的指导网站。下一版必须先成为一份白皮书式知识系统，再讨论单个 SVG 图和网站实现。

本稿的目标是：

- 把旧 M00-M95 从“页面结构”降级为“素材来源”。
- 建立新的白皮书章节树。
- 定义首页只放目录和跳转入口，不承载全部正文。
- 定义每个章节页应该包含的知识密度、图表、练习和参考入口。
- 给后续 sub-agent 生成 SVG 和正文扩写提供分工边界。

## 1. 核心纠偏

### 1.1 旧方向的问题

旧方向的核心问题不是“颜色不够对”，而是信息架构错误：

| 问题 | 表现 | 新规则 |
| --- | --- | --- |
| 首页承载过多 | 图、文字、来源、练习都挤在一个主页 | 首页只做目录、路线和入口 |
| 内容层级偏低 | 模块像新手提醒，不像知识手册 | 改为白皮书章节：定义、机制、对比、流程、样本、来源 |
| 知识结构被 M00-M95 锁死 | 过早从“财务安全”开头，显得小儿科 | 改为“投资系统全景”开头，财务约束作为参数而非主线 |
| 图只是换皮 | 原图只是 Mermaid / 卡片逻辑换色 | 后续每张图根据知识对象单独设计 SVG |
| Reference 入口太弱 | 来源像抽屉补充项 | Reference Shelf 作为一级入口 |

### 1.2 新方向

新版网站应该像：

```text
白皮书式指导网站
  首页：目录 + 知识全景 + 进入章节
  章节页：单章深读 + 图解 + 表格 + 样本 + 练习
  Reference Shelf：官方 / 监管 / 产品文件 / 书籍 / 社区训练 / 工具
  Source Ledger：维护层证据账本，保留在 docs 和 references
```

不是：

```text
首页 = 所有内容堆叠
模块卡 = 一句话解释
视觉升级 = 改颜色
社媒趋势 = 买什么线索
工具实验室 = 赚钱脚本
```

## 2. 可迁移的内容组织规则

参考页面 `Agent 深度使用 · Social Layer` 的可迁移点不是视觉皮肤，而是内容结构：

| 结构规则 | 观察 | 迁移到本项目 |
| --- | --- | --- |
| 首屏先给目录 | 页面顶部有主章节入口和 Section 目录 | 本网站首页第一屏应是“白皮书目录”，不是正文 |
| 大章 + 小节 | 章节按幕组织，每章下有多个编号小节 | 投资内容按 Part / Chapter / Section 三层组织 |
| 锚点跳转 | 点击目录能进入正文小节 | 首页目录点击进入独立章节页或章节视图 |
| 每节聚焦一个问题 | 每个小节只解释一个概念或动作 | 每节回答一个投资知识问题，避免混杂 |
| 解释后接实践 | 不只讲概念，也讲如何应用到真实工作空间 | 每章必须有“如何读材料 / 如何判断 / 练习任务” |
| 不把 provenance 放首页 | 首页是人的阅读入口 | 来源评级保留在 Reference Shelf 和 Source Ledger |

## 3. 新网站页面模型

### 3.1 页面类型

```text
site/
  index.html                         # 仅目录首页，不放全量正文
  chapters/
    00_how_to_use.html               # 如何使用这份白皮书
    01_investment_system_map.html    # 投资系统全景
    02_asset_classes.html            # 资产类别
    03_risk_return_engine.html       # 风险与收益机制
    04_funds_etfs_products.html      # 基金、ETF 与产品结构
    05_market_mechanics.html         # 市场、交易与账户机制
    06_stocks_companies_disclosure.html
    07_portfolio_construction.html
    08_schools_strategies.html
    09_data_tools_backtesting.html
    10_social_narrative_lab.html
    11_region_rules_boundaries.html
    12_practice_reference_system.html
  reference/
    index.html                       # Reference Shelf
  glossary/
    index.html
```

如果仍然用单页静态实现，也必须模拟这个结构：

```text
首页只渲染目录
点击目录 -> 切换到 chapter view
chapter view 有独立路由 hash，例如 #chapter-04
返回首页 -> 只回到目录，不回到正文堆叠顶部
```

### 3.2 首页内容限制

首页只放：

- 白皮书标题和一句定位。
- 12 个大章目录。
- 一张总知识框架图的占位说明。
- “推荐阅读路径”三条：全景读法、产品读法、工具读法。
- Reference Shelf 入口。

首页不放：

- 全部章节正文。
- 全部来源评级。
- 长篇风险提示。
- 当前网站那种所有模块铺满的文字块。
- 具体产品、证券、基金、仓位或买卖时间。

### 3.3 首屏目录示例

```text
投资知识白皮书 / Investment Learning Whitepaper

先看全景，再进入章节。每章都有图解、对比表、真实材料阅读任务和参考入口。

01 投资系统全景
02 资产类别
03 风险与收益机制
04 基金、ETF 与产品结构
05 市场、交易与账户机制
06 股票、公司与信息披露
07 组合构建
08 投资学派与策略地图
09 数据、工具与回测
10 社媒叙事拆解
11 地区规则与边界
12 实践系统与 Reference Shelf
```

## 4. 白皮书目录树

### Part 0 / 使用说明

#### Chapter 00: 如何使用这份投资知识白皮书

本章解决：

- 这不是买入清单，而是知识系统。
- 怎样从目录进入章节。
- 怎样区分事实、规则、观点、情绪、营销。
- 怎样使用 Reference Shelf。

知识对象：

- `knowledge_map`
- `source_reliability`
- `claim_credibility`
- `constraint_strength`
- `needs_review`
- `learning_path`

章节结构：

1. 这份网站回答什么，不回答什么。
2. 如何从“全景 -> 产品 -> 机制 -> 实践”阅读。
3. 每章页面的固定结构。
4. 来源分级说明。
5. 不构成投资建议的边界。

后续图：

- `svg_00_whitepaper_navigation_map`
- 表现目录、章节页、Reference Shelf、Source Ledger 的关系。

旧内容迁移：

- 原 M00/M10 的“先判断自己的钱”只保留为使用说明中的约束参数，不再作为第一主章。

### Part 1 / 投资系统全景

#### Chapter 01: 投资系统全景

本章解决：

- 投资不是“买一个东西”，而是参与一套资本市场系统。
- 系统里有哪些角色：发行人、投资者、交易所、券商、基金管理人、托管人、监管者、数据与媒体。
- 每个角色如何影响你看到的信息、费用、风险和流动性。

知识对象：

- `capital_market`
- `issuer`
- `investor`
- `broker`
- `exchange`
- `fund_manager`
- `custodian`
- `regulator`
- `market_data`
- `media_narrative`

章节结构：

1. 资本市场把什么连接起来。
2. 投资者买到的到底是什么：资产、证券、基金份额、合约、账户权益。
3. 产品包装层：同一资产可以被包装成基金、ETF、ETP、理财、衍生品。
4. 信息层：公告、招募说明书、财报、行情、社媒。
5. 监管与规则层：哪些信息可验证，哪些只是观点。

必备表格：

| 角色 | 它做什么 | 用户会遇到什么材料 | 常见误解 |
| --- | --- | --- | --- |
| 发行人 | 融资并披露信息 | 年报、季报、公告 | 把股价当公司质量 |
| 基金管理人 | 管理组合 | 招募说明书、季报、持仓 | 把品牌当保证 |
| 交易所 | 提供交易与规则 | 交易规则、上市规则 | 把能交易当低风险 |
| 社媒/KOL | 传播观点 | 帖子、视频、截图 | 把热度当证据 |

后续图：

- `svg_01_market_ecosystem`
- 一张系统图，不做收益阶梯。

核心来源：

- SEC / Investor.gov 投资者教育。
- FINRA 风险和产品教育。
- 上交所、深交所、中国投资者网。

### Part 2 / 资产与收益来源

#### Chapter 02: 资产类别

本章解决：

- 现金、债券、股票、基金、ETF、房地产/REITs、商品、另类资产、加密相关产品各自是什么。
- 资产类别和产品包装不是一回事。
- “我买的是 ETF”不等于已经知道底层资产是什么。

知识对象：

- `cash_equivalent`
- `bond_fixed_income`
- `stock_equity`
- `fund`
- `etf_etp`
- `reit`
- `commodity`
- `derivative`
- `crypto_etp`
- `alternative_asset`

章节结构：

1. 资产类别的定义。
2. 收益来源：利息、股息、资本利得、租金、套利、风险溢价。
3. 产品包装：同一资产如何出现在基金、ETF、ETP、结构化产品中。
4. 流动性和价格形成差异。
5. 哪些资产适合早期学习，哪些只做了解。

必备对比表：

| 资产类别 | 主要收益来源 | 主要风险 | 常见包装 | 初学者学习重点 |
| --- | --- | --- | --- | --- |
| 股票 | 企业增长、分红、估值变化 | 市场、企业、估值、集中度 | 个股、股票基金、ETF | 所有权与披露 |
| 债券 | 利息、价格变化 | 利率、信用、期限、流动性 | 债券、债券基金、ETF | 期限和信用 |
| 现金类 | 利息、流动性 | 通胀、机会成本 | 存款、货币基金 | 流动性角色 |
| 商品/另类 | 价格波动、供需 | 高波动、结构复杂 | ETP、期货基金 | 产品结构 |

后续图：

- `svg_02_asset_class_layer_stack`
- 区分“底层资产”和“产品包装”。

#### Chapter 03: 风险与收益机制

本章解决：

- 风险不是一句“会亏钱”，而是一组机制。
- 需要从波动、回撤、流动性、信用、通胀、汇率、集中度、杠杆、行为误判等角度理解。
- 风险承受能力只是一项参数，不是整个网站的主内容。

知识对象：

- `total_return`
- `volatility`
- `drawdown`
- `liquidity_risk`
- `credit_risk`
- `interest_rate_risk`
- `inflation_risk`
- `currency_risk`
- `concentration_risk`
- `leverage_risk`
- `behavioral_risk`

章节结构：

1. 收益的组成：价格变化、现金流、费用后的净回报。
2. 风险分类：发生机制、出现在哪里、如何识别。
3. 时间期限和风险表现：短期波动、长期不确定性、路径依赖。
4. 分散化能做什么，不能做什么。
5. 风险预算：把“我能忍”改成“我能承受哪类风险暴露”。

必备图表：

- 风险 taxonomy。
- 风险和产品的映射矩阵。
- “同一资产在不同产品中风险不同”的示例图。

核心来源：

- FINRA Risk。
- Investor.gov / SEC 资产配置与分散化资料。

### Part 3 / 产品结构

#### Chapter 04: 基金、ETF 与产品结构

本章解决：

- 基金和 ETF 的核心差异。
- ETF 不只是“能交易的基金”，还涉及 NAV、市场价、折溢价、bid-ask spread、Authorized Participant、跟踪误差等。
- 读一个基金/ETF，不应该从涨幅排行榜开始，而应从文件和结构开始。

知识对象：

- `mutual_fund`
- `etf`
- `etp`
- `index_fund`
- `active_fund`
- `nav`
- `market_price`
- `premium_discount`
- `bid_ask_spread`
- `expense_ratio`
- `tracking_error`
- `prospectus`
- `shareholder_report`

章节结构：

1. 基金如何运作：集合资金、组合、份额、NAV。
2. ETF 如何运作：交易所交易、二级市场、NAV 与市场价、AP 机制。
3. 指数基金：目标是跟踪指数，不是“不会亏”。
4. 费用：管理费、12b-1、销售费用、交易佣金、隐性成本。
5. 产品文件阅读：招募说明书、费率表、持仓、风险、历史表现。
6. 常见坑：只看名字、只看过去收益、忽略费用、忽略折溢价和流动性。

必备表格：

| 维度 | 共同基金 | ETF | 指数基金 |
| --- | --- | --- | --- |
| 交易方式 | 通常按日 NAV 申赎 | 交易日内市场价交易 | 可以是共同基金或 ETF |
| 价格关注 | NAV | 市场价、NAV、折溢价 | 跟踪指数的偏离 |
| 主要文件 | 招募说明书、报告 | 招募说明书、报告、折溢价信息 | 指数方法、费用、跟踪误差 |
| 常见误解 | 专业管理等于不会亏 | 能交易等于低风险 | 跟踪指数等于一定等于指数 |

后续图：

- `svg_04_fund_etf_product_mechanics`
- `svg_04_fee_table_reader`

核心来源：

- SEC Mutual Funds and ETFs Guide。
- Investor.gov Mutual Fund and ETF Fees。
- FINRA Mutual Funds。
- FINRA Exchange-Traded Funds and Products。
- AMAC 基金基础知识。

### Part 4 / 市场与交易机制

#### Chapter 05: 市场、交易与账户机制

本章解决：

- 投资知识不能只讲产品，还必须知道交易如何发生。
- 市价、限价、spread、交易时间、结算、费用、税、账户权限、适当性都是实际边界。
- 中国、美国和其他市场规则不能混用。

知识对象：

- `market_order`
- `limit_order`
- `bid_ask_spread`
- `trading_hours`
- `settlement`
- `brokerage_fee`
- `tax`
- `account_permission`
- `suitability`
- `market_access`

章节结构：

1. 交易所和券商的角色。
2. 订单类型：市价、限价、止损等只做概念层，不做交易教程。
3. 成本：佣金、spread、申赎费、税费、管理费。
4. 结算和流动性。
5. 账户权限和投资者适当性。
6. A 股、港股、美股、基金账户、QDII/跨境产品的边界。

必备图表：

- 交易生命周期：下单 -> 撮合/申赎 -> 成交 -> 结算 -> 持有/披露。
- “产品费用”和“交易费用”分层图。

核心来源：

- 上交所股票投资一件事。
- 深交所投教中心。
- SEC / FINRA 产品资料。

### Part 5 / 公司与证券分析

#### Chapter 06: 股票、公司与信息披露

本章解决：

- 股票不是红绿数字，而是公司所有权的一种证券表达。
- 公司研究需要业务、财务、估值、竞争、治理和披露。
- 本章不做荐股，只教如何读材料。

知识对象：

- `common_stock`
- `preferred_stock`
- `shareholder_rights`
- `market_cap`
- `income_statement`
- `balance_sheet`
- `cash_flow_statement`
- `annual_report`
- `quarterly_report`
- `valuation`
- `moat`
- `governance`

章节结构：

1. 股票代表什么权利。
2. 上市公司为什么披露，披露材料在哪里。
3. 三大财务报表只做阅读框架。
4. 业务模式：收入、成本、客户、竞争、行业周期。
5. 估值不是一个神奇数字，而是预期、现金流和风险的表达。
6. 个股风险为什么高于分散基金。

必备练习：

- 选择一家熟悉公司，只写业务模型，不写买卖判断。
- 找年报中的三项：收入来源、主要风险、管理层讨论。

后续图：

- `svg_06_company_disclosure_map`

核心来源：

- Investor.gov Stocks。
- SEC EDGAR / 公司披露入口。
- 交易所投教与规则。

### Part 6 / 组合构建

#### Chapter 07: 组合构建

本章解决：

- 组合不是产品列表，而是一组约束和暴露。
- 资产配置、分散化、再平衡、现金流、期限、费用和税共同决定组合形态。
- 不给用户具体比例，只教框架。

知识对象：

- `goal`
- `time_horizon`
- `risk_budget`
- `asset_allocation`
- `diversification`
- `rebalancing`
- `contribution`
- `withdrawal`
- `cost_drag`
- `tax_drag`

章节结构：

1. 从目标和期限到资产配置。
2. 风险预算与资产暴露。
3. 分散化：跨资产、跨行业、跨地区、跨币种。
4. 再平衡：为什么不是频繁交易。
5. 费用和税对长期结果的影响。
6. 压力测试：如果下跌、失业、汇率波动、流动性下降怎么办。

必备图表：

- 组合构建流程图。
- 风险暴露矩阵。
- 再平衡前后示意图。

核心来源：

- SEC Asset Allocation Guide。
- Investor.gov Asset Allocation。
- FINRA Risk。

### Part 7 / 策略和学派

#### Chapter 08: 投资学派与策略地图

本章解决：

- 不同投资学派回答不同问题。
- 指数投资、价值投资、成长/主题投资、因子/量化、主动管理、短线交易不是同一难度层。
- 读书和策略学习不能直接变成产品购买。

知识对象：

- `index_investing`
- `bogleheads`
- `active_management`
- `value_investing`
- `growth_investing`
- `thematic_investing`
- `factor_investing`
- `quantitative_strategy`
- `trading`
- `market_timing`

章节结构：

1. 策略地图：每个学派相信什么。
2. 每种策略需要什么能力和证据。
3. 常见失败模式：过度自信、过拟合、费用拖累、主题过热。
4. 书籍路线：每本书适合解决什么问题。
5. 不同地区和账户下，学派不能照搬产品。

必备图表：

- 投资学派地图。
- 策略难度与证据门槛矩阵。

核心来源：

- Bogleheads 作为社区哲学和书籍路径来源。
- SEC / FINRA 用于校验产品和风险。
- 本地 `references/research/06_books_and_investing_schools.md`。

### Part 8 / 数据与工具

#### Chapter 09: 数据、工具与回测

本章解决：

- 数据和回测是学习工具，不是赚钱证明。
- 任何策略图都必须考虑数据口径、幸存者偏差、交易成本、滑点、过拟合和样本外验证。
- 不接实盘，不提供自动下单。

知识对象：

- `market_data`
- `data_vendor`
- `data_license`
- `survivorship_bias`
- `lookahead_bias`
- `transaction_cost`
- `slippage`
- `backtest`
- `out_of_sample`
- `paper_trading`
- `automation_boundary`

章节结构：

1. 数据从哪里来：交易所、基金公司、数据供应商、开源库。
2. 数据为什么会错：复权、缺失、延迟、口径变化、许可。
3. 回测的结构：数据、信号、执行、成本、组合曲线。
4. 为什么回测会骗人。
5. 工具地图：AKShare、VectorBT、Backtrader、Qlib、vn.py 只作为学习对象。
6. 禁止实盘接口和收益承诺。

必备练习：

- 同一只产品用两个数据源对比字段差异。
- 做一个“买入并持有 vs 频繁交易”的概念模拟，只讨论成本和假设。

后续图：

- `svg_09_backtest_failure_modes`

核心来源：

- 官方工具文档和本地 `references/research/04_open_source_tools_review.md`。

### Part 9 / 社媒与叙事

#### Chapter 10: 社媒叙事拆解实验室

本章解决：

- 社媒不是事实来源，但是真实市场情绪和叙事传播场。
- 要训练用户把一句话拆成规则、数据、观点、情绪、营销。
- X、Reddit、Bogleheads、短视频、KOL 内容只作为训练材料。

知识对象：

- `claim_type`
- `rule_claim`
- `data_claim`
- `opinion_claim`
- `emotion_signal`
- `marketing_signal`
- `social_proof`
- `fomo`
- `narrative`
- `verification_path`

章节结构：

1. 社媒内容的五类成分。
2. 社区共识和官方规则什么时候一致，什么时候冲突。
3. 资金流向和市场叙事：看到热度不等于买入理由。
4. 主题投资和产业叙事：好产业、好公司、好价格、好产品是四件事。
5. 观点拆解练习。

必备练习：

```text
给一段帖子：
1. 标出事实、观点、情绪、营销。
2. 找至少一个更高等级来源验证。
3. 写出该观点没有回答的风险问题。
4. 判断它适合放进“观察记录”还是“决策依据”。
```

后续图：

- `svg_10_claim_dissection_ladder`
- `svg_10_social_hype_to_evidence_flow`

核心来源：

- Bogleheads / Reddit 作为社区样本。
- ICI、Morningstar、Vanguard 等作为趋势和机构观点样本。
- 官方投教作为校验层。

### Part 10 / 地区与规则边界

#### Chapter 11: 地区规则与边界

本章解决：

- 全球知识可以学习，但产品、账户、税务、适当性和交易规则不能跨地区照搬。
- 中国市场、美国市场、港股、基金、ETF、QDII、银行理财、加密 ETP 都需要不同规则。
- 未确认地区和账户前，不进入具体执行步骤。

知识对象：

- `jurisdiction`
- `account_type`
- `tax_rule`
- `market_access`
- `currency`
- `suitability`
- `disclosure_rule`
- `cross_border`
- `product_availability`

章节结构：

1. 为什么规则边界重要。
2. 中国境内：A 股、公募基金、ETF、投资者适当性、交易费用。
3. 美国语境：SEC、FINRA、Investor.gov、EDGAR、ETF/Mutual Fund 文件。
4. 跨境产品：QDII、港股通、海外 ETF、外汇和税务需要 separate review。
5. `needs_review` 标记规则。

必备表格：

| 问题 | 可以学习的全球知识 | 必须本地确认的事项 |
| --- | --- | --- |
| ETF 是什么 | 产品结构、NAV、费用、跟踪误差 | 是否可买、费用、税、账户权限 |
| 股票是什么 | 股东权利、财报、公司分析 | 交易规则、涨跌幅、税费、披露制度 |
| 指数投资 | 分散、低成本、长期框架 | 可用产品、币种、跟踪误差、税务 |

后续图：

- `svg_11_region_rule_boundary_map`

核心来源：

- 上交所、深交所、中国投资者网、AMAC。
- SEC、FINRA、Investor.gov。

### Part 11 / 实践系统

#### Chapter 12: 实践系统与 Reference Shelf

本章解决：

- 用户读完白皮书后如何继续学习，而不是马上交易。
- 如何使用参考入口、术语表、真实材料阅读任务、笔记模板。
- 如何给后续网站扩展模块。

知识对象：

- `reference_shelf`
- `source_card`
- `glossary`
- `reading_task`
- `case_file`
- `practice_log`
- `review_cycle`

章节结构：

1. Reference Shelf 分类。
2. 每个来源适合回答什么问题。
3. 产品文件阅读模板。
4. 社媒观点拆解模板。
5. 学习日志和复盘模板。
6. 后续 SVG 和交互开发清单。

Reference Shelf 分类：

| Shelf | 放什么 | 用来做什么 | 不能用来做什么 |
| --- | --- | --- | --- |
| Official Investor Education | Investor.gov、SEC、FINRA | 概念和规则骨架 | 个性化产品建议 |
| Regulator / Exchange Rules | 上交所、深交所、AMAC、中国投资者网 | 本地市场规则 | 预测收益 |
| Product Documents | 招募说明书、年报、股东报告、基金页面 | 读产品结构和费用 | 单看历史收益 |
| Books And Schools | 书籍、投资学派 | 理解思想框架 | 直接照搬组合 |
| Community As Training | Bogleheads、Reddit、X 样本 | 训练观点拆解 | 作为事实依据 |
| Tool Documentation | AKShare、VectorBT 等 | 学习数据和回测结构 | 证明策略能赚钱 |

后续图：

- `svg_12_reference_shelf_system`

## 5. 旧 M00-M95 的新映射

旧模块不要直接作为新版章节。建议映射如下：

| 旧模块 | 新位置 | 处理方式 |
| --- | --- | --- |
| M00 财务安全 | Chapter 00 / Chapter 03 / Chapter 07 | 降级为约束参数和实践模板，不再做网站主开场 |
| M10 风险画像 | Chapter 03 | 扩展为风险 taxonomy 和风险预算 |
| M20 资产配置 | Chapter 07 | 扩展为组合构建 |
| M30 基金/ETF/指数 | Chapter 04 | 作为核心章，显著扩写 |
| M40 股票和企业 | Chapter 06 | 扩展为披露、财报、业务和估值框架 |
| M50 风险红旗 | Chapter 03 / Chapter 10 | 分成风险机制和叙事拆解 |
| M60 工具实验室 | Chapter 09 | 保留但后置，不接实盘 |
| M70 全球趋势雷达 | Chapter 10 | 从趋势展示改为叙事拆解实验室 |
| M80 书籍和学派 | Chapter 08 | 升级为策略地图 |
| M90 实践闭环 | Chapter 12 | 升级为实践系统 |
| M95 市场边界 | Chapter 11 | 升级为地区规则与边界 |

## 6. 每章内容密度要求

每个 Chapter 至少包含：

- 1 个章节问题：本章到底解决什么。
- 8-15 个知识对象：可被术语表和图谱复用。
- 1 张主 SVG 图：后续单独设计，不用旧 Mermaid 换色。
- 1 张对比表或矩阵。
- 1 个真实材料阅读任务。
- 1 个误区清单。
- 1 个判断流程。
- 5-10 个 Reference Shelf 入口。
- 1 段“本章不回答什么”。

每个 Section 的写法：

```text
01 定义
02 机制
03 容易混淆的概念
04 如何读真实材料
05 误区
06 判断流程
07 练习
08 Reference
```

禁止只写：

```text
一句话解释 + 三个关键词 + 一个按钮
```

## 7. 后续 SVG 生成清单

SVG 生成必须等本知识框架确认后再派 agent。建议拆成 12 张核心图：

| SVG ID | 对应章 | 图的任务 |
| --- | --- | --- |
| `svg_home_whitepaper_toc_atlas` | 首页 | 目录式知识全景，不放长文 |
| `svg_01_market_ecosystem` | Ch01 | 市场角色系统图 |
| `svg_02_asset_class_layer_stack` | Ch02 | 资产类别 vs 产品包装 |
| `svg_03_risk_taxonomy` | Ch03 | 风险分类和传导机制 |
| `svg_04_fund_etf_product_mechanics` | Ch04 | 基金/ETF 运作和费用 |
| `svg_05_market_trade_lifecycle` | Ch05 | 下单、交易、结算、持有 |
| `svg_06_company_disclosure_map` | Ch06 | 公司、披露、财报、股东 |
| `svg_07_portfolio_construction_flow` | Ch07 | 目标、期限、配置、再平衡 |
| `svg_08_strategy_school_map` | Ch08 | 投资学派地图 |
| `svg_09_backtest_failure_modes` | Ch09 | 回测失真机制 |
| `svg_10_claim_dissection_ladder` | Ch10 | 社媒观点到证据的拆解流程 |
| `svg_11_region_rule_boundary_map` | Ch11 | 全球知识和本地规则边界 |
| `svg_12_reference_shelf_system` | Ch12 | 来源书架和证据账本 |

风格要求：

- 单图单主题。
- 黑白灰为主，极少量风险色。
- 不用“换色 Mermaid”冒充设计。
- 每张图要先写 `visual_brief`，再生成 SVG。
- SVG 内文字短，解释放章节正文。

## 8. 第一轮内容生产分工建议

确认知识结构后，再派 sub-agent：

| Agent | 分工 | 写入位置 |
| --- | --- | --- |
| Content Agent A | Chapter 01-03：系统、资产、风险 | `content/whitepaper/chapters/01-03_*.md` |
| Content Agent B | Chapter 04-06：基金 ETF、交易、股票披露 | `content/whitepaper/chapters/04-06_*.md` |
| Content Agent C | Chapter 07-09：组合、策略、工具 | `content/whitepaper/chapters/07-09_*.md` |
| Content Agent D | Chapter 10-12：社媒、地区、实践和 Reference | `content/whitepaper/chapters/10-12_*.md` |
| Visual Agent | 只在内容确认后写每张图的 visual brief 和 SVG | `content/whitepaper/visual_briefs/` 和 `site/assets/svg/` |

主线程职责：

- 统一术语。
- 审核来源等级。
- 防止内容变成荐股或产品推荐。
- 防止页面重新变成首页堆叠。

## 9. 验收标准

知识结构通过的标准：

- 用户打开首页，第一眼看到的是白皮书目录，不是卡片墙。
- 点击目录能进入独立章节视图。
- 每个章节都有足够密度可阅读，不是浅层提醒。
- 财务安全内容不再主导全站，只作为投资系统参数。
- 基金/ETF、股票、市场机制、组合、策略、工具、社媒、地区规则都有独立章节。
- 每个章节都有后续 SVG 设计任务。
- Reference Shelf 是一级入口，不是隐藏抽屉。
- 所有关键结论可追溯，但 provenance 不堆在用户首页。

## 10. 当前需要用户确认的问题

1. 是否认可这 12 章作为新版网站的主知识结构。
2. 首页是否采用“白皮书目录 + 知识全景图 + Reference Shelf 入口”的结构。
3. 是否同意把旧 M00/M10 的财务安全内容降级，不再作为开场主线。
4. 是否先扩写 Chapter 04 “基金、ETF 与产品结构”作为第一章样板，因为它最能体现白皮书密度。
5. SVG 是否按本稿的 13 张图清单分批生成。

