# 第九章 地区规则

status: draft_v1
source_scope: official regulators, exchanges, investor education portals, tax authority entry points and product disclosure frameworks; no jurisdiction-specific action advice.

## 本章解决什么

本章解决“全球知识可以学习，但不能直接迁移成操作”的问题。

同样叫 ETF、基金、股票、账户、税务、适当性或披露文件，在不同地区可能对应不同监管主体、文件名称、交易制度、结算周期、税务处理和投资者保护路径。一个新手可以学习美国的 Investor.gov、香港的 SFC/IFEC、欧盟的 PRIIPs/KID、中国内地的中国投资者网和交易所投教材料，但不能因为在某个地区读到一个规则，就默认自己的账户、产品和税务也适用。

本章把地区规则拆成六个入口：

- 账户和身份：你通过哪个主体开户，受哪个地区规则约束。
- 产品可得性：你看见的产品是否真的可买、适合、合规销售。
- 税务：税务居民身份、产品类型和交易地都会改变结果。
- 结算：成交不等于资金和证券立即最终交收。
- 适当性：平台是否需要评估投资者经验、风险承受能力和产品复杂度。
- 披露文件：不同地区的“必读文件”名称不同，但功能类似。

## 本章不回答什么

本章不提供跨境投资、税务筹划、开户、资金汇出入、具体产品购买或交易路径建议。

本章不回答：

- 你应该在哪个国家或地区开户。
- 你是否应该买美国、A 股、港股、欧盟 UCITS、英国基金或任何跨境产品。
- 你的个人税率、申报义务、外汇限制或合规路径。
- 某个券商、银行、平台或产品是否适合你。
- 某个地区规则的实时完整法律解释。

本章只提供阅读框架：先判断地区边界，再找官方入口，再读产品文件，最后把不确定项标记为 `needs_review`。

## 本章知识对象

- `jurisdiction`
- `tax_residency`
- `account_type`
- `market_access`
- `product_availability`
- `settlement_cycle`
- `suitability`
- `appropriateness`
- `disclosure_rule`
- `prospectus`
- `key_information_document`
- `key_facts_statement`
- `cross_border_product`
- `withholding_tax`
- `regulatory_perimeter`

## 概念地图说明

本章主图建议命名为 `svg_region_rule_boundary_map`。

图的中心不是世界地图，而是一个“地区规则边界检查器”：

```text
投资者
  -> 税务居民地
  -> 开户主体所在地
  -> 产品注册/发行地
  -> 交易场所
  -> 结算系统
  -> 销售适当性规则
  -> 披露文件
```

辅助图建议命名为 `svg_global_knowledge_local_rule_matrix`，表现“同一知识对象在不同地区的读法”：

```text
ETF
  -> 美国：SEC / FINRA / prospectus / exchange data
  -> 中国内地：证监会 / 交易所 / 基金合同 / 招募说明书 / 产品资料概要
  -> 香港：SFC / HKEX / KFS / offering document
  -> 欧盟/英国：ESMA / FCA / PRIIPs or successor retail disclosure framework / KID
```

## 核心机制

### 1. 地区不是网页语言，而是规则边界

很多投资学习材料使用英文、中文或双语，这不代表它适用于读者所在地区。判断地区时至少要问六个问题：

1. 我作为投资者的税务居民身份在哪里。
2. 我开户的金融机构或券商受谁监管。
3. 这个产品在哪里注册、发行或获授权销售。
4. 交易发生在哪个交易所或平台。
5. 证券和资金通过哪个结算系统交收。
6. 销售、宣传、适当性和风险揭示由哪套规则约束。

只要其中一个答案不同，规则就可能不同。

### 2. 产品可得性不等于适合，也不等于税务简单

某个产品在网页上能看到，不代表：

- 你的账户可以买。
- 该产品面向你的地区销售。
- 平台已经完成适当性评估。
- 披露文件覆盖你的税务和外汇情形。
- 费用、交易时间、流动性和结算安排适合你的需求。

跨境产品尤其容易出现“学习材料来自 A 地、账户在 B 地、产品注册在 C 地、税务居民在 D 地”的错位。

### 3. 结算是市场基础设施，不是页面刷新速度

新手容易把“成交成功”理解成“交易已经完全结束”。实际上，成交、确认、清算、交收和可用资金可能有不同时间点。不同市场还有不同交易日、假期、货币、公司行动和失败交收处理方式。

本章不要求读者背每个市场的细节，但要求读者知道：结算规则是官方市场基础设施的一部分，必须从交易所、登记结算机构、券商文件或监管材料确认。

### 4. 适当性和披露文件是保护机制，但不能替代理解

适当性规则通常要求销售机构了解投资者经验、风险承受能力和产品复杂度，披露文件则把投资目标、风险、费用、投资范围、流动性和税务提示写清楚。

