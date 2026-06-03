# Whitepaper Knowledge Restructure Report

date: 2026-05-31
status: completed_for_confirmation

## Learning Contract

- Real problem: 当前网站不是“人类可读的白皮书式指导网站”，而是把浅层模块、视觉样板和来源入口混在首页。
- Why learning is needed: 用户明确要求先重构知识结构，并参考根目录结构文档与外部内容组织样例，不要继续改网站。
- Source plan: 先读项目控制文件、学习路线、视觉/内容密度指南、来源清单，再联网读取用户提供的参考页面和权威投资者教育来源。
- Minimum proof: 产出一份可确认的白皮书知识结构文件，明确首页目录、章节树、每章密度、旧模块迁移和后续 SVG 清单。
- Deliverables: `content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md` and `content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`。
- Stop conditions: 不修改 `site/`；知识结构未确认前不生成 SVG、不继续做网站。

## 本轮读取的本地材料

- `README.md`
- `docs/PROJECT_CONTEXT.md`
- `docs/PROJECT_STATUS.md`
- `docs/TASKS.md`
- `docs/DECISIONS.md`
- `docs/SOURCE_INVENTORY.md`
- `docs/HANDOFF.md`
- `content/learning_routes/v1_expanded_learning_route.md`
- `content/site_blueprint/html_naming_and_structure.md`
- `content/site_blueprint/visual_graph_story_system.md`
- `content/site_blueprint/v2_visual_content_learning_guide.md`
- `content/site_blueprint/v2_layout_and_visual_composition.md`
- `references/research/`
- `references/design_benchmarks/README.md`

## 本轮联网参考

- `https://sola.wamo.city/lessons/agent-depth-usage-20260526/agent-depth-usage.html`
- `https://www.investor.gov/introduction-investing/getting-started/asset-allocation`
- `https://www.finra.org/investors/investing/investing-basics/risk`
- `https://www.finra.org/investors/investing/investment-products/mutual-funds`
- `https://www.sec.gov/about/reports-publications/investorpubsassetallocationhtm`
- `https://www.sec.gov/about/reports-publications/investor-publications/introduction-mutual-funds`
- `https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin`
- `https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks`
- `https://www.finra.org/investors/investing/investment-products/exchange-traded-funds-and-products`
- `https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4`
- `https://investor.amac.org.cn/investread/tzbdjczs/202006/t20200603_9658.html`
- `https://one.sse.com.cn/onething/gptz/`
- `https://www.investor.org.cn/learning_center/`

## 关键判断

1. 当前 V2 网站方向应暂停；问题不是继续微调视觉，而是先重建信息架构。
2. 首页必须从“模块堆叠”改成“白皮书目录 + 章节跳转”。
3. 旧 M00-M95 不应继续作为页面目录，只能作为素材映射。
4. 新知识结构应从“投资系统全景”开场，而不是从财务安全常识开场。
5. 基金/ETF、市场机制、股票披露、组合构建、策略学派、数据工具、社媒叙事、地区规则都必须成为独立章节。
6. SVG 不能只是换色，必须等知识对象确认后逐张写 visual brief 再生成。
7. Sub-agent 补充确认：主目录应更集中为“导读 + 第一章至第十章 + 附录”，并把“市场机制”放在第一主章。

## 产物

- 新增：`content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md`
- 新增：`content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`

## Learning Receipt

- Target level: L4 operational artifact
- Achieved level: L4
- Sources used: 本地项目控制文件、内容蓝图、来源清单、用户给定参考页面、SEC/Investor.gov/FINRA/AMAC/上交所/中国投资者网等来源
- Source-quality notes: 金融知识结构以官方投教、监管、交易所、行业协会为骨架；用户参考页只用于内容组织；社媒和社区仍只作为训练材料
- What changed: 从“可点击学习地图册”改为“白皮书式指导网站”的知识结构确认稿
- Applied artifact: `content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md` and `content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`
- Validation: 已明确 `site/` 不修改；已给出旧模块映射、章节密度要求和后续 SVG 清单
- Reuse location: 项目内 `content/whitepaper/`
- Remaining uncertainty: 用户已确认知识架构方向；仍需审查章节正文、首页目录模型细节和 SVG 分批计划
