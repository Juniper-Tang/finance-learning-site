# HANDOFF

last_updated: 2026-05-31

## 当前系统进度

状态：V1 beta 框架已可封版记录。下一轮应进入“内容二轮精修 / 来源映射 / 主图自解释性审计”，不要再把主框架推倒重来。

当前本地版本已经形成：

- 白皮书式首页：首屏是总目录，不是营销页，也不把正文堆在主页。
- 单一主目录结构：三个一级目的作为父级容器，章节作为子项，视觉上是纵向书籍目录。
- 独立章节路由：点击目录进入 `#chapter/<chapter_id>`，章节正文不再混在首页。
- 读者界面与维护层分离：`本章知识对象`、`本章不回答什么`、`概念地图说明`、`needs_review`、SVG 文件命名等维护信息不进入读者主阅读流。
- 概念词典：放在首页目录下方，作为辅助查词区，不放进主目录重复占位；当前为 6 个领域、42 个词条，单列展开，避免展开错位。
- Reference Shelf：保留为来源入口，不和主目录、词典混在同一层。
- 小节级图表层：第一章至第十章已接入 51 张小节图表，插入具体小节上方，用于解释局部机制，不替代章节主图。

当前不要回退：

- 不回到旧 `M00/M30/M50` 模块墙。
- 不回到“左边章节目录 / 右边一级目的图”的并列结构。
- 不把概念词典放回主目录行里。
- 不把内部 slug、文件路径、source ID 或 agent-facing 字段暴露给读者。
- 不用小卡片式横排目录压缩白皮书主目录。

下一阶段推荐顺序：

1. 二轮统一章节正文术语、语气、密度和 `needs_review`。
2. 将来源卡结构化映射到每章，形成可追溯但不打扰读者的 Reference Shelf。
3. 做每章主图的自解释性审计：优先改图的标题、标签、层级、留白和阅读方向；只有新符号或多层读法确实需要时，才加极短 caption。
4. 补真实基金 / ETF / 公司文件阅读样本和章节练习。
5. 继续做二轮内容精修和来源映射时，保留这套小节图表机制；不要回退成表格式小卡片。
6. 再考虑主图 SVG 二次精修和移动端阅读优化。

## 表达口径校准

用户澄清：从零基础学习投资理财，必然需要比喻化、生活化、可记住的解释；问题不是“基础”，而是不能用低估读者的方式讲基础。

后续写作和改稿遵守：

- 面向零基础，但不低智化。
- 可以用比喻、类比、反例和记忆钩子解释行业词。
- 不能把内容降级成泛泛常识、空洞安全提醒或低密度鸡汤。
- “白皮书密度”不是堆更难的词，而是补足概念边界、机制、例子、反例、正式材料入口和来源层级。
- 图优先自解释；不要默认给每张主图补“怎么读”的长导语。

## 最新增量：小节级图表系统

用户希望在章节小节中加入更多流程图、坐标图、关系图和几何小图，但不能破坏当前白皮书编排结构。用户进一步反馈：小节图不要像“小表格”，应更接近轻量点线图、流程草图和带一点手绘感的 SVG 图解，用来降低文字密度和增加理解趣味。

本轮已完成：

- 新增小节图表规则文档：
  - `content/whitepaper/visual_briefs/SECTION_DIAGRAM_SYSTEM_V1.md`
- 新增全章节图表 spec：
  - `content/whitepaper/section_diagrams/ch01_market_mechanism.json`
  - `content/whitepaper/section_diagrams/ch02_asset_classes.json`
  - `content/whitepaper/section_diagrams/ch03_funds_etfs_index_products.json`
  - `content/whitepaper/section_diagrams/ch04_stocks_and_companies.json`
  - `content/whitepaper/section_diagrams/ch05_portfolio_and_strategy.json`
  - `content/whitepaper/section_diagrams/ch06_risk_system.json`
  - `content/whitepaper/section_diagrams/ch07_data_and_tools.json`
  - `content/whitepaper/section_diagrams/ch08_social_narrative_dissection.json`
  - `content/whitepaper/section_diagrams/ch09_region_rules.json`
  - `content/whitepaper/section_diagrams/ch10_reference_shelf.json`