但这不等于“平台允许购买就一定适合”。适当性是最低保护框架，读者仍然需要自己读懂产品文件。

### 5. 税务只做入口，不在白皮书中下结论

税务是最容易被跨地区误迁移的部分。本项目只提醒读者进入税务机关或专业人士路径，不在章节中给个人税务结论。

需要特别注意：

- 税务居民身份不等于国籍或居住地的简单标签。
- 股票、基金、ETF、债券、REITs、crypto 的税务处理可能不同。
- 分红、利息、资本利得、预扣税、印花税、交易征费和申报义务可能分开处理。
- 跨境账户可能同时涉及多地规则。

## 对比表 / 矩阵

| 地区 | 规则入口 | 账户与产品可得性 | 披露文件入口 | 结算与交易基础设施 | 适当性 / 投资者保护 | 税务核查入口 |
| --- | --- | --- | --- | --- | --- | --- |
| 美国 | SEC、Investor.gov、FINRA、交易所、IRS | 券商、共同基金、ETF、股票、债券等按账户和产品规则区分 | SEC EDGAR、基金 prospectus、Form CRS、公司 10-K/10-Q/8-K | 交易所、清算和结算安排；证券交易结算周期需查 SEC/券商说明 | Investor.gov、FINRA BrokerCheck、Reg BI、Form CRS 等入口 | IRS；个人情形需查税务规则或专业人士 |
| 中国内地 | 中国证监会、中国投资者网、上交所、深交所、中国结算、基金业协会 | A 股、场内基金、场外公募基金、债券等按账户、渠道和适当性区分 | 招募说明书、基金合同、产品资料概要、上市公司公告、交易所规则 | 交易所交易规则、中国结算账户和交收规则 | 投资者适当性、风险揭示、投教材料、投资者保护机构 | 国家税务总局、财政部公告；个人税务不在本章判断 |
| 香港 | SFC、HKEX、IFEC、香港税务局 | 港股、ETF、基金、债券、衍生产品、Stock Connect 等按账户和渠道区分 | Offering document、KFS、SFC authorized products、HKEX issuer disclosures | HKEX、HKSCC、交易日和交收安排 | SFC 投资者保护、IFEC 教育、复杂产品和销售规则 | 香港税务局；税务居民和产品类型需另查 |
| 欧盟 / 英国 | ESMA、欧洲委员会、各国监管机构、FCA、GOV.UK/HMRC | UCITS、AIF、ETF、股票、债券、PRIIPs/英国零售披露框架下产品按地区和平台区分 | KID、prospectus、UCITS/KIID 或后续披露文件、基金报告 | 交易所、CSD、Euroclear/Clearstream、英国及欧盟结算周期安排 | MiFID II suitability/appropriateness、FCA consumer protection、金融促销规则 | 各国税务机关、HMRC；不能从欧盟材料推出个人税务 |

## 如何读真实材料

读地区规则时，先建立“规则包”，不要只读一篇文章。

### 美国规则包

建议入口：

- SEC Investor.gov：基础投教、诈骗识别、资产配置、基金和 ETF 基础。
- SEC EDGAR：公司披露、基金和产品文件。
- FINRA：券商、BrokerCheck、风险、基金、投资诈骗教育。
- IRS：个人税务入口。

阅读任务：

找一个美国市场相关产品的公开页面。只记录：

- 产品类型。
- 是否有 prospectus 或 summary prospectus。
- 是否能找到费用、风险、投资目标、持仓或投资范围。
- 该产品信息是否来自发行人、交易所、监管文件还是社媒。
- 哪些税务问题无法从产品页面直接得出。

### 中国内地规则包

建议入口：

- 中国证监会和中国投资者网：监管和投教入口。
- 上交所、深交所：交易规则、产品教育、上市公司公告入口。
- 中国证券登记结算有限责任公司：中国结算账户、登记结算和市场基础设施入口。
- 中国证券投资基金业协会：基金投教和行业规则入口。
- 国家税务总局、财政部：税务政策入口。

阅读任务：

找一份公募基金产品资料概要或招募说明书。只记录：

- 投资目标。
- 投资范围。
- 风险等级或风险揭示。
- 费用结构。
- 申购赎回和流动性安排。
- 你不能从这份文件推出的内容，例如未来收益、个人税务结论和适合程度。

### 香港规则包

建议入口：

- SFC：监管、产品授权、投资者警示。
- HKEX：上市公司披露、ETF、Stock Connect 和市场基础设施。
- IFEC：投资者教育和风险识别。
- 香港税务局：税务入口。

阅读任务：

找一个香港上市 ETF 或基金产品页面。只记录：

