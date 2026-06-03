# V1 Reference Shelf

date: 2026-05-31
status: v1_content_structure
scope: V2 website reference entrance

## 1. Shelf Role

Reference Shelf 是 V2 网站的来源入口层，不是推荐清单、产品榜单或交易工具箱。

它只回答四个问题：

- 去哪学习。
- 去哪查证。
- 什么时候读。
- 不能拿它做什么。

它不回答：

- 买什么。
- 买多少。
- 什么时候买卖。
- 哪个产品收益更高。
- 哪个工具能稳定赚钱。

## 2. Data Shape

每个 shelf item 应保持下面的字段，后续可转成 `site/data/reference_shelf.json`：

```json
{
  "id": "reference_shelf_item_id",
  "title": "入口标题",
  "purpose": "这个入口解决什么学习或查证问题",
  "when_to_read": "适合在学习路线哪个阶段打开",
  "reliability_note": "来源可靠性与使用边界",
  "not_for": "明确不能拿它做什么",
  "source_ids": [],
  "source_group": "",
  "display_rules": []
}
```

## 3. Shelf Items

### 3.1 official_investor_education

title: 官方投教 / Investor Education

purpose: 建立投资学习的基础骨架：预算、应急金、风险、资产配置、分散化、基金基础和反诈风险意识。

when_to_read: 从 `M00_money_safety` 到 `M30_fund_basics` 都应优先打开；当用户还不知道一个概念是什么意思时，先读这里，不先看社区或工具。

reliability_note: 以监管机构、官方消费者教育、投资者教育和行业协会材料为主，`source_reliability` 通常较高；但不同国家或地区的账户、税制、可买产品和销售规则不能直接互相迁移。

not_for: 不能当成具体产品推荐，不能替用户判断资产配置比例，不能把美国投教里的产品语境直接套到中国账户或其他地区账户。

source_ids:

- `SRC-CFPB-001`
- `SRC-CONSUMER-001`
- `SRC-INVESTOR-001`
- `SRC-FINRA-001`
- `SRC-FINRA-002`
- `SRC-SEC-001`
- `SRC-AMAC-001`
- `SRC-AMAC-002`
- `SRC-INVESTORCN-001`
- `SRC-BOC-001`

display_rules:

- 首页只显示为一个低噪音入口：`先学基础 / Official education`。
- 模块页按主题筛选，不一次性展开所有链接。
- 显示一句边界提示：`官方投教帮助理解原则，不给个人化买卖建议。`
- 来源评分不在用户界面完整展开；完整评级留在 `docs/SOURCE_INVENTORY.md` 和研究文件。
- `SRC-BOC-001` 只能作为风险防范和反诈提醒补充，不能作为产品立场来源。

### 3.2 regulator_exchange_rules

title: 监管与交易所规则 / Rules And Market Basics

purpose: 查证“某类交易、产品销售或投资者适当性到底有什么硬规则”，帮助用户理解交易时间、费用、风险揭示、适当性、权利义务和信息披露。

when_to_read: 进入 `M10_risk_profile`、`M40_stock_basics`、`M50_red_flags` 前后打开；当页面提到“规则、适当性、风险揭示、交易机制、误导销售”时链接到这里。

reliability_note: 监管、政府、交易所和自律组织文件约束强，适合做规则层依据；但具体规则可能随市场、地区和时间变化，V2 网站应避免把规则写成永久不变的口号。

not_for: 不能用于判断某只证券或基金是否值得买，不能替代开户机构、基金合同、招募说明书或最新正式规则，不能把交易规则理解为收益保障。

source_ids:

- `SRC-NFRA-001`
- `SRC-SSE-001`
- `SRC-SZSE-001`
- `SRC-INVESTORCN-001`
- `SRC-AMAC-002`

display_rules:

- 用 `查规则` 而不是 `推荐市场` 作为入口文案。
- 规则入口应靠近风险、股票基础、适当性和反诈模块。
- 对有日期或版本的规则，显示 `以原文最新版本为准`。
- 对中国市场规则明确标注适用语境：`境内证券/基金/销售规则`。
- 不展示涨跌、行情、榜单或收益排名。

### 3.3 fund_etf_documents

title: 基金和 ETF 文件 / Fund And ETF Documents

purpose: 教用户读懂基金或 ETF 的正式材料：招募说明书、基金合同、产品资料概要、年报/半年报、费率说明、持仓披露、指数或跟踪标的说明。

