# Whitepaper Content Evidence Gate V1

date: 2026-05-31
status: conditional_pass_for_svg_stage
scope: `content/whitepaper/chapters/`
purpose: 判断第一轮白皮书正文是否可以进入 SVG 可视化阶段

## 结论

可以进入第一批 SVG 样张阶段。

原因不是“内容已经最终出版级完成”，而是：当前章节主张仍停留在投资者教育、市场机制、产品文件阅读、信息验证和社媒观点拆解层；未发现具体证券、基金、仓位、买卖时点、收益承诺或自动交易实现。SVG 阶段只把知识结构可视化，不把任何内容转成投资建议。

进入网站发布前仍需要二轮来源卡归一化。尤其是第九章地区规则、第三章基金 / ETF 产品文件、第七章数据与工具，需要把来源映射到可追溯 source cards。

## 外部判断机制

本项目不让用户凭感觉判断金融内容，也不让 AI 单独凭自信判断。采用四层证据闸门：

| 闸门 | 通过标准 | 不通过时处理 |
| --- | --- | --- |
| 来源等级 | 核心机制必须能回到监管、交易所、官方投教、行业协会、正式披露文件或官方数据源 | 标记 `needs_review`，不进入主图结论层 |
| 主张类型 | 区分规则、事实、数据、预测、观点、营销、情绪 | 预测/观点/营销只能进入“拆解训练”，不能进入行动结论 |
| 行动边界 | 不出现具体买卖建议、产品推荐、仓位、时点、收益承诺、自动交易 | 阻塞发布，必须删除或改写 |
| 地区约束 | 涉及美国、中国内地、香港、欧盟/英国时，规则不可互相套用 | 标记地区和来源，必要时拆成地区卡 |

## 用于校准的外部来源

