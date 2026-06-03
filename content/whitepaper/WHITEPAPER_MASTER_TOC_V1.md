# Investment Learning Whitepaper Master TOC V1

date: 2026-05-31
status: user_confirmation_needed
scope: master table of contents, page model, SVG planning
do_not_touch: `site/`

## 本文件用途

这是给用户确认的主目录，不是网站实现稿。

当前结论：

- 暂停继续改 `site/`。
- 首页必须是“目录 + 跳转入口”，不是正文堆叠页。
- 旧 M00-M95 不再作为新版页面结构，只作为素材映射。
- 新版主线从“市场如何运行、产品如何构成、信息如何验证”展开。
- 风险、安全、反诈不再做开场主轴，而进入风险系统、地区规则和附录。
- SVG 在知识结构确认后再逐章生成，不能把旧图换色。

## 1. 页面结构

```text
Home / Whitepaper TOC
  只放总目录、知识全景图、阅读路径、Reference Shelf 入口

Chapter Page
  一个章节一个页面或一个独立路由视图
  每章有固定目录、主图、正文、表格、练习、参考入口

Reference Shelf
  官方投教、监管规则、产品文件、公司披露、数据源、书籍、社区训练、工具文档

Appendix
  术语表、文件阅读模板、风险核查清单、数据字段字典、SVG 图谱清单
```

如果后续仍用单页静态网站，也必须模拟独立页面：

```text
index -> #toc
点击目录 -> #funds-etfs-products
返回目录 -> #toc
Reference -> #reference-shelf
```

## 命名规则

读者看到的章节名采用中文自然顺序：

```text
导读
第一章 市场机制
第二章 资产类别
第三章 基金 / ETF / 指数产品
...
第十章 Reference Shelf
附录
```

内部文件名和链接可以使用 `ch01_market_mechanism` 这类稳定 slug，只用于排序、引用和后续构建，不作为页面标题展示。

## 主目录

### 导读 使用说明与总目录

解决：

- 本站怎么读：目录页、章节页、图解页、Reference Shelf。
- 如何区分规则、披露文件、数据、研究、观点、营销。
- 如何选择地区语境：美国、中国内地、香港、欧盟/英国、仅学习。

小节：

- 本站回答什么，不回答什么。
- 页面导航和锚点规则。
- 证据分层和来源标签。
- 地区选择器。

图：

- `svg_whitepaper_navigation_system`

### 第一章 市场机制

解决：

- 投资市场如何运行。
- 交易所、券商、做市商、托管、清算和监管分别扮演什么角色。
- 用户看到的价格、订单、成交、结算和费用从哪里来。

小节：

- 一级市场、二级市场、交易所、券商、做市商、托管与清算。
- 订单类型、买卖价差、流动性、成交、滑点。
- 交易时间、停牌、涨跌限制、结算、公司行动。
- 费用、税费、佣金、点差、隐性交易成本。
- 信息披露、监管、利益冲突与投资者保护。

知识对象：

- `exchange`
- `broker`
- `market_maker`
- `order_book`
- `market_order`
- `limit_order`
- `bid_ask_spread`
- `liquidity`
- `settlement`
- `trading_cost`

图：

- `svg_market_mechanism_map`
- `svg_trade_lifecycle`

### 第二章 资产类别

解决：

- 现金、债券、股票、基金、ETF、REITs、商品、衍生品、加密相关资产分别是什么。
- 资产类别、证券形式、产品包装不能混为一谈。
- 每类资产的收益来源、风险来源、流动性、披露材料和适用地区。

小节：

- 现金与货币市场工具。
- 债券：利率、久期、信用、收益率曲线。
- 股票：权益、分红、回购、稀释、估值。
- 基金、ETF、指数产品。
- REITs、商品、外汇、衍生品、加密资产：只作复杂资产入口。
- 资产类别对比表。

知识对象：

- `cash_equivalent`
- `bond`
- `duration`
- `credit_risk`
- `equity`
- `fund`
- `etf`
- `reit`
- `commodity`
- `derivative`
- `crypto_asset`

图：

- `svg_asset_class_layer_stack`
- `svg_asset_vs_product_packaging`

### 第三章 基金 / ETF / 指数产品

解决：

- 基金、ETF、指数基金、ETP 如何构成。
- ETF 的 NAV、iNAV、申赎、二级市场、折溢价、跟踪误差是什么。
- 如何读基金文件，而不是看榜单。

小节：

- 公募基金、共同基金、开放式基金、封闭式基金、ETF、ETP。
- 主动、被动、指数、目标日期、货币、债券、股票、行业主题。
- ETF 机制：NAV、iNAV、申赎、二级市场、折溢价、跟踪误差。
- 费用表、持仓、投资目标、风险、流动性、税务分配。
- 如何读基金文件：招募说明书、基金合同、产品资料概要、年报/半年报。
- 文件阅读实验室，不做榜单。