- 新增跨项目学习库条目：
  - `/Users/juniper/Desktop/demo/AI_LEARNING_KB/entries/site_pipeline/L014__site_pipeline__section-diagram-spec-pipeline.md`
- 更新构建脚本：
  - `scripts/build_whitepaper_site_data.mjs` 会读取 `content/whitepaper/section_diagrams/*.json`，并把 `sectionDiagrams` 写入对应章节数据。
- 更新站点渲染：
  - `site/assets/js/app.js` 会在对应小节标题后插入图表。
  - `site/assets/css/app.css` 新增黑白灰、细线、低饱和的小节图表组件。
- 当前覆盖范围：
  - 第一章 6 张；
  - 第二章至第十章各 5 张；
  - 合计 51 张小节图表。
- 当前图型：
  - compare；
  - flow；
  - axis；
  - timeline；
  - network；
  - cycle；
  - icon-grid。
- 用户复查后新增 flow 质量闸门：
  - flow 不再渲染节点详情段落，只显示短标签；
  - 不再使用底部箭头串联，改为点线路径；
  - 3-5 个节点优先，超过 5 个应拆图或改成 network / icon-grid；
  - 第二章 `9. 加密资产` 已从 6 个解释块压缩为 4 个入口：底层、持有、渠道、规则。

已检查：

- `node --check site/assets/js/app.js`
- `node --check scripts/build_whitepaper_site_data.mjs`
- `node scripts/build_whitepaper_site_data.mjs`
- in-app browser 桌面 1440×900：第一章至第十章图表数量正确，无页面级横向溢出，无维护字段外露。
- in-app browser 移动端 390×844：第一章至第十章图表数量正确，无页面级横向溢出，无维护字段外露。
- in-app browser 已复查 `#chapter/ch02_asset_classes/9-加密资产`：无箭头、无横向溢出，只显示 4 个 flow 节点。
- flow 修正后再次扫描导读和第一章至第十章：图表数量均正确，flow 箭头为 0，无页面级横向溢出，无维护字段泄露。

截图留档：

- `output/reports/screenshots/2026-05-31_desktop_section_diagram.png`
- `output/reports/screenshots/2026-05-31_mobile_section_diagram.png`
- `output/reports/screenshots/2026-05-31_final_desktop_section_diagrams.png`
- `output/reports/screenshots/2026-05-31_final_mobile_section_diagrams.png`
- `output/reports/screenshots/2026-05-31_flow_diagram_fix_crypto_viewport.png`
- `output/reports/screenshots/2026-05-31_flow_diagram_fix_crypto_mobile_viewport.png`

## 本轮完成

用户要求先完成调研，并把筛选资料、报告、后续 HTML 命名格式和文件夹建设格式落到当前项目文件夹。

本轮已完成：

- 建立标准工作间。
- 输出项目入口文件和 AI 交接文件。
- 完成多源调研。
- 生成多份交叉验证报告。
- 生成第一版学习路线和基础测验题库。
- 生成 HTML 网站命名和结构建议。
- 在 `/Users/juniper/Desktop/demo/AI_LEARNING_KB/` 新增可复用学习条目。
- 根据用户反馈补充全球社区、Reddit、Bogleheads、X/Twitter、主流趋势和书籍学派调研。
- 生成 V1 扩展学习路线，加入 M70/M80/M90/M95 模块。
- 根据用户反馈补充轻游戏化学习、视觉叙事、知识图谱和 Mermaid 模板调研。
- 生成 V1 视觉图谱蓝图，明确“可点击的投资学习地图册”方向。
- 生成第一版本地 HTML 网站 `site/index.html`。
- 启动本地服务并验证桌面/移动端页面加载、图谱渲染、模块点击、测验反馈和横向溢出。
- 归档用户拖入的视觉和内容密度参考：原 `未命名文件夹` 已改为 `references/design_benchmarks/`。
- 读取视觉规范、HTML/SVG 样本和 OpenClaw 橙皮书 PDF，提取 V2 视觉与内容密度规则。
- 生成 `content/site_blueprint/v2_visual_content_learning_guide.md`。
- 使用 sub-agent 并行完成三条 V2 准备线：
  - `content/v2_modules/m00_m30_m50_density_draft.md`
  - `content/reference_shelf/v1_reference_shelf.md`
  - `content/site_blueprint/v2_layout_and_visual_composition.md`