- 是否有 KFS 或 offering document。
- 产品是否 SFC authorized。
- 交易所页面和发行人页面各自提供什么信息。
- Stock Connect 或跨境机制是否改变可得性和风险。
- 哪些税务问题需要另查。

### 欧盟 / 英国规则包

建议入口：

- ESMA：MiFID、投资者保护、市场和基金规则入口。
- 欧洲委员会：PRIIPs、零售投资者披露、资本市场规则入口。
- FCA：英国金融服务监管、消费者保护、金融促销、投资产品入口。
- GOV.UK/HMRC：英国税务入口。

阅读任务：

找一个面向零售投资者的产品文件。只记录：

- 是否有 KID、prospectus 或同等披露文件。
- 文件里如何描述风险、费用、情景、持有期和投诉路径。
- 是否适用于英国、欧盟成员国或特定国家。
- 哪些规则已经地区化，不能用美国或中国材料替代。

## 常见误区

- 看到英文资料就默认是美国规则。
- 看到中文资料就默认适用于中国内地账户。
- 把“全球都在交易的产品”理解为“全球规则一样”。
- 把产品能买等同于产品适合。
- 把券商页面展示等同于监管授权。
- 把税务居民、国籍、居住地和开户地混为一谈。
- 把成交页面当成交收完成。
- 把一个地区的费用、税务、交易时间和披露文件迁移到另一个地区。
- 把社媒里的“海外 ETF 更好”“港股更便宜”“欧盟 UCITS 更适合”当结论，而不查规则。
- 只读产品宣传页，不读法定披露文件。

## 判断流程

```text
遇到一个地区相关投资问题
  -> 它涉及哪个投资者、账户、产品、交易场所和税务居民地？
  -> 是否跨地区？
      -> 是：拆成多个规则包，分别核查
  -> 产品是否可得？
      -> 可得不等于适合，继续查披露文件
  -> 是否有法定披露文件？
      -> 没有：标记 needs_review
  -> 是否涉及复杂产品、杠杆、衍生品、crypto 或跨境渠道？
      -> 是：提高适当性和监管核查等级
  -> 是否涉及税务？
      -> 是：只进入税务机关/专业人士路径，不在社媒或白皮书中下结论
  -> 是否存在社媒或营销来源？
      -> 是：退回第八章 claim dissection
```

## 练习任务

1. 选择一个“同样叫 ETF”的产品描述，分别写出美国、中国内地、香港、欧盟/英国可能需要查的文件名称。不要写买卖结论。
2. 选择一条“某海外产品更适合新手”的社媒观点，拆出至少四个地区变量：开户地、产品注册地、交易地、税务居民地。
3. 为自己的学习笔记建立一个 `region_rule_checklist`，字段包括：
   - investor_location
   - tax_residency
   - account_provider
   - product_domicile
   - trading_venue
   - settlement_system
   - required_disclosure_documents
   - tax_questions
   - suitability_questions
   - needs_review

## 本章 Reference Shelf

- SEC Investor.gov, https://www.investor.gov/
- SEC EDGAR, https://www.sec.gov/edgar
- FINRA BrokerCheck, https://brokercheck.finra.org/
- IRS Capital Gains and Losses, https://www.irs.gov/taxtopics/tc409
- 中国证券监督管理委员会, https://www.csrc.gov.cn/
- 中国投资者网, https://www.investor.org.cn/
- 上海证券交易所投资者教育, https://one.sse.com.cn/
- 深圳证券交易所投资者教育, https://investor.szse.cn/
- 中国证券登记结算有限责任公司, https://www.chinaclear.cn/
- 中国证券投资基金业协会基金基础知识, https://investor.amac.org.cn/investread/tzbdjczs/202006/t20200603_9658.html
- 香港证券及期货事务监察委员会 SFC, https://www.sfc.hk/
- 香港交易所 HKEX, https://www.hkex.com.hk/
- 香港投资者及理财教育委员会 IFEC, https://www.ifec.org.hk/
- 香港税务局, https://www.ird.gov.hk/
- ESMA, https://www.esma.europa.eu/
- European Commission PRIIPs, https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/key-information-documents-packaged-retail-and-insurance-based-investment-products-priips_en
- UK FCA, https://www.fca.org.uk/
- GOV.UK Capital Gains Tax, https://www.gov.uk/capital-gains-tax

## needs_review

- 本章涉及的结算周期、PRIIPs/英国零售披露框架、跨境交易渠道和适当性规则可能更新；网站上线前应以 2026-05-31 之后的官方页面复核。
- 税务部分只给入口，不给个人结论。若后续要加入示例，必须标注假设条件和司法辖区。
- 中国内地、香港、欧盟/英国的产品文件名称和适用范围需要在具体产品层面逐一确认。
- 若用户实际税务居民地、账户所在地和目标市场明确，应为该地区新增独立规则页，而不是把本章矩阵当操作指南。
