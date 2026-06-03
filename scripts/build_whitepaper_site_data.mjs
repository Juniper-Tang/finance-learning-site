import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const chapterDir = path.join(root, "content/whitepaper/chapters");
const svgDir = path.join(root, "content/whitepaper/svg");
const sectionDiagramDir = path.join(root, "content/whitepaper/section_diagrams");
const siteDataDir = path.join(root, "site/data");
const siteSvgDir = path.join(root, "site/assets/svg");

const chapters = [
  {
    id: "ch00_guide",
    label: "导读",
    title: "导读 使用说明与总目录",
    shortTitle: "导读",
    file: "ch00_guide.md",
    svg: "whitepaper_navigation_system_v2.svg",
    question: "这份白皮书应该怎样读？",
    route: "先建立读法、证据层级、地区语境和来源书架。"
  },
  {
    id: "ch01_market_mechanism",
    label: "第一章",
    title: "市场机制",
    shortTitle: "市场机制",
    file: "ch01_market_mechanism.md",
    svg: "market_mechanism_map_v2.svg",
    question: "一笔交易如何从意图变成成交、结算和披露？",
    route: "先理解市场基础设施，再谈产品和策略。"
  },
  {
    id: "ch02_asset_classes",
    label: "第二章",
    title: "资产类别",
    shortTitle: "资产类别",
    file: "ch02_asset_classes.md",
    svg: "asset_class_system_v2.svg",
    question: "产品名称背后的底层暴露是什么？",
    route: "把资产类别、法律形式、产品包装和渠道拆开。"
  },
  {
    id: "ch03_funds_etfs_index_products",
    label: "第三章",
    title: "基金 / ETF / 指数产品",
    shortTitle: "基金 ETF",
    file: "ch03_funds_etfs_index_products.md",
    svg: "fund_etf_mechanics_v2.svg",
    question: "基金产品机器由哪些文件、价格和摩擦组成？",
    route: "读正式文件，而不是读榜单。"
  },
  {
    id: "ch04_stocks_and_companies",
    label: "第四章",
    title: "股票与公司",
    shortTitle: "股票公司",
    file: "ch04_stocks_and_companies.md",
    svg: "company_disclosure_map_v2.svg",
    question: "股票如何还原成公司、披露、治理和市场解释？",
    route: "区分公司好、股票好和价格好。"
  },
  {
    id: "ch05_portfolio_and_strategy",
    label: "第五章",
    title: "投资组合与策略框架",
    shortTitle: "组合策略",
    file: "ch05_portfolio_and_strategy.md",
    svg: "portfolio_construction_flow_v2.svg",
    question: "组合如何从产品清单升级为风险暴露系统？",
    route: "先看目标限制，再看暴露和维护规则。"
  },
  {
    id: "ch06_risk_system",
    label: "第六章",
    title: "风险系统",
    shortTitle: "风险系统",
    file: "ch06_risk_system.md",
    svg: "risk_taxonomy_flow_v2.svg",
    question: "风险如何从模糊词变成可核查分类？",
    route: "把风险定位到市场、产品、决策和规则四层。"
  },
  {
    id: "ch07_data_and_tools",
    label: "第七章",
    title: "数据与工具",
    shortTitle: "数据工具",
    file: "ch07_data_and_tools.md",
    svg: "data_tool_lifecycle_v2.svg",
    question: "数据、工具和回测分别能证明什么？",
    route: "工具只能证明能算，不能证明会赚。"
  },
  {
    id: "ch08_social_narrative_dissection",
    label: "第八章",
    title: "社媒观点拆解",
    shortTitle: "观点拆解",
    file: "ch08_social_narrative_dissection.md",
    svg: "claim_dissection_ladder_v2.svg",
    question: "热帖和观点如何进入证据闸门？",
    route: "先拆主张，再找证据，不直接行动。"
  },
  {
    id: "ch09_region_rules",
    label: "第九章",
    title: "地区规则",
    shortTitle: "地区规则",
    file: "ch09_region_rules.md",
    svg: "region_rule_boundary_map_v2.svg",
    question: "全球知识为什么不能直接迁移到账户操作？",
    route: "检查税务、账户、注册地、交易场所、结算和适当性。"
  },
  {
    id: "ch10_reference_shelf",
    label: "第十章",
    title: "Reference Shelf",
    shortTitle: "资料架",
    file: "ch10_reference_shelf.md",
    svg: "reference_shelf_system_v2.svg",
    question: "遇到不同问题时应该读哪类来源？",
    route: "来源不是越多越好，而是问题要送到正确书架。"
  }
];