- 主线程生成 `docs/V2_BUILD_ORCHESTRATION.md` 和 `docs/V2_IMPLEMENTATION_PLAN.md`。
- 生成 `site/data/module_chapters.json` 和 `site/data/reference_shelf.json`。
- 补齐 `site/data/source_cards.json` 中 V2 引用但缺失的来源卡。
- 实现 V2 首轮网站：黑白灰 atlas 首页、checkpoint rail、Reference Shelf、M00/M30/M50 高密度章节。
- 使用本机 Chrome 验证桌面和移动端页面加载、Reference Shelf、M30 章节、来源抽屉和横向溢出。
- 用户明确否定当前 V2：内容密度仍远远不够、交互不应把正文堆在主页、首页应先是目录并能跳转到章节界面。
- 根据用户要求暂停修改 `site/`，不再继续做视觉微调或前端实现。
- 读取用户提供的内容结构参考页 `https://sola.wamo.city/lessons/agent-depth-usage-20260526/agent-depth-usage.html`。
- 使用 sub-agent 分析参考页的信息架构：首屏目录、大章/小节、锚点跳转、章节资产、实践段落和来源入口。
- 新增白皮书知识结构确认稿：`content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md`。
- 新增白皮书主目录优先确认稿：`content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`。
- 新增本轮报告：`output/reports/2026-05-31_whitepaper_knowledge_restructure_report.md`。
- 用户认可这一轮知识架构。
- 将读者可见命名改为“导读、第一章、第二章……”。
- 新增章节写作指南：`content/whitepaper/chapters/README.md`。
- 使用 sub-agent 分组补齐 `content/whitepaper/chapters/` 下导读和第一章至第十章。
- 新增章节 QA 报告：`content/whitepaper/CHAPTER_QA_REPORT_V1.md`。
- 新增章节补齐报告：`output/reports/2026-05-31_whitepaper_chapter_fill_report.md`。
- 用户说明自己无法判断金融内容好坏，要求建立比用户和主 Agent 更强的外部判断机制。
- 新增外部证据闸门：`content/whitepaper/CONTENT_EVIDENCE_GATE_V1.md`。
- 使用旁路 sub-agent 做只读来源审查，结论：未发现阻塞级问题，可以进入 SVG 样张阶段；地区规则、复杂 ETF/ETP、工具回测、社媒样本仍需发布前 `needs_review`。
- 新增第一批 visual brief：
  - `content/whitepaper/visual_briefs/whitepaper_navigation_system.md`
  - `content/whitepaper/visual_briefs/market_mechanism_map.md`
  - `content/whitepaper/visual_briefs/fund_etf_mechanics.md`
  - `content/whitepaper/visual_briefs/claim_dissection_ladder.md`
- 新增第一批 SVG：
  - `content/whitepaper/svg/whitepaper_navigation_system.svg`
  - `content/whitepaper/svg/market_mechanism_map.svg`
  - `content/whitepaper/svg/fund_etf_mechanics.svg`
  - `content/whitepaper/svg/claim_dissection_ladder.svg`