知识对象：

- `mutual_fund`
- `open_end_fund`
- `closed_end_fund`
- `etf`
- `etp`
- `index_fund`
- `nav`
- `inav`
- `premium_discount`
- `tracking_error`
- `expense_ratio`
- `prospectus`

图：

- `svg_fund_etf_mechanics`
- `svg_fee_table_reader`

### 第四章 股票与公司

解决：

- 股票到底代表什么。
- 如何从公司、业务、财报、披露和估值理解股票。
- 公司好、股票好、价格好是三件事。

小节：

- 股票代表什么权益。
- 公司商业模式、行业结构、竞争、收入、成本。
- 三张表：利润表、资产负债表、现金流量表。
- 年报 / 10-K / 10-Q / 8-K / A 股公告怎么读。
- 风险因素、管理层讨论、审计意见、治理、关联交易。
- 公司好、股票好、价格好是三件事。

知识对象：

- `common_stock`
- `shareholder_rights`
- `business_model`
- `income_statement`
- `balance_sheet`
- `cash_flow_statement`
- `annual_report`
- `valuation`
- `governance`
- `dilution`

图：

- `svg_company_disclosure_map`
- `svg_stock_company_price_triangle`

### 第五章 投资组合与策略框架

解决：

- 投资组合不是产品列表，而是目标、期限、风险、费用、税和暴露的组合。
- 主动、被动、指数、价值、成长、质量、动量、红利等策略回答不同问题。
- 策略能解释什么，不能证明什么。

小节：

- 风险收益、期限、分散化、再平衡。
- 主动 vs 被动，指数、价值、成长、质量、动量、红利。
- 资产配置、风险预算、基准、跟踪误差。
- 学派地图：Bogleheads、有效市场、价值投资、行为金融、量化系统。
- 策略评估：能解释什么，不能证明什么。

知识对象：

- `asset_allocation`
- `diversification`
- `rebalancing`
- `risk_budget`
- `benchmark`
- `active_management`
- `passive_investing`
- `value_investing`
- `growth_investing`
- `factor_investing`

图：

- `svg_portfolio_construction_flow`
- `svg_strategy_school_map`

### 第六章 风险系统

解决：

- 风险从“小心亏钱”升级为系统分类和核查流程。
- 市场、信用、利率、汇率、流动性、杠杆、集中、行为、模型、数据、销售误导和地区规则风险如何识别。
- 反诈常识只作为风险系统的一部分。

小节：

- 市场风险、信用风险、利率风险、汇率风险、流动性风险。
- 集中、杠杆、衍生品、对手方、运营、监管、税务风险。
- 行为风险：FOMO、过度自信、追涨杀跌、叙事绑架。
- 产品风险：费用、锁定期、流动性、信息不透明、销售误导。
- 风险分类与核查流程。

知识对象：

- `market_risk`
- `credit_risk`
- `interest_rate_risk`
- `currency_risk`
- `liquidity_risk`
- `leverage_risk`
- `concentration_risk`
- `behavioral_risk`
- `model_risk`
- `sales_misrepresentation`

图：

- `svg_risk_taxonomy`
- `svg_risk_check_flow`

### 第七章 数据与工具

解决：

- 数据从哪里来，字段是什么意思，为什么会错。
- 回测为什么不是赚钱证明。
- 开源工具只作为学习工具，不接实盘。

小节：

- 数据来源分层：监管披露、交易所、基金文件、宏观、商业数据库、社区数据。
- 数据字段：价格、成交、复权、分红、持仓、NAV、财务报表、宏观指标。
- SEC EDGAR、FRED、交易所数据、基金披露、行业统计。
- 开源工具：AKShare、vectorbt、backtrader、Qlib 等只作为学习工具。
- 回测风险：幸存者偏差、未来函数、过拟合、交易成本、滑点、样本外失效。

知识对象：

- `market_data`
- `disclosure_data`
- `price_field`
- `adjusted_price`
- `holdings_data`
- `nav_data`
- `edgar`
- `fred`
- `backtest`
- `survivorship_bias`
- `lookahead_bias`
- `slippage`

图：

- `svg_data_source_ladder`
- `svg_backtest_failure_modes`

### 第八章 社媒观点拆解

解决：

- 社媒不是事实来源，但可用于训练观点拆解。
- 把内容拆成规则、事实、数据、预测、营销、情绪、个人经验。
- 社媒只做训练材料，不进入结论层。

小节：

- 观点类型：规则、事实、数据、预测、营销、情绪、个人经验。
- 证据阶梯：官方规则 > 披露文件 > 数据 > 研究 > 机构观点 > 社区 > 社媒。
- 拆解流程：它声称什么？证据在哪？利益冲突是什么？缺了哪些风险？
- 训练案例：AI、crypto、主题 ETF、收益截图、群聊带单、KOL 目标价。
- 社媒只做训练材料，不进入结论层。

知识对象：