const purposeGroups = [
  {
    id: "map-before-action",
    label: "目的一",
    title: "先建立市场全局地图",
    question: "我到底在学习一个什么系统？",
    description: "先把市场基础设施、资产类别和产品外壳分开，避免一上来就被产品名称牵着走。",
    chapterIds: ["ch00_guide", "ch01_market_mechanism", "ch02_asset_classes"]
  },
  {
    id: "read-official-materials",
    label: "目的二",
    title: "读懂正式材料",
    question: "产品和公司文件到底在说什么？",
    description: "把基金、ETF、指数、股票和公司披露还原成可核查的文件、费用、风险和治理信息。",
    chapterIds: ["ch03_funds_etfs_index_products", "ch04_stocks_and_companies"]
  },
  {
    id: "build-judgment-framework",
    label: "目的三",
    title: "形成判断框架",
    question: "我怎么把信息变成可复查的判断？",
    description: "先建立组合、风险、数据和工具边界，再处理策略、回测、社媒观点、地区规则和来源验证。",
    chapterIds: [
      "ch05_portfolio_and_strategy",
      "ch06_risk_system",
      "ch07_data_and_tools",
      "ch08_social_narrative_dissection",
      "ch09_region_rules",
      "ch10_reference_shelf"
    ]
  }
];