- 已用 `xmllint` 检查 SVG 可解析，用正则扫描硬编码颜色、渐变、阴影和圆角卡片，用 Quick Look 预览 PNG 做视觉检查。
- 用户反馈第一批 SVG 只是风格接近，但层级、信息排列、图表辅助理解和溢出处理仍粗糙。
- 新增图表信息架构规则：`content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`。
- 新增 v2 SVG：
  - `content/whitepaper/svg/whitepaper_navigation_system_v2.svg`
  - `content/whitepaper/svg/market_mechanism_map_v2.svg`
  - `content/whitepaper/svg/fund_etf_mechanics_v2.svg`
  - `content/whitepaper/svg/claim_dissection_ladder_v2.svg`
- v2 已转为更明确的图型：信息架构图、阶段流程图、分层系统图、闸门流程图。
- 使用 sub-agent 完成只读 SVG 可读性审计：`content/whitepaper/svg/SVG_READABILITY_AUDIT_V1.md`。
- 使用 sub-agent 完成剩余章节 SVG 计划：`content/whitepaper/visual_briefs/REMAINING_CHAPTER_SVG_PLAN_V1.md`。
- 根据审计将 `market_mechanism_map_v2.svg` 从“泳道图”修正为“阶段流程图”口径。
- 补齐剩余 7 张 v2 SVG：
  - `asset_class_system_v2.svg`
  - `company_disclosure_map_v2.svg`
  - `portfolio_construction_flow_v2.svg`
  - `risk_taxonomy_flow_v2.svg`
  - `data_tool_lifecycle_v2.svg`
  - `region_rule_boundary_map_v2.svg`
  - `reference_shelf_system_v2.svg`
- 11 张 v2 SVG 已通过 XML 解析、视觉规范扫描和预览检查；已修正第九章、第十章预览文字挤压问题。
- 新增构建脚本 `scripts/build_whitepaper_site_data.mjs`，将白皮书 Markdown 和 SVG 转成 `site/data/whitepaper.json` 并复制 SVG 到 `site/assets/svg/`。
- 重建 `site/` 为白皮书阅读器：
  - `#toc` 是目录入口，不堆正文；
  - `#chapter/<chapter_id>` 是独立章节视图；
  - `#reference` 是资料架和来源入口；
  - `#appendix` 是图谱清单；
  - 桌面保留章节侧栏，移动端优先显示正文和主图。
- 已通过 in-app Browser 和 Chrome headless 验证：桌面 1440×900、移动端 390×844 的目录页和章节页无页面级横向溢出，SVG 均加载成功。
- 用户最新指出：首页右侧导航图不应替代一级目录，章节页 `本章知识对象` 和 `本章不回答什么` 对读者造成认知负担。
- 已将首页右侧从 `FIG. 00` 静态导航 SVG 改为学习目的一级目录：
  - 目的一：先建立市场全局地图；
  - 目的二：读懂正式材料；
  - 目的三：形成判断框架；
  - 目的四：回到地区与来源边界。
- 已在章节阅读器中过滤维护区块：`本章知识对象`、`本章不回答什么`、`needs_review` 不进入主正文和章节小目录。
- 已将章节小目录链接改为 `#chapter/<chapter_id>/<section_id>`，点击后仍停留在当前章节并滚动到段落。
- 已派出旁路可读性 / 知识图谱 / 交互纠察 Agent，输出：
  - `output/reports/2026-05-31_reader_ia_ux_audit.md`
- 主线程补充本轮修正报告：
  - `output/reports/2026-05-31_reader_ia_correction_report.md`
- 用户要求新增词典功能，但不要放顶部独立入口，交互尽量简单。
- 已在白皮书目录页内嵌“概念词典”：
  - 不再放入主目录，避免和下方词典区重复；
  - 词典按 6 个领域分组，共 42 个词条；
  - 每个词条可展开查看解释、比喻、记忆点和对应章节。