when_to_read: `M30_fund_basics` 是主入口；当用户已经知道基金不是“稳赚工具”后，再把真实材料作为阅读练习。

reliability_note: 产品正式文件和行业数据比营销页面可靠，但文件可能复杂、更新频繁，且披露信息不等于未来表现承诺；商业机构数据可用于观察行业结构或流向，但要标注机构立场和方法限制。

not_for: 不能做成基金推荐、ETF 推荐、收益榜单或“抄作业清单”；不能只截取历史收益、规模或热点行业来诱导选择；不能用一个产品文件替用户判断适合度。

source_ids:

- `SRC-FINRA-002`
- `SRC-AMAC-001`
- `SRC-ICI-001`
- `SRC-MSTAR-001`

source_group: 产品正式披露文件，包括但不限于招募说明书、基金合同、产品资料概要、定期报告、费率表、指数编制说明和基金管理人公告。

display_rules:

- 显示为 `如何读文件`，不要显示为 `值得买的基金/ETF`。
- 只放阅读任务：例如“找费用、底层资产、风险等级、跟踪标的、流动性”，不放收益排名。
- 如果使用具体产品文件作为样本，必须标注 `reading_sample_only`。
- 模块页优先用表格拆解：`字段 -> 去哪里找 -> 为什么重要 -> 常见误读`。
- 对商业机构数据加 `机构数据/需交叉验证` 标记。

### 3.4 book_route

title: 书籍路线 / Books As Mental Models

purpose: 把书籍作为慢变量学习材料，用来理解投资学派、市场随机性、指数投资、长期主义、行为金融和金钱心理。

when_to_read: 基础模块读完后作为延伸阅读；适合在 `M20_asset_allocation`、`M30_fund_basics`、`M80_books_and_schools` 中出现。

reliability_note: 经典书籍能提供思维模型，但通常不是监管文件，版本、地区、作者立场和市场时期都会影响适用性；书籍观点需要与官方规则、产品文件和用户现实条件分开。

not_for: 不能当作具体产品建议，不能把某个作者或学派变成唯一正确答案，不能用书摘替代当前规则、税制、费用和产品文件。

source_ids:

- `SRC-BOOK-BOGLE-001`
- `SRC-BOOK-BOGLEHEADS-001`
- `SRC-BOOK-MALKIEL-001`
- `SRC-BOOK-HOUSEL-001`
- `SRC-BOGLE-001`

display_rules:

- 按 `先理解风险和市场 -> 再理解指数和低成本 -> 再理解心理和行为` 排序。
- 显示为学习路线，不显示为“必买书单”。
- 每本书只给 `为什么读 / 读时带着什么问题 / 不能照搬什么`。
- 对社区或学派来源显示 `理念来源`，不显示为事实裁决。
- 如果用户后续提供自己的摘录，摘录应单独标记为 `user_notes`，不混入来源事实。

### 3.5 community_view_training

title: 社区观点训练 / Community Claim Training

purpose: 训练用户拆解社区、论坛、社媒和 KOL 观点：识别问题类型、情绪叙事、利益冲突、证据缺口、风险提示和需要回到官方来源查证的点。

when_to_read: 不作为新手第一入口；适合在 `M50_red_flags`、`M70_social_trend_radar`、`M95_practice_cases` 中使用，尤其是用户已经能区分“观点、事实、规则、建议”之后。

reliability_note: 社区内容适合发现常见困惑和叙事模式，但 `source_reliability` 和 `constraint_strength` 较低；它最多是训练材料或线索，不能成为金融事实或买卖依据。

not_for: 不能作为买卖信号，不能作为基金/股票/ETF 推荐，不能用点赞、转发、热榜、社群共识或截图证明结论正确。

source_ids:

- `SRC-BOGLE-001`
- `SRC-REDDIT-BH-001`
- `SRC-REDDIT-PF-001`
- `SRC-REDDIT-INV-001`
- `SRC-X-API-001`
- `SRC-X-GRAYSCALE-001`
- `SRC-X-GLOBALMKT-001`

display_rules:

- 入口标题必须包含 `训练` 或 `观点拆解`，避免用户误解为推荐来源。
- 每条社区样本至少配一个问题：`这句话声称了什么？证据在哪里？需要回到哪个官方/文件来源查？`
- 不展示点赞数、热度、收益截图作为可信度指标。
- X/Twitter 或 Reddit 样本默认加 `low_constraint` 标记。
- 只在练习层展示，不进入核心结论层。