| 来源 | 用途 | 来源等级 |
| --- | --- | --- |
| [Investor.gov: Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/index.php/introduction-investing/getting-started/asset-allocation) | 时间期限、风险承受、资产配置、分散化、再平衡 | 官方投教 / 高 |
| [Investor.gov: Mutual Fund and ETF Fees and Expenses](https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-mutual-fund-fees-expenses) | 基金和 ETF 费用表、费用会降低回报、ETF 交易成本 | 官方投教 / 高 |
| [Investor.gov: Characteristics of Mutual Funds and ETFs](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/characteristics-mutual-funds-exchange-traded-funds) | 共同基金与 ETF 的相似点、差异、产品文件阅读 | 官方投教 / 高 |
| [FINRA: Mutual Funds](https://www.finra.org/investors/investing/investment-products/mutual-funds) | 基金结构、风险、招募说明书、费用 | 自律监管投教 / 高 |
| [SEC EDGAR Search](https://www.sec.gov/edgar/search/) | 公司披露、10-K / 10-Q / proxy 等文件入口 | 官方披露系统 / 高 |
| [SEC Form N-1A](https://www.sec.gov/files/form-n-1a.pdf) | 基金招募说明书的风险、费用、目标披露框架 | 监管表格 / 高 |
| [FRED API Overview](https://fred.stlouisfed.org/docs/api/fred/overview.html) | 宏观数据源、数据口径、实时期和可修订性 | 官方数据文档 / 高 |
| [中国投资者网知识普及](https://www.investor.org.cn/learning_center/) | 中国内地基础知识、风险警示、适当性知识入口 | 官方投教入口 / 高 |
| [中国投资者网基金投资者教育手册：基金特点](https://www.investor.org.cn/learning_center/investors_classroom/basic_knowledge/funds/online/jjzsbsw_810/201707/t20170711_198910.shtml) | 集合理财、专业管理、组合投资、分散风险、信息披露 | 官方投教 / 高 |
| [中国投资者网基金分类与风险收益特征](https://www.investor.org.cn/learning_center/investors_classroom/basic_knowledge/funds/online/jjzsbsw_810/201707/t20170711_198909.shtml) | 基金分类、系统性风险、基金风险收益差异 | 官方投教 / 高 |
| [IFEC: ETF](https://www.ifec.org.hk/web/en/investment/investment-products/etf/index.page) | 香港语境下 ETF、被动/主动 ETF、销售文件和产品资料概要 | 官方支持投教 / 高 |
| [FCA: Risk and returns](https://www.fca.org.uk/investsmart/risk-returns) | 风险与回报关系、分散化、主流投资风险 | 监管投教 / 高 |
| [FCA: Understanding high-risk investments](https://www.fca.org.uk/investsmart/understanding-high-risk-investments) | 高风险投资边界、准备损失全部本金的语境 | 监管投教 / 高 |
| [IOSCO Finfluencers Final Report](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD795.pdf) | 社媒金融影响者、未授权建议、利益冲突和投资者伤害风险 | 国际监管组织 / 高 |

## 章节闸门结果

| 章节 | 结果 | 说明 |
| --- | --- | --- |
| 导读 | pass_for_svg | 证据分层、地区选择和阅读路径可视化，不涉及投资行动。 |
| 第一章 市场机制 | pass_for_svg | 市场角色、订单、清算、结算、费用和披露路径符合投教范围；地区结算规则需在发布前逐条来源化。 |
| 第二章 资产类别 | pass_for_svg | 资产类别与产品包装的区分适合画层级图；复杂资产只作为入口，不进入推荐。 |
| 第三章 基金 / ETF / 指数产品 | pass_for_svg_with_source_followup | 机制图可做；最终正文需把 NAV、iNAV、AP、折溢价、费用、文件类型映射到 SEC / Investor.gov / FINRA / IFEC / 中国投资者网等来源。 |
| 第四章 股票与公司 | pass_for_svg | 公司、披露、财报、估值三分法可以可视化；公司文件样本需用 EDGAR 或交易所披露入口。 |
| 第五章 投资组合与策略框架 | pass_for_svg | 作为框架教育可做；不能转化为仓位模板或产品配置建议。 |
| 第六章 风险系统 | pass_for_svg | 可画风险分层；需避免用风险章重新开场压低内容密度。 |
| 第七章 数据与工具 | pass_for_svg_with_source_followup | 可画数据口径和工具边界；工具文档只能证明“工具能做什么”，不能证明策略收益。 |
| 第八章 社媒观点拆解 | pass_for_svg | 与 IOSCO finfluencer 风险、监管投教口径一致；社媒只作训练材料。 |
| 第九章 地区规则 | needs_review_before_publish | 可先做地区选择器图；发布前必须逐条回到美国、中国内地、香港、欧盟/英国官方规则。 |
| 第十章 Reference Shelf | pass_for_svg | 适合做证据货架 / 来源地图；来源卡需归一化。 |

## 阻塞级问题检查

当前未发现以下阻塞项：

- 具体证券、基金、ETF、股票或代币推荐。
- 仓位比例、买卖时点、目标价。
- 收益承诺、保本高收益、稳赚表达。
- 自动下单、实盘接口或诱导交易实现。
- 将社媒热度直接转为行动结论。

## SVG 阶段允许范围

允许先生成：

- 白皮书目录 / 导航系统图。
- 市场机制角色图。
- 基金 / ETF 产品机器图。
- 社媒观点拆解证据阶梯图。

暂不生成：

- 具体产品样本阅读图。
- 地区规则最终版图。
- 任何看起来像投资组合建议、产品推荐或买卖流程的图。

## 下一步

1. 生成第一批 SVG 样张，放在 `content/whitepaper/svg/`。
2. 每张 SVG 同步一个 visual brief，放在 `content/whitepaper/visual_briefs/`。
3. 样张通过后，再扩展到全章 SVG 清单。
4. 发布网站前，把本文件中的来源表转成结构化 source cards。