- 根据用户补充反馈继续修正：
  - 首页上半部分改为一个主目录，不再是左侧子目录、右侧一级目录的两套系统；
  - 一级目的成为父级容器，对应章节放在容器下；
  - 当前保留三个一级目的：先建立市场全局地图、读懂正式材料、形成判断框架；
  - `概念地图说明` 维护段不再进入章节正文，避免暴露 `svg_*` 命名、图件地址和维护层字段；
  - 概念词典改为单列展开列表，避免左侧词条展开时右侧词条跟着错位。
- 根据用户要求提升主目录视觉权重：当前主目录仍保持“一级目的包住章节”的结构，但展示上改为大字号、整行、纵向铺开的书籍目录，不再是小型横向卡片。

## 关键文件

- `output/reports/2026-05-31_research_synthesis.md`
- `references/research/01_source_quality_matrix.md`
- `references/research/02_cross_validation_report.md`
- `references/research/03_official_learning_sources.md`
- `references/research/04_open_source_tools_review.md`
- `references/research/05_global_social_trend_radar.md`
- `references/research/06_books_and_investing_schools.md`
- `references/research/07_playful_knowledge_design_patterns.md`
- `content/learning_routes/v0_beginner_learning_route.md`
- `content/learning_routes/v1_expanded_learning_route.md`
- `content/quizzes/v0_beginner_quiz_bank.md`
- `content/site_blueprint/html_naming_and_structure.md`
- `content/site_blueprint/fun_explainer_patterns.md`
- `content/site_blueprint/visual_graph_story_system.md`
- `content/site_blueprint/mermaid_diagram_templates.md`
- `content/site_blueprint/v2_visual_content_learning_guide.md`
- `references/design_benchmarks/README.md`
- `references/design_benchmarks/visual_reference/`
- `references/design_benchmarks/content_density_reference/`
- `content/v2_modules/m00_m30_m50_density_draft.md`
- `content/reference_shelf/v1_reference_shelf.md`
- `content/site_blueprint/v2_layout_and_visual_composition.md`
- `content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md`
- `content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`
- `content/whitepaper/CHAPTER_COMPLETION_QA.md`
- `content/whitepaper/CHAPTER_QA_REPORT_V1.md`
- `content/whitepaper/CONTENT_EVIDENCE_GATE_V1.md`
- `content/whitepaper/chapters/README.md`
- `content/whitepaper/chapters/ch00_guide.md`
- `content/whitepaper/chapters/ch01_market_mechanism.md`
- `content/whitepaper/chapters/ch02_asset_classes.md`
- `content/whitepaper/chapters/ch03_funds_etfs_index_products.md`
- `content/whitepaper/chapters/ch04_stocks_and_companies.md`
- `content/whitepaper/chapters/ch05_portfolio_and_strategy.md`
- `content/whitepaper/chapters/ch06_risk_system.md`
- `content/whitepaper/chapters/ch07_data_and_tools.md`
- `content/whitepaper/chapters/ch08_social_narrative_dissection.md`
- `content/whitepaper/chapters/ch09_region_rules.md`
- `content/whitepaper/chapters/ch10_reference_shelf.md`
- `content/whitepaper/visual_briefs/README.md`
- `content/whitepaper/visual_briefs/whitepaper_navigation_system.md`
- `content/whitepaper/visual_briefs/market_mechanism_map.md`
- `content/whitepaper/visual_briefs/fund_etf_mechanics.md`
- `content/whitepaper/visual_briefs/claim_dissection_ladder.md`
- `content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`
- `content/whitepaper/svg/whitepaper_navigation_system.svg`
- `content/whitepaper/svg/market_mechanism_map.svg`
- `content/whitepaper/svg/fund_etf_mechanics.svg`
- `content/whitepaper/svg/claim_dissection_ladder.svg`
- `content/whitepaper/svg/whitepaper_navigation_system_v2.svg`
- `content/whitepaper/svg/market_mechanism_map_v2.svg`
- `content/whitepaper/svg/fund_etf_mechanics_v2.svg`
- `content/whitepaper/svg/claim_dissection_ladder_v2.svg`
- `content/whitepaper/svg/asset_class_system_v2.svg`
- `content/whitepaper/svg/company_disclosure_map_v2.svg`
- `content/whitepaper/svg/portfolio_construction_flow_v2.svg`
- `content/whitepaper/svg/risk_taxonomy_flow_v2.svg`
- `content/whitepaper/svg/data_tool_lifecycle_v2.svg`
- `content/whitepaper/svg/region_rule_boundary_map_v2.svg`
- `content/whitepaper/svg/reference_shelf_system_v2.svg`
- `content/whitepaper/svg/SVG_READABILITY_AUDIT_V1.md`
- `content/whitepaper/visual_briefs/REMAINING_CHAPTER_SVG_PLAN_V1.md`
- `scripts/build_whitepaper_site_data.mjs`
- `site/data/whitepaper.json`
- `site/assets/svg/`
- `docs/V2_BUILD_ORCHESTRATION.md`
- `docs/V2_IMPLEMENTATION_PLAN.md`
- `output/reports/2026-05-31_whitepaper_knowledge_restructure_report.md`
- `output/reports/2026-05-31_whitepaper_chapter_fill_report.md`
- `output/reports/2026-05-31_reader_ia_ux_audit.md`
- `output/reports/2026-05-31_reader_ia_correction_report.md`
- `site/data/module_chapters.json`
- `site/data/reference_shelf.json`
- `output/reports/2026-05-31_site_v2_build_report.md`
- `output/reports/2026-05-31_depth_upgrade_global_social_books.md`
- `output/reports/2026-05-31_visual_learning_design_research.md`
- `output/reports/2026-05-31_site_v1_build_report.md`
- `site/index.html`
- `site/assets/css/app.css`
- `site/assets/js/app.js`
- `site/data/learning_map.json`
- `site/data/quiz_bank.json`
- `site/data/source_cards.json`
- `site/data/diagrams.json`