### 3.6 tool_documents

title: 工具文档 / Tool Docs For Learning Labs

purpose: 帮用户理解金融数据、回测、量化研究和工具限制，让工具成为学习实验室，而不是收益承诺机器。

when_to_read: 放在后段模块，尤其是 `M60_tool_lab` 之后；用户完成风险、基金、股票和红旗识别前，不应把工具入口做成强引导。

reliability_note: 开源项目文档能说明工具功能、接口和使用限制，但不能证明任何策略会赚钱；数据源、许可、延迟、缺失、复权、交易成本、滑点和过拟合都需要额外检查。

not_for: 不用于自动下单，不用于实盘交易脚本，不用于推荐策略，不用于把回测曲线包装成收益承诺，不用于鼓励零基础用户直接进入量化交易。

source_ids:

- `SRC-AKSHARE-001`
- `SRC-VECTORBT-001`
- `SRC-BACKTRADER-001`
- `SRC-ZIPLINE-001`
- `SRC-QLIB-001`
- `SRC-VNPY-001`

display_rules:

- 默认折叠，入口文案使用 `学习实验室`，不使用 `赚钱工具`。
- 每个工具旁显示一个边界标签：`research_only`、`not_advice` 或 `not_live_trading`。
- 工具文档只能链接到概念学习任务，例如“理解数据字段”“观察回测假设”，不能链接到实盘操作流程。
- 禁止展示收益曲线作为主视觉。
- 对中文市场数据工具单独提示数据源、许可和稳定性需复核。

## 4. Page-Level Display Rules

- Reference Shelf 在首页只显示 6 个入口和一句风险边界。
- 模块页可展开对应入口，但每个模块最多默认展示 3 条来源，更多放到 `See all references`。
- UI 不显示复杂三分评分公式；只显示简化标签：`官方投教`、`规则原文`、`正式文件`、`书籍观点`、`观点训练`、`工具文档`。
- 任何入口都不能使用 `推荐`、`精选产品`、`收益`、`买入`、`最佳` 作为按钮或标题。
- 需要把 `not_for` 作为可见短提示，而不是藏在维护文档中。
- 社区和工具入口应视觉弱化，低于官方、规则和产品文件入口。

## 5. Module Mapping Draft

| Module | Primary shelves | Secondary shelves |
| --- | --- | --- |
| `M00_money_safety` | 官方投教 | 监管与交易所规则 |
| `M10_risk_profile` | 官方投教, 监管与交易所规则 | 书籍路线 |
| `M20_asset_allocation` | 官方投教, 书籍路线 | 社区观点训练 |
| `M30_fund_basics` | 基金和 ETF 文件, 官方投教 | 监管与交易所规则, 书籍路线 |
| `M40_stock_basics` | 监管与交易所规则, 官方投教 | 社区观点训练 |
| `M50_red_flags` | 监管与交易所规则, 社区观点训练 | 官方投教 |
| `M60_tool_lab` | 工具文档 | 基金和 ETF 文件 |
| `M70_social_trend_radar` | 社区观点训练 | 官方投教, 监管与交易所规则 |
| `M80_books_and_schools` | 书籍路线 | 官方投教 |
| `M95_practice_cases` | 社区观点训练, 基金和 ETF 文件 | 监管与交易所规则 |

## 6. Needs Review

- 是否最终以境内人民币资产为主，还是保留全球/美国投教和海外 ETF 语境，需要用户确认。
- `site/data/source_cards.json` 目前没有覆盖 `docs/SOURCE_INVENTORY.md` 中全部 source ids；若后续网站要直接渲染 Reference Shelf，需要补齐或新建独立数据文件。
- 具体基金或 ETF 文件样本尚未选定；如果后续加入真实样本，必须标记为 `reading_sample_only`，不能做产品推荐。
- 书籍路线是否加入中文书、用户自己的摘录或《小狗钱钱》等材料，需要用户确认来源和使用边界。
- 社区样本进入网站时需要脱敏和上下文截取规则，避免把低可信样本误显示为结论。
- 工具文档入口是否保留在 V2 首版首页，还是只在后段模块出现，需要在页面编排时确认。
