# 第十章 Reference Shelf

status: draft_v1
source_scope: source navigation layer for readers; includes official investor education, regulators, exchanges, product documents, company disclosures, data sources, books, communities and tools with explicit reliability labels.

## 本章解决什么

本章解决“我应该从哪里查”的问题。

投资学习不是把所有链接堆在一起。不同来源解决不同问题：

- 官方投教解释基础概念和风险。
- 监管与交易所规则确认制度边界。
- 产品文件解释一个基金、ETF 或投资产品到底如何运作。
- 公司披露解释一家公司的业务、财务和风险。
- 数据源帮助核查价格、持仓、宏观和行业事实。
- 书籍与学派帮助建立长期框架。
- 社区和社媒只适合训练问题识别与观点拆解。
- 工具文档帮助学习数据处理和回测，但不能证明策略会赚钱。

Reference Shelf 的目标是让读者知道：什么时候读哪一类来源，能拿它证明什么，不能拿它做什么。

## 本章不回答什么

本章不提供书单排名、基金榜单、KOL 推荐名单、券商推荐、数据供应商采购建议或工具选型结论。

本章不回答：

- 哪本书最好。
- 哪个网站最权威到可以替代其他来源。
- 哪个数据源一定准确。
- 哪个社区观点最值得跟随。
- 哪个开源工具能让策略盈利。

Reference Shelf 是导航架，不是推荐榜。

## 本章知识对象

- `reference_shelf`
- `source_card`
- `source_reliability`
- `claim_credibility`
- `constraint_strength`
- `official_investor_education`
- `regulator_rule`
- `exchange_rule`
- `product_document`
- `company_disclosure`
- `industry_statistics`
- `market_data`
- `book_school`
- `community_training`
- `tool_documentation`

## 概念地图说明

本章主图建议命名为 `svg_reference_shelf_system`。

图的结构应像一个资料架，而不是链接墙：

```text
Reference Shelf
  -> Learn: 官方投教、书籍、课程
  -> Verify Rules: 监管、交易所、税务、结算
  -> Verify Product: prospectus、KID、KFS、基金合同、费用表
  -> Verify Company: annual report、10-K、公告、财报
  -> Verify Data: 交易所、官方统计、行业协会、宏观数据
  -> Train Judgment: 社区、社媒、论坛、案例
  -> Learn Tools: API 文档、回测框架、数据工具
```

每个来源卡片应包含四个读者可见字段：

- `用来解决什么`
- `什么时候读`
- `不能拿来做什么`
- `可信度标签`

## 核心机制

### 1. 来源不是越多越好，而是层级要对

一个来源能不能用，取决于它和问题的关系。

例如：

- 要确认“某交易规则是否存在”，优先读监管、交易所或结算机构，而不是社媒解释。
- 要确认“某基金怎么收费”，优先读产品文件，而不是收益榜单。
- 要确认“某公司风险因素”，优先读年报、招股书、10-K、10-Q 或交易所公告。
- 要理解“长期指数投资思想”，可以读书籍和学派材料，但不能把书籍当成具体产品建议。
- 要观察“新手常犯什么错”，社区很有用，但不能把热帖当事实依据。

### 2. 三个标签分开打分

本项目沿用三分法：

- `source_reliability`：来源主体是否可靠。例如监管机构、交易所、行业协会、公司披露、商业媒体、社区。
- `claim_credibility`：这条具体主张是否被来源支持。一个可靠机构也可能在宣传材料中只讲部分事实。
- `constraint_strength`：错误陈述会受到多强的法律、监管、审计、声誉或社区约束。

建议读者不要只写“来源可靠”。更好的写法是：

```text
source_reliability: A
claim_credibility: 1-2
constraint_strength: C5
note: 监管或法定披露来源，可用于规则或文件事实核验；不代表产品适合个人。
```

### 3. 同一个来源可以在一个问题上强，在另一个问题上弱

例子：

- SEC Investor.gov 很适合解释美国投资者教育、诈骗识别、基金基础和披露入口，但不能告诉中国内地账户如何纳税。
- 交易所页面适合查交易制度、上市产品和公告入口，但不能替代个人税务判断。
- 基金招募说明书适合查投资目标、费用和风险，但不能证明未来收益。
- 行业协会统计适合看行业规模和结构，但不能直接生成买卖结论。
- 社区帖子适合发现真实困惑和常见误区，但不能证明事实。
- 回测工具文档适合学习数据和策略实验，但不能证明实盘会赚钱。

### 4. Reference Shelf 要服务阅读路径

一个章节底部的 Reference Shelf 不应该堆 30 个链接。更好的做法是：