## 重要判断

1. 先做“财务安全 + 风险 + 基金/股票基础 + 工具层”的学习网站。
2. 开源量化工具只能作为后期学习工具，不作为收益来源。
3. 所有金融内容都要有来源分级。
4. 网站可以有趣，但底层资料必须严谨。
5. 中国信源不是默认中心；只有涉及境内产品、A 股、人民币资产和本地监管时才作为规则层。
6. Reddit、Bogleheads、X/Twitter 应进入“观察和训练层”，不要进入“结论和推荐层”。
7. 书单应按投资学派和学习阶段组织，而不是做成无序推荐列表。
8. 网站视觉方向是“可点击的投资学习地图册”，不是金融终端、课程文章墙或投资游戏。
9. 轻游戏化只采用关卡、任务、进度和错题反馈；不采用排行榜、收益积分或刺激交易的反馈。
10. Mermaid 是 V1 图谱主工具；大型图谱库等模块节点超过 80-100 个后再考虑。
11. V1 采用 CDN 版 Mermaid 和 Lucide；如果用户要离线稳定使用，下一步应本地化依赖。
12. V2 视觉应从彩色卡片式学习地图升级为黑白灰图谱白皮书。
13. V2 内容应从短卡片升级为地图层、白皮书层、练习层和来源层；首页仍保持简洁。
14. OpenClaw 橙皮书只作为内容密度和排布参考，不作为金融事实来源。
15. V2 首轮实现范围已锁定并完成：首页 + M00/M30/M50 + Reference Shelf。
16. 当前 V2 已被用户否定，不应继续基于它扩展模块或微调视觉。
17. 新方向是“白皮书式指导网站”：首页只放目录和跳转入口，正文进入独立章节页或章节视图。
18. 旧 M00-M95 应降级为素材映射，不再作为新版页面目录。
19. 图不应是 Mermaid 换色；应在知识结构确认后逐章写 visual brief，再生成单张 SVG。
20. 读者可见章节命名应使用“导读、第一章、第二章……”，内部 slug 只用于排序和构建。
21. 第一轮正文已补齐，但进入网站前仍需要二轮编辑、来源标签统一和 visual brief。
22. 内容质量判断不应依赖用户主观判断；采用外部证据闸门：监管、交易所、官方投教、行业协会、披露文件、官方数据源优先。
23. 第一批 SVG 只表达知识结构和核验路径，不表达投资行动。
24. SVG 后续应以 v2 的信息架构规则为准：一图一问、先定图型、阅读路径可见、语义分组优先、文字安全区先于画面密度。
25. 当前网站已经切到白皮书目录式阅读器；不要再用旧 M00-M95 模块墙作为首页结构。
26. 移动端章节页不要先显示长目录侧栏；优先显示章节标题、摘要和主图。
27. 首页主入口应按学习目的组织一级目录，章节是二级入口；静态导航 SVG 不应占据目录主位。
28. `本章知识对象`、`本章不回答什么`、`needs_review` 属于维护层或边界层，不应直接进入读者主阅读流。
29. 后续图表改版必须使用验收清单：一图一问、图型匹配、阅读路径可见、节点类型有语义、文字安全区优先。
30. 概念词典属于目录页的一部分，不做顶部独立入口；优先保持展开/收起的简单交互。
31. 首页主目录必须表现为父子包裹关系：一级目的包住对应章节；不要再拆成左右两套目录。
32. 章节正文不得展示图件文件名、SVG slug 或维护层表格；这些只属于构建数据、附录或维护文档。
33. 主目录是首页核心，不应被设计成和词典/普通关键词一样的小组件；视觉尺度应接近白皮书目录行。

