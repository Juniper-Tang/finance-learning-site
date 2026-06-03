# Research Synthesis: 零基础投资理财学习路线网站

date: 2026-05-31

## Learning Contract

- Real problem: 用户需要的是一个零基础投资学习系统，而不是一份投资建议。
- Why learning is needed: 金融资料噪音大，错误信息可能导致真实资金损失。
- Source plan: 优先使用监管、交易所、行业协会、投资者教育来源，再把开源工具降级为技术学习材料。
- Minimum proof: 输出可用于后续 HTML 网站的信息架构、学习路线、测验题库、来源质量矩阵和交叉验证报告。
- Deliverables: 本项目内报告与内容文件，另在 `AI_LEARNING_KB` 登记可复用规则。
- Stop conditions: 不推荐具体股票、基金、仓位、买卖时点或自动交易。

## 核心结论

这个项目应该分成三层：

1. 地基层：现金流、预算、应急金、风险承受。
2. 投资知识层：资产配置、基金、股票、风险识别。
3. 工具实验层：数据、图表、回测、模拟记录。

技术工具不应前置。对零基础用户来说，最重要的不是“找到会炒股的 skill”，而是先建立判断系统。

## 学习路线

建议第一版网站使用 7 个模块：

| Module | Name | Purpose |
| --- | --- | --- |
| M00 | 钱从哪里来 | 预算、储蓄、应急金、可投资资金 |
| M10 | 我能承担什么风险 | 风险承受能力、时间期限、流动性 |
| M20 | 资产配置和分散化 | 现金、债券、股票、基金的角色 |
| M30 | 基金基础 | 基金类型、费用、净值、风险 |
| M40 | 股票基础 | 公司权益、交易规则、费用、信息披露 |
| M50 | 风险识别和防骗 | 适当性、保本高收益、误导销售 |
| M60 | 工具实验室 | 数据、图表、回测、模拟，不接实盘 |

## 交叉验证后的稳定规则

1. 投资前先判断这笔钱是不是可投资资金。
2. 风险承受能力和投资期限先于产品选择。
3. 分散化可以管理风险，但不能消除风险。
4. 基金适合放在新手早期学习层，但不等于推荐购买。
5. 股票学习必须包含交易规则、费用、信息披露和风险揭示。
6. 开源工具只能作为学习实验室，不能包装成赚钱机器。

## 后续 HTML 设计建议

首屏不要做文章目录。建议做：

- 一张路线地图；
- 一个“我现在在哪一层”的进度条；
- 一个“投资前红灯检查”；
- 一个“开始自测”按钮。

页面内容每个模块保持三层：

1. 30 秒解释。
2. 必学概念。
3. 自测题和来源。

## 已产出文件

- `references/research/01_source_quality_matrix.md`
- `references/research/02_cross_validation_report.md`
- `references/research/03_official_learning_sources.md`
- `references/research/04_open_source_tools_review.md`
- `content/learning_routes/v0_beginner_learning_route.md`
- `content/quizzes/v0_beginner_quiz_bank.md`
- `content/site_blueprint/html_naming_and_structure.md`
- `content/site_blueprint/fun_explainer_patterns.md`

## Learning Receipt

- Target level: L4，附带一条 L5 可复用知识登记。
- Achieved level: L4 项目可用调研 artifact，L5 部分达成。
- Sources used: CFPB, consumer.gov, Investor.gov, SEC, FINRA, 中国政府网/国家金融监督管理总局, 中国证券投资基金业协会, 上交所, 深交所, 中国投资者网, AKShare, VectorBT, Backtrader, Zipline Reloaded, Microsoft Qlib, vn.py。
- Source-quality notes: 关键学习路线来自监管、交易所、行业协会和官方投教；开源工具只作为技术工具来源。
- What changed: 项目问题从“学炒股/找 skill”调整为“构建零基础投资学习路线网站”。
- Applied artifact: 当前项目文件夹中的报告、路线、题库和网站蓝图。
- Validation: 已用多来源交叉验证 6 条稳定规则。
- Reuse location: `/Users/juniper/Desktop/demo/AI_LEARNING_KB/entries/source_credibility/L011__source_credibility__high-stakes-finance-learning.md`
- Remaining uncertainty: 用户真实财务情况、地区市场、账户条件和风险偏好未确认。