- `claim_taxonomy`
- `evidence_ladder`
- `conflict_of_interest`
- `social_proof`
- `fomo`
- `marketing_claim`
- `data_claim`
- `opinion_claim`
- `verification_path`

图：

- `svg_claim_dissection_ladder`
- `svg_social_hype_to_evidence_flow`

### 第九章 地区规则

解决：

- 全球知识可以学习，但账户、税务、适当性、产品可得性和披露文件必须按地区确认。
- 美国、中国内地、香港、欧盟/英国的规则入口不同。

小节：

- 美国：SEC / FINRA / EDGAR / ETF 与基金披露。
- 中国内地：证监会、上交所、深交所、基金业协会、中国投资者网。
- 香港：SFC、HKEX、ETF、Stock Connect、跨境产品。
- 欧盟 / 英国：ESMA、FCA、PRIIPs、MiFID、投资者保护。
- 地区规则矩阵：账户、产品可得性、税务、结算、适当性、披露文件。

知识对象：

- `jurisdiction`
- `account_type`
- `tax_rule`
- `market_access`
- `suitability`
- `disclosure_rule`
- `cross_border_product`
- `product_availability`

图：

- `svg_region_rule_boundary_map`
- `svg_global_knowledge_local_rule_matrix`

### 第十章 Reference Shelf

解决：

- 给读者真正可进入的学习和查证入口。
- 每个来源说明“用来学什么、什么时候读、不能拿来做什么”。
- 来源评分细节不堆首页，进入维护层。

小节：

- 官方投教。
- 监管与交易所规则。
- 基金 / ETF / 产品文件。
- 公司披露与财报。
- 行业统计与数据源。
- 书籍与学派。
- 社区观点训练。
- 工具文档。

知识对象：

- `reference_shelf`
- `source_card`
- `official_investor_education`
- `regulator_rule`
- `product_document`
- `company_disclosure`
- `industry_statistics`
- `book_school`
- `community_training`
- `tool_documentation`

图：

- `svg_reference_shelf_system`

## 附录

```text
A 术语表
B 文件阅读模板
C 风险核查清单
D 数据字段字典
E SVG 图谱清单
F 来源评分维护规则
```

## 每章固定结构

每章必须包含：

- 本章解决什么问题。
- 本章不回答什么问题。
- 8-15 个知识对象。
- 1 张主 SVG 图。
- 1 张表格或矩阵。
- 1 个真实材料阅读任务。
- 1 个误区清单。
- 1 个判断流程。
- 章节底部 Reference Shelf。

每章页面顺序：

```text
Chapter Header / 章节标题
Chapter TOC / 本章目录
Figure / 主图
Definition / 定义
Mechanism / 机制
Compare / 对比或矩阵
How to Read Real Material / 如何读真实材料
Mistakes / 常见误区
Decision Flow / 判断流程
Practice / 练习
Reference Shelf / 参考入口
```

## 旧模块降级规则

| 旧内容 | 新位置 |
| --- | --- |
| M00 财务安全、预算、应急金 | `导读` 或附录自查，不再做白皮书主轴 |
| “1-2 万元怎么处理” | 案例，不作为全站叙事中心 |
| 反复强调“不构成投资建议” | 全站固定边界，不每章重复占正文密度 |
| 保本高收益、反诈常识 | 并入 `第六章 风险系统` 和 `第八章 社媒观点拆解` |
| 小狗钱钱、童话式比喻 | 阅读入口或注释，不进入核心知识结构 |
| 关卡、打卡、低龄任务语言 | 改成 docs-style 的章节、练习、模板 |
| Reddit/X 热点 | 训练案例，不进入事实正文 |
| 开源量化工具 | `第七章 数据与工具`，不做首页入口，不接实盘 |
| 测验题 | 每章 practice layer，不堆主页 |
| 来源评分细节 | Reference Shelf 和维护文档，正文只给简化标签 |

## 第一轮内容生产建议

确认本目录后再分工：

| Agent | 分工 | 输出 |
| --- | --- | --- |
| Content A | 导读、第一章、第二章 | 章节正文草稿 |
| Content B | 第三章、第四章 | 章节正文草稿 |
| Content C | 第五章、第六章、第七章 | 章节正文草稿 |
| Content D | 第八章、第九章、第十章 | 章节正文草稿 |
| Visual Brief Agent | 每章 visual brief | 不直接生成 SVG |
| SVG Agent | 按确认后的 visual brief 生成 SVG | 单图单主题 |

## 当前待确认

- 是否采用 `导读 + 第一章至第十章 + 附录` 作为新版主目录。
- 是否把“市场机制”放在第一主章。
- 是否把财务安全、1-2 万元、反诈常识降级为使用说明/附录/风险系统的一部分。
- 是否先扩写 `第三章 基金 / ETF / 指数产品` 作为第一章样板。
- 是否按本文件的 SVG 清单分批生成图。