- 本章只列最相关的 5-10 个入口。
- 把来源按问题分类。
- 每个链接旁边写清楚“读它干什么”。
- 对社媒、社区和商业资料明确弱证据标签。
- 对可能变化的规则标记 `needs_review`。

## 对比表 / 矩阵

| 来源类别 | 解决什么 | 什么时候读 | 不能拿来做什么 | 可信度标签建议 |
| --- | --- | --- | --- | --- |
| 官方投教 | 基础概念、风险、诈骗识别、投资者保护 | 初学某主题或遇到高风险宣传时 | 不能替代个人建议或产品选择 | A / 1-2 / C4-C5 |
| 监管规则 | 法律边界、销售规则、披露义务、适当性 | 涉及地区、账户、产品合规和投资者保护时 | 不能简化成“允许就适合” | A / 1 / C5 |
| 交易所 / 结算机构 | 交易机制、公告入口、结算、市场基础设施 | 查交易时间、结算、上市产品、公告时 | 不能替代税务和产品风险判断 | A / 1-2 / C5 |
| 产品文件 | 投资目标、费用、风险、持仓、流动性 | 读任何基金、ETF、结构化或复杂产品前 | 不能证明未来收益或适合个人 | A-B / 1-2 / C4-C5 |
| 公司披露 | 业务、财务、风险因素、治理、重大事项 | 分析股票或公司债相关问题时 | 不能单独得出价格便宜或应买入 | A-B / 1-2 / C4-C5 |
| 行业统计 / 数据源 | 市场规模、资金流、宏观、价格、持仓 | 核查数据 claim 和背景趋势时 | 不能用单一指标推出结论 | A-B / 1-3 / C3-C4 |
| 书籍与学派 | 长期框架、投资哲学、行为认知 | 建立世界观和方法论时 | 不能当成当下产品建议 | B / 2-3 / C2-C3 |
| 社区 / 社媒 | 发现问题、训练拆解、观察情绪 | 做第八章训练或收集误区时 | 不能作为事实依据和行动依据 | C-D / 3-4 / C1 |
| 工具文档 | 学习数据接口、回测、可视化和研究流程 | 做第七章数据与工具练习时 | 不能证明策略盈利或替代合规系统 | B / 2-3 / C2-C4 |

## 如何读真实材料

Reference Shelf 的阅读方式是“带问题找来源”，不是“随机收藏链接”。

### 读官方投教

适合问题：

- 什么是资产配置、分散化、基金、ETF、风险、诈骗。
- 为什么收益和风险不能分开看。
- 如何识别保本高收益、社媒诈骗和未经验证的投资建议。

不要拿来做：

- 具体产品选择。
- 个人仓位建议。
- 跨地区税务结论。

### 读监管与交易所规则

适合问题：

- 某类产品是否有正式规则入口。
- 交易、披露、销售、适当性和结算由谁负责。
- 一个宣传说法是否违反基本投保逻辑。

不要拿来做：

- 直接判断产品回报。
- 省略产品文件阅读。
- 替代持牌专业意见。

### 读产品文件

适合问题：

- 产品到底投什么。
- 费用怎么收。
- 风险怎么写。
- 流动性和申赎如何安排。
- 指数、持仓、杠杆、衍生品和跟踪误差如何说明。

不要拿来做：

- 证明未来收益。
- 证明“适合所有新手”。
- 只读收益展示，不读风险因素。

### 读公司披露

适合问题：

- 公司如何赚钱。
- 财务报表如何变化。
- 风险因素和重大事项是什么。
- 管理层如何解释业务。

不要拿来做：

- 单凭公司好就推出股票好。
- 单凭财报增长就推出价格合理。
- 忽略估值、竞争、周期和治理风险。

### 读社区和社媒

适合问题：

- 新手常被什么概念误导。
- 哪些话术正在流行。
- 哪些问题值得回到官方来源核查。

不要拿来做：

- 事实证据。
- 产品推荐。
- 跟单依据。
- 收益承诺。

### 读工具文档

适合问题：

- 数据字段怎么取。
- 回测框架怎么组织。
- 如何复现实验和记录假设。

不要拿来做：

- 实盘自动交易。
- 策略盈利证明。
- 跳过数据质量和合规检查。

真实材料阅读任务：

选择一个你正在学习的主题，例如 ETF、股票披露、社媒诈骗、地区规则或回测工具。为它建立一个 source card：

| 字段 | 填写 |
| --- | --- |
| source_name | 来源名称 |
| url_or_path | URL 或本地路径 |
| source_category | 官方投教 / 监管 / 交易所 / 产品文件 / 公司披露 / 数据 / 书籍 / 社区 / 工具 |
| use_for | 用它解决什么 |
| read_when | 什么时候读 |
| do_not_use_for | 不能拿来做什么 |
| source_reliability | A/B/C/D |
| claim_credibility | 1/2/3/4 |
| constraint_strength | C1-C5 |
| last_checked | 日期 |
| needs_review | 是 / 否，以及原因 |