## 下一步建议

下一轮建议继续在当前白皮书网站上做二轮内容编辑和来源映射，不要回到旧版视觉路线：

```text
继续基于 site/index.html、site/assets/css/app.css、site/assets/js/app.js 和 site/data/whitepaper.json。
不要把首页改回正文堆叠页。
优先做二轮章节编辑：把源 Markdown 中的内部 token 人类化；做每张主图的自解释性审计，优先修图本身的标题、标签、层级、留白和阅读方向；再做来源映射、真实材料阅读样本和 Reference Shelf 精修。
不要推荐具体股票或基金。
```

## needs_review

- 用户的实际地区、可投资市场、账户状态、债务、收入、应急金情况未知。
- 是否最终以人民币/A 股/国内公募基金为主，还是加入美股/海外 ETF，仍需要用户确认；但学习路线已按全球化版本扩展。
- X/Twitter 和 Reddit 内容是否进入网站正文，还是只做“观点拆解训练场”，需要用户确认。
- 网站语言是否中文为主、英文来源辅助，还是双语，需要用户确认。
- 用户可能会提供自己的视觉参考；目前已按轻松、图谱优先、轻游戏化路线准备。
- 是否要加入《小狗钱钱》阅读笔记，需要用户提供自己的摘录或允许重新整理。
- 是否需要离线可用版本，需要用户确认；当前 Mermaid 和 Lucide 依赖 CDN。
- 用户是否接受 V2 的黑白灰图谱白皮书方向，需要在样板页面后确认。
- 用户已认可新版白皮书知识结构；章节正文第一轮已补齐，当前需要确认是否进入 visual brief。
- 首页是否采用“白皮书目录 + 知识全景图 + Reference Shelf 入口”的模式，需要确认。
- 是否先扩写 Chapter 04 “基金、ETF 与产品结构”作为白皮书样板，需要确认。
- 第一批 SVG 是否符合用户视觉参考的“格式感”和信息密度，需要用户确认。
- v2 SVG 是否更符合“图表辅助理解、层级架构清晰”的标准，需要用户确认。