const glossaryGroups = [
  {
    id: "market-structure",
    title: "市场结构",
    domain: "谁在市场里做什么",
    description: "先分清发行、交易、中介、清算和监管角色。",
    terms: [
      {
        id: "primary-market",
        term: "一级市场",
        aliases: ["发行市场", "申购赎回机制"],
        chapterId: "ch01_market_mechanism",
        plain: "证券或基金份额从发行人、基金管理人或指定机制进入投资者手里的环节。",
        analogy: "像新书首发，读者不是从二手书摊买，而是从出版社或正式发行渠道拿到第一批书。",
        remember: "先看交易对象是不是新发行，或是不是通过基金申购赎回机制和发行方发生关系。"
      },
      {
        id: "secondary-market",
        term: "二级市场",
        aliases: ["交易市场"],
        chapterId: "ch01_market_mechanism",
        plain: "已经发行的证券在投资者之间买卖的市场，例如交易所里的股票、ETF 买卖。",
        analogy: "像二手书市场，书已经印出来了，现在是读者之间互相转手。",
        remember: "价格主要由买卖双方在市场里竞价形成，不等于产品本身的净值或账面价值。"
      },
      {
        id: "issuer",
        term: "发行人",
        aliases: ["公司", "基金发行方"],
        chapterId: "ch04_stocks_and_companies",
        plain: "把证券、基金或其他产品发行出来的主体。股票里通常是公司，基金里通常涉及基金管理人和产品文件。",
        analogy: "像书的作者和出版社，读者要知道是谁写的、谁出版的、谁对内容负责。",
        remember: "读产品前先问：谁发行、谁管理、谁披露信息、谁承担什么责任。"
      },
      {
        id: "exchange",
        term: "交易所",
        aliases: ["交易场所"],
        chapterId: "ch01_market_mechanism",
        plain: "组织证券交易、发布行情、制定交易规则并提供公告入口的市场基础设施。",
        analogy: "像有规则的集市，不负责保证摊位上的东西适合你，但负责集市怎么开、怎么报价、怎么成交。",
        remember: "交易所能帮助查交易规则和公告入口，但不能替代产品风险判断。"
      },
      {
        id: "broker",
        term: "券商",
        aliases: ["证券公司", "经纪商"],
        chapterId: "ch01_market_mechanism",
        plain: "接受客户委托、提供账户和交易通道的中介机构。",
        analogy: "像把你的订单送进市场的窗口，不是替你判断所有东西都该不该买。",
        remember: "券商页面能提供交易入口和资料入口，但不等于每个展示产品都适合个人。"
      },
      {
        id: "market-maker",
        term: "做市商",
        aliases: ["流动性提供者"],
        chapterId: "ch01_market_mechanism",
        plain: "持续或较频繁地提供买价和卖价，帮助某些产品更容易成交的市场参与者。",
        analogy: "像集市里一直愿意报价的摊主，让买卖不至于完全等别人刚好出现。",
        remember: "做市能改善流动性，但不能消除价格波动、折溢价或交易成本。"
      },
      {
        id: "clearing-settlement",
        term: "清算与结算",
        aliases: ["成交后处理"],
        chapterId: "ch01_market_mechanism",
        plain: "成交之后确认双方义务、计算应收应付，并最终完成证券和资金交割的过程。",
        analogy: "像餐厅先算账再刷卡入账，点菜成交不等于钱和菜已经全部交割完成。",
        remember: "看到成交记录后，还要理解结算周期、资金可用和证券交割不是同一件事。"
      }
    ]
  },
  {
    id: "trading-price",
    title: "交易与价格",
    domain: "价格为什么不是一个数",
    description: "区分订单、成交价、报价、净值、价差和滑点。",
    terms: [
      {
        id: "market-order",
        term: "市价单",
        aliases: ["按市场价格成交"],
        chapterId: "ch01_market_mechanism",
        plain: "优先追求尽快成交的订单，最终价格取决于当时市场里可成交的报价。",
        analogy: "像打车选择立刻叫车，车来得快，但最终价格可能受路况和供需影响。",
        remember: "市价单不等于保证某个价格，流动性差时尤其要小心成交偏离。"
      },
      {
        id: "limit-order",
        term: "限价单",
        aliases: ["限定价格的订单"],
        chapterId: "ch01_market_mechanism",
        plain: "设定最高买入价或最低卖出价的订单，控制价格边界，但不保证一定成交。",
        analogy: "像给自己设定最高愿付价，超过这个价就不买。",
        remember: "限价单保护价格边界，但可能因为市场没有到这个价格而排队或不成交。"
      },
      {
        id: "bid-ask-spread",
        term: "买卖价差",
        aliases: ["bid ask spread", "点差"],
        chapterId: "ch01_market_mechanism",
        plain: "买方愿意出的最高价和卖方愿意接受的最低价之间的差。",
        analogy: "像买家报价和卖家标价之间的缝，缝越大，来回买卖越容易损耗。",
        remember: "价差是隐性交易成本之一，不只看佣金。"
      },
      {
        id: "liquidity",
        term: "流动性",
        aliases: ["好不好成交"],
        chapterId: "ch01_market_mechanism",
        plain: "资产能否较快成交、且不明显冲击价格的能力。",
        analogy: "像人多货多的市场，想买卖都容易；冷清市场里可能要降价或等很久。",
        remember: "流动性差会放大价差、滑点和退出难度。"
      },
      {
        id: "slippage",
        term: "滑点",
        aliases: ["成交偏离"],
        chapterId: "ch07_data_and_tools",
        plain: "实际成交价格和你预期或模型假设价格之间的偏离。",
        analogy: "像你以为能踩在某个台阶上，实际脚落下去时台阶已经移动了一点。",
        remember: "回测里忽略滑点，会让结果看起来比真实交易更漂亮。"
      },
      {
        id: "position",
        term: "仓位",
        aliases: ["资金占比", "持有比例"],
        chapterId: "ch05_portfolio_and_strategy",
        plain: "某项资产或某类资产占整个组合或资金的比例。",
        analogy: "像行李箱里每类物品占多少空间，鞋子放太多就会挤掉其他必需品。",
        remember: "仓位是风险暴露语言，不是一个孤立的买卖动作。"
      },
      {
        id: "timing",
        term: "买卖时点",
        aliases: ["择时"],
        chapterId: "ch05_portfolio_and_strategy",
        plain: "选择何时买入或卖出的判断问题，通常会同时涉及价格、目标、风险、费用和规则。",
        analogy: "像判断什么时候出门，不只看天气，还要看目的地、路况、时间限制和能不能承受堵车。",
        remember: "本白皮书不提供具体买卖时点，只训练理解这个问题为什么复杂。"
      }
    ]
  },
  {
    id: "products-assets",
    title: "产品与资产",
    domain: "产品名字背后到底是什么",
    description: "把底层资产、产品外壳、价格口径和披露文件拆开。",
    terms: [
      {
        id: "asset-class",
        term: "资产类别",
        aliases: ["asset class"],
        chapterId: "ch02_asset_classes",
        plain: "按经济属性划分的资产大类，例如现金、债券、股票、商品、房地产权益等。",
        analogy: "像食材类别，米、菜、肉不是同一种东西，做成套餐后也要知道里面是什么。",
        remember: "先看资产类别，再看产品包装。"
      },
      {
        id: "underlying-asset",
        term: "底层资产",
        aliases: ["底层暴露"],
        chapterId: "ch02_asset_classes",
        plain: "一个产品真正连接的资产或风险来源，例如股票指数、债券组合、黄金或房地产项目。",
        analogy: "像奶茶里的茶底，外包装再花哨，味道主要还是由茶底和配料决定。",
        remember: "产品名称不等于底层资产，必须拆到里面看。"
      },
      {
        id: "fund",
        term: "基金",
        aliases: ["集合投资工具"],
        chapterId: "ch03_funds_etfs_index_products",
        plain: "把许多投资者的钱集合起来，由管理人按文件约定投资的一类产品结构。",
        analogy: "像多人拼一个采购篮，但采购规则、费用和风险要看说明书。",
        remember: "基金不是天然低风险，关键看投资范围、费用、流动性和文件约束。"
      },
      {
        id: "etf",
        term: "ETF",
        aliases: ["交易型开放式指数基金"],
        chapterId: "ch03_funds_etfs_index_products",
        plain: "通常可在交易所买卖，并通过申购赎回机制连接一级市场和二级市场的基金产品。",
        analogy: "像一篮子资产做成可在市场里交易的份额，既有基金净值逻辑，也有交易价格逻辑。",
        remember: "ETF 的交易价格可能偏离净值，需要理解折溢价、流动性和跟踪误差。"
      },
      {
        id: "index",
        term: "指数",
        aliases: ["市场指标"],
        chapterId: "ch03_funds_etfs_index_products",
        plain: "按规则选取一组证券并计算出来的市场表现指标。",
        analogy: "像一张班级平均成绩表，告诉你一组对象整体表现，但不是某个学生本人。",
        remember: "指数是规则，不是产品；指数基金或 ETF 才是产品。"
      },
      {
        id: "nav",
        term: "净值",
        aliases: ["基金净值", "NAV"],
        chapterId: "ch03_funds_etfs_index_products",
        plain: "基金资产扣除负债后，按份额计算得到的价值口径。",
        analogy: "像把篮子里的东西估价后，除以篮子份数得到每份大概值。",
        remember: "净值不一定等于二级市场实时成交价格。"
      },
      {
        id: "premium-discount",
        term: "折溢价",
        aliases: ["价格偏离净值"],
        chapterId: "ch03_funds_etfs_index_products",
        plain: "交易价格低于净值叫折价，高于净值叫溢价。",
        analogy: "像票面价值 100 的券，市场上有人愿意 98 买或 102 买。",
        remember: "折溢价不是单独的买卖信号，需要结合机制、流动性和产品文件看。"
      }
    ]
  },
  {
    id: "company-disclosure",
    title: "公司与披露",
    domain: "股票怎样还原成公司",
    description: "把股票价格、公司业务、财务披露和治理分开读。",
    terms: [
      {
        id: "stock",
        term: "股票",
        aliases: ["股权证券"],
        chapterId: "ch04_stocks_and_companies",
        plain: "代表公司权益的一类证券，价格在市场中交易形成。",
        analogy: "像持有一家公司的很小一块权益票据，但票据价格会被预期、情绪和流动性影响。",
        remember: "公司好、股票好、价格好不是同一句话。"
      },
      {
        id: "shareholder",
        term: "股东",
        aliases: ["权益持有人"],
        chapterId: "ch04_stocks_and_companies",
        plain: "持有公司股份并拥有相应权益和风险的人或机构。",
        analogy: "像合伙拥有一部分店铺，但具体权利要看股份、章程和法律规则。",
        remember: "股东权益不等于保证收益。"
      },
      {
        id: "annual-report",
        term: "年报",
        aliases: ["年度报告"],
        chapterId: "ch04_stocks_and_companies",
        plain: "公司定期披露业务、财务、风险和治理情况的重要文件。",
        analogy: "像公司每年交出的体检报告，不只看体重变化，还要看指标、病史和医生说明。",
        remember: "不要只看摘要，要看风险因素、财务注释和管理层讨论。"
      },
      {
        id: "financial-statement",
        term: "财务报表",
        aliases: ["三大报表"],
        chapterId: "ch04_stocks_and_companies",
        plain: "反映公司资产负债、利润和现金流的结构化文件。",
        analogy: "像一个家庭的资产表、收入支出表和现金流水账。",
        remember: "利润和现金流可能方向不同，不能只看一个数字。"
      },
      {
        id: "revenue-profit-cashflow",
        term: "收入、利润、现金流",
        aliases: ["经营三件套"],
        chapterId: "ch04_stocks_and_companies",
        plain: "收入是卖了多少，利润是扣除成本费用后剩多少，现金流是钱实际进出。",
        analogy: "像店铺营业额、账面赚的钱和抽屉里真正收到的钱。",
        remember: "三者不一致时，要回到业务模式和报表注释查原因。"
      },
      {
        id: "valuation",
        term: "估值",
        aliases: ["价格与价值关系"],
        chapterId: "ch04_stocks_and_companies",
        plain: "市场价格和公司盈利、资产、现金流或增长预期之间的关系判断。",
        analogy: "像判断一间店卖多少钱是否合理，不能只看店好不好，还要看价格贵不贵。",
        remember: "估值不是预测神器，只是一套把价格和基本面放在一起看的语言。"
      },
      {
        id: "corporate-governance",
        term: "公司治理",
        aliases: ["治理结构"],
        chapterId: "ch04_stocks_and_companies",
        plain: "公司如何决策、监督、披露和处理管理层与股东关系的制度安排。",
        analogy: "像一个组织的章程和监督机制，决定谁能拍板、谁来检查、出问题怎么处理。",
        remember: "治理会影响长期风险，但不能单独推出买卖结论。"
      }
    ]
  },
  {
    id: "portfolio-risk",
    title: "组合与风险",
    domain: "风险不是一个笼统词",
    description: "把组合、分散、再平衡、回撤和适当性讲清楚。",
    terms: [
      {
        id: "portfolio",
        term: "投资组合",
        aliases: ["组合"],
        chapterId: "ch05_portfolio_and_strategy",
        plain: "多个资产、产品或现金安排放在一起形成的整体风险暴露。",
        analogy: "像一顿饭的菜单，不只看单个菜好不好，还要看整体营养、口味和份量。",
        remember: "组合先问目标和限制，再问每个产品放进去承担什么角色。"
      },
      {
        id: "diversification",
        term: "分散化",
        aliases: ["不要押在一个点上"],
        chapterId: "ch05_portfolio_and_strategy",
        plain: "把风险暴露分散到不同资产、行业、地区或风险来源上，降低单一事件影响。",
        analogy: "像不要把所有鸡蛋放在同一个篮子里，但篮子之间也可能一起摔。",
        remember: "分散化降低某些集中风险，不等于消除全部风险。"
      },
      {
        id: "rebalancing",
        term: "再平衡",
        aliases: ["组合维护"],
        chapterId: "ch05_portfolio_and_strategy",
        plain: "当资产比例偏离原定框架时，按规则调整回目标附近。",
        analogy: "像行李箱一路颠簸后重新整理，把重物和易碎品放回合适位置。",
        remember: "再平衡是维护规则，不是预测短期涨跌。"
      },
      {
        id: "volatility",
        term: "波动率",
        aliases: ["价格波动程度"],
        chapterId: "ch06_risk_system",
        plain: "价格上下波动的程度，常用于描述市场风险的一部分。",
        analogy: "像路面颠簸程度，越颠簸越考验乘客承受能力。",
        remember: "波动率不是唯一风险，也不等于永久亏损风险。"
      },
      {
        id: "drawdown",
        term: "回撤",
        aliases: ["从高点跌下来"],
        chapterId: "ch06_risk_system",
        plain: "资产或组合从某个高点下跌到低点的幅度。",
        analogy: "像爬山路线中从最高处下到谷底的落差。",
        remember: "看历史收益时必须同时看回撤，否则会低估持有过程的压力。"
      },
      {
        id: "risk-tolerance",
        term: "风险承受能力",
        aliases: ["能承受多大波动和损失"],
        chapterId: "ch06_risk_system",
        plain: "投资者在财务、心理、时间和规则上能承受风险的能力。",
        analogy: "像坐过山车，有人能坐高难度，有人会晕；但还要看身体条件和安全规则。",
        remember: "它不是勇敢程度，而是目标期限、现金流、负债、经验和心理承受共同决定。"
      },
      {
        id: "suitability",
        term: "适当性",
        aliases: ["产品是否适合某类投资者"],
        chapterId: "ch09_region_rules",
        plain: "金融产品或服务是否与投资者经验、风险承受能力和地区规则匹配的问题。",
        analogy: "像药品不是有效就人人都能吃，还要看年龄、病史、剂量和禁忌。",
        remember: "能买到不等于适合，适合也不等于保证收益。"
      }
    ]
  },
  {
    id: "data-evidence",
    title: "数据与证据",
    domain: "什么能证明，什么只能提示",
    description: "把数据、回测、偏差、来源和地区边界分开。",
    terms: [
      {
        id: "market-data",
        term: "市场交易数据",
        aliases: ["行情数据"],
        chapterId: "ch07_data_and_tools",
        plain: "开盘、最高、最低、收盘、成交量、买卖报价等市场交易记录。",
        analogy: "像天气记录，能告诉你过去发生过什么，但不能保证明天一定怎样。",
        remember: "先问数据口径、频率、复权和缺失情况，再谈分析。"
      },
      {
        id: "disclosure-data",
        term: "披露文件数据",
        aliases: ["正式文件数据"],
        chapterId: "ch07_data_and_tools",
        plain: "来自公司、基金、ETF、债券或产品正式披露文件中的事实信息。",
        analogy: "像官方病历，比路人转述更接近原始记录，但仍要看日期和适用范围。",
        remember: "披露文件能证明文件里写了什么，不等于证明未来会发生什么。"
      },
      {
        id: "backtest",
        term: "回测",
        aliases: ["历史测试"],
        chapterId: "ch07_data_and_tools",
        plain: "把规则放到历史数据上测试，观察过去如果这样做会怎样。",
        analogy: "像用旧考卷练习，能发现规则问题，但不保证新考试同样得分。",
        remember: "回测是研究工具，不是收益承诺。"
      },
      {
        id: "survivorship-bias",
        term: "幸存者偏差",
        aliases: ["只看还活着的样本"],
        chapterId: "ch07_data_and_tools",
        plain: "只看仍存在或表现较好的样本，忽略已经消失或失败的样本，导致结论偏乐观。",
        analogy: "像只采访成功创业者，然后以为创业都容易成功。",
        remember: "基金、股票、策略样本都可能有幸存者偏差。"
      },
      {
        id: "lookahead-bias",
        term: "前视偏差",
        aliases: ["用了当时不知道的信息"],
        chapterId: "ch07_data_and_tools",
        plain: "在历史测试中使用了当时实际不可获得的未来信息。",
        analogy: "像重考时偷偷看了答案，再说自己当年本来就会做。",
        remember: "任何回测都要问：这个信息在当时真的已经可用吗。"
      },
      {
        id: "source-reliability",
        term: "来源可靠性",
        aliases: ["谁发布的"],
        chapterId: "ch10_reference_shelf",
        plain: "判断发布主体是否可靠，例如监管、交易所、行业协会、产品文件、商业机构或社区。",
        analogy: "像听消息先看是谁说的，是医院报告、商家广告还是群聊截图。",
        remember: "可靠来源也不能替代个人适用性判断。"
      },
      {
        id: "region-context",
        term: "地区语境",
        aliases: ["适用地区"],
        chapterId: "ch09_region_rules",
        plain: "一条金融知识适用于哪个国家、市场、账户、税务和监管环境。",
        analogy: "像交通规则，红绿灯都叫红绿灯，但不同地方的驾驶规则和处罚可能不同。",
        remember: "全球概念可以学习，具体操作必须回到本地规则和产品文件。"
      }
    ]
  }
];