## 常见误区

- 收藏了很多链接，却不知道每个链接解决什么问题。
- 把权威来源里的某一句话脱离地区和产品语境使用。
- 只看解释型网页，不看法定披露文件。
- 只看基金和公司宣传页，不看费用、风险和限制。
- 把行业统计当作投资结论。
- 把书籍中的长期原则改写成短期操作。
- 把社区共识当作事实。
- 把工具文档当成赚钱系统说明书。
- 只记录 URL，不记录访问日期和使用目的。
- 规则更新后仍沿用旧笔记。

## 判断流程

```text
我有一个问题
  -> 问题类型是什么？
      -> 概念学习：官方投教 / 书籍
      -> 地区规则：监管 / 交易所 / 税务 / 结算
      -> 产品核查：产品文件 / 发行人披露 / 交易所页面
      -> 公司事实：公司公告 / 年报 / EDGAR / 交易所披露
      -> 数据核查：官方数据 / 交易所 / 行业协会 / 数据源文档
      -> 社媒观点：第八章拆解流程
      -> 工具学习：工具文档 / 示例 / 数据质量说明
  -> 这个来源能直接回答问题吗？
      -> 不能：换来源类别
  -> 这个来源能证明到什么程度？
      -> 只保留它能证明的部分
  -> 是否涉及地区、税务、适当性或实时规则？
      -> 是：标记 needs_review 并查官方入口
  -> 是否开始形成买卖冲动？
      -> 是：回到风险系统和产品文件，不输出操作建议
```

## 练习任务

1. 从本项目已有来源中选 8 个，分别归类到官方投教、监管、交易所、产品文件、公司披露、数据源、社区训练、工具文档。
2. 为每个来源写一句“不能拿来做什么”。
3. 选择一个社媒观点，要求自己至少找到两个更高等级来源。如果找不到，结论只能写 `needs_review` 或“训练材料”。
4. 建立一个 `reference_shelf_review_log`，每次更新来源时记录：
   - 来源名称。
   - 上次检查日期。
   - 本次是否仍可访问。
   - 页面是否改版。
   - 规则是否可能变化。
   - 是否需要更新章节正文。

## 本章 Reference Shelf

官方投教与投资者保护：

- SEC Investor.gov, https://www.investor.gov/
- FINRA Investor Insights, https://www.finra.org/investors
- 中国投资者网, https://www.investor.org.cn/
- 上海证券交易所投资者教育, https://one.sse.com.cn/
- 深圳证券交易所投资者教育, https://investor.szse.cn/
- 香港 IFEC, https://www.ifec.org.hk/
- UK FCA Consumers, https://www.fca.org.uk/consumers

监管、交易所与地区规则：

- SEC, https://www.sec.gov/
- FINRA BrokerCheck, https://brokercheck.finra.org/
- 中国证监会, https://www.csrc.gov.cn/
- 中国证券登记结算有限责任公司, https://www.chinaclear.cn/
- SFC, https://www.sfc.hk/
- HKEX, https://www.hkex.com.hk/
- ESMA, https://www.esma.europa.eu/
- European Commission PRIIPs, https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/key-information-documents-packaged-retail-and-insurance-based-investment-products-priips_en
- FCA, https://www.fca.org.uk/

披露、数据与工具入口：

- SEC EDGAR, https://www.sec.gov/edgar
- FRED, https://fred.stlouisfed.org/
- ICI Fact Book, https://www.ici.org/topics/fact-book
- AKShare, https://github.com/akfamily/akshare
- vectorbt, https://vectorbt.dev/
- Backtrader, https://www.backtrader.com/
- Microsoft Qlib, https://github.com/microsoft/qlib

社区训练和书籍学派入口：

- Bogleheads, https://www.bogleheads.org/
- Reddit r/personalfinance Wiki, https://www.reddit.com/r/personalfinance/wiki/
- Open Library, https://openlibrary.org/

## needs_review

- Reference Shelf 应定期检查链接可访问性、页面改版、规则更新和来源用途是否变化。
- 社区、社媒、商业媒体和工具项目的可信度随时间变化，不能一次评级永久沿用。
- 若后续加入具体产品文件样本，需要记录下载日期、产品版本、适用地区和是否已被新文件替代。
- 若网站上线为公开页面，Reference Shelf 应把“读者入口”和“维护评分细节”分层展示，避免首页变成内部来源审计表。