function firstUsefulParagraph(markdown) {
  const marker = "## 本章解决什么";
  const start = markdown.indexOf(marker);
  const body = start >= 0 ? markdown.slice(start + marker.length) : markdown;
  const paragraph = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .find((block) => block && !block.startsWith("|") && !block.startsWith("#") && !block.startsWith("- "));
  return paragraph ? paragraph.replace(/\s+/g, " ").slice(0, 180) : "";
}

function sectionTitles(markdown) {
  return markdown
    .split("\n")
    .map((line) => line.match(/^##\s+(.+)$/)?.[1])
    .filter(Boolean);
}

async function loadSectionDiagrams() {
  const byChapter = new Map();
  let files = [];
  try {
    files = await readdir(sectionDiagramDir);
  } catch {
    return byChapter;
  }

  for (const file of files.filter((name) => name.endsWith(".json"))) {
    const raw = await readFile(path.join(sectionDiagramDir, file), "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed.chapterId) continue;
    byChapter.set(parsed.chapterId, parsed.diagrams || []);
  }
  return byChapter;
}

await mkdir(siteDataDir, { recursive: true });
await mkdir(siteSvgDir, { recursive: true });

const sectionDiagrams = await loadSectionDiagrams();
const builtChapters = [];
for (const chapter of chapters) {
  const markdown = await readFile(path.join(chapterDir, chapter.file), "utf8");
  await copyFile(path.join(svgDir, chapter.svg), path.join(siteSvgDir, chapter.svg));
  builtChapters.push({
    ...chapter,
    svgPath: `./assets/svg/${chapter.svg}`,
    summary: firstUsefulParagraph(markdown),
    sections: sectionTitles(markdown),
    sectionDiagrams: sectionDiagrams.get(chapter.id) || [],
    markdown
  });
}

const data = {
  generatedAt: new Date().toISOString(),
  title: "零基础投资理财学习白皮书",
  subtitle: "先理解市场、产品、风险、数据与来源，再考虑任何真实实践。",
  boundary:
    "本网站只做投资者教育，不推荐具体证券、基金、仓位、买卖时点、开户路径或自动交易。",
  purposeGroups,
  glossaryGroups,
  chapters: builtChapters,
  referenceSvgPath: "./assets/svg/reference_shelf_system_v2.svg",
  sourceCardsPath: "./data/source_cards.json"
};

await writeFile(
  path.join(siteDataDir, "whitepaper.json"),
  `${JSON.stringify(data, null, 2)}\n`,
  "utf8"
);

console.log(`Built ${builtChapters.length} whitepaper chapters.`);
