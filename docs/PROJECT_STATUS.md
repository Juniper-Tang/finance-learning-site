# PROJECT_STATUS

last_updated: 2026-05-31

## 当前阶段

阶段：V1 beta 白皮书网站框架已可封版记录。白皮书知识结构、第一轮章节正文、外部证据闸门、全章节 v2 SVG、目录式首页、独立章节路由、内嵌概念词典、Reference Shelf 和全章节小节级图表已形成；下一阶段应从框架搭建转入内容二轮精修、来源映射和主图自解释性审计。

## 已完成

- 建立 Level 2 标准项目工作间。
- 完成外部资料调研，覆盖：
  - 个人财务安全和应急金；
  - 风险、资产配置、分散化；
  - 基金基础和股票交易基础；
  - 中国投资者保护和适当性管理；
  - Reddit、Bogleheads、X/Twitter 的社区和趋势观察；
  - ETF、基金流向、散户参与和 AI 主题风险；
  - 书籍路线和投资学派地图；
  - 轻游戏化学习、视觉叙事、Mermaid 图谱和知识地图设计；
  - 开源金融数据、回测、量化工具。
- 输出多份交叉验证报告。
- 形成 V0 基础学习路线、V1 扩展学习路线和测验题库。
- 形成后续 HTML 网站文件命名、数据结构、视觉方向和 Mermaid 图谱模板。
- 生成 `site/index.html`、`site/assets/` 和 `site/data/`。
- 实现可点击知识地图、模块详情、Mermaid 图谱、基础测验、趋势雷达、书籍地图和来源抽屉。
- 启动本地服务并通过 Chrome + Playwright 检查桌面和移动端。
- 将可复用的高风险金融学习资料筛选规则登记到 `AI_LEARNING_KB`。
- 归档用户提供的视觉和内容密度参考到 `references/design_benchmarks/`。
- 生成 `content/site_blueprint/v2_visual_content_learning_guide.md`，用于指导下一版网站重建。
- 使用 sub-agent 并行生成 V2 高密度内容、Reference Shelf 和整体页面编排方案。
- 生成 V2 并行工作总控和第一轮实施计划。
- 生成并接入 `site/data/module_chapters.json` 与 `site/data/reference_shelf.json`。
- 补齐 `site/data/source_cards.json` 的 V2 引用来源。
- 将 `site/index.html`、`site/assets/css/app.css`、`site/assets/js/app.js` 升级为 V2 首轮实现。
- 完成桌面 1440×900 和移动端 390×844 基础验证。
- 根据用户新反馈停止继续迭代网站视觉和前端。
- 读取用户提供的内容结构参考页 `https://sola.wamo.city/lessons/agent-depth-usage-20260526/agent-depth-usage.html`。
- 使用 sub-agent 分析该参考页的信息架构：首屏目录、分幕章节、锚点跳转、章节资产和实践段落。
- 新增 `content/whitepaper/WHITEPAPER_KNOWLEDGE_STRUCTURE_V1.md`，用于确认新版白皮书知识结构。
- 新增 `content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md`，合并主线程和 sub-agent 结论，作为优先给用户确认的主目录。
- 新增 `output/reports/2026-05-31_whitepaper_knowledge_restructure_report.md`，记录本轮学习审计和重构判断。
- 用户认可新版白皮书知识架构。
- 将读者可见命名改为“导读、第一章、第二章……”。
- 新增 `content/whitepaper/chapters/README.md`，定义章节写作模板。
- 使用 sub-agent 分四组补齐 `content/whitepaper/chapters/` 下 11 个章节正文。
- 新增 `content/whitepaper/CHAPTER_COMPLETION_QA.md` 和 `content/whitepaper/CHAPTER_QA_REPORT_V1.md`。
- 新增 `output/reports/2026-05-31_whitepaper_chapter_fill_report.md`。
- 新增 `content/whitepaper/CONTENT_EVIDENCE_GATE_V1.md`，把内容判断改为外部证据闸门。
- 使用旁路 sub-agent 做只读来源审查，结论为未发现阻塞级问题，可进入 SVG 样张阶段。
- 新增 `content/whitepaper/visual_briefs/` 第一批 visual brief。
- 新增 `content/whitepaper/svg/` 第一批 SVG 样张：
  - `whitepaper_navigation_system.svg`
  - `market_mechanism_map.svg`
  - `fund_etf_mechanics.svg`
  - `claim_dissection_ladder.svg`
- 完成 SVG XML 解析检查、硬编码颜色/渐变/阴影/圆角卡片扫描和 Quick Look 预览检查。
- 根据用户反馈确认第一批 SVG 信息架构仍粗糙。
- 新增 `content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`，吸收解释型图表的信息排列规则。
- 新增 v2 SVG 样张：
  - `whitepaper_navigation_system_v2.svg`
  - `market_mechanism_map_v2.svg`
  - `fund_etf_mechanics_v2.svg`
  - `claim_dissection_ladder_v2.svg`
- 完成 v2 SVG XML、视觉规范扫描和 Quick Look 预览检查，并修正基金图底部压线问题。
- 使用 sub-agent 新增 `content/whitepaper/svg/SVG_READABILITY_AUDIT_V1.md`，对第一批 v2 SVG 做只读可读性审计。
- 使用 sub-agent 新增 `content/whitepaper/visual_briefs/REMAINING_CHAPTER_SVG_PLAN_V1.md`，补齐剩余章节图表规划。
- 新增 7 张剩余章节 v2 SVG：
  - `asset_class_system_v2.svg`
  - `company_disclosure_map_v2.svg`
  - `portfolio_construction_flow_v2.svg`
  - `risk_taxonomy_flow_v2.svg`
  - `data_tool_lifecycle_v2.svg`
  - `region_rule_boundary_map_v2.svg`
  - `reference_shelf_system_v2.svg`
- 修正 `market_mechanism_map_v2.svg` 图型命名为“阶段流程图”，不再误称泳道图。
- 修正基金图缩写解释、第九章和第十章底部文字挤压问题。
- 新增 `scripts/build_whitepaper_site_data.mjs`，从白皮书章节和 SVG 生成站点数据。
- 生成 `site/data/whitepaper.json`，并复制 11 张 v2 SVG 到 `site/assets/svg/`。
- 将 `site/index.html`、`site/assets/css/app.css`、`site/assets/js/app.js` 重建为白皮书阅读器：
  - 首页只放目录、边界和阅读路径；
  - 点击章节进入独立 hash 路由；
  - 每章显示主 SVG、正文、表格、练习和章节导航；
  - Reference Shelf 独立为来源入口页；
  - 移动端章节优先显示正文和主图，不再让章节小目录占满首屏。
- 使用 in-app browser 和本机 Chrome headless 验证桌面、移动端目录页和章节页，未发现横向页面溢出。
- 根据用户最新反馈修正首页主框架：
  - 右侧 `FIG. 00` 导航图退出首页主入口；
  - 新增学习目的一级目录 `purposeGroups`；
  - 每个学习目的下挂载对应章节作为二级入口。
- 修正章节读者主阅读流：
  - `本章知识对象`、`本章不回答什么`、`needs_review` 不再出现在章节正文和章节小目录；
  - `概念地图说明` 这类维护段不再进入读者正文；`对比表 / 矩阵`、`本章 Reference Shelf` 在读者界面分别显示为 `关键对照表`、`延伸来源`；
  - 章节内锚点改为 `#chapter/<chapter_id>/<section_id>`，避免点击小目录后跳回首页。
- 派出旁路可读性 / 知识图谱 / 交互纠察 Agent，输出 `output/reports/2026-05-31_reader_ia_ux_audit.md`。
- 主线程输出 `output/reports/2026-05-31_reader_ia_correction_report.md`。
- 在目录页新增内嵌“概念词典”：
  - 不新增顶部独立入口；
  - 不再放入主目录，避免和下方词典区形成视觉重复；
  - 当前包含 6 个领域、42 个词条，每个词条提供解释、比喻、记忆点和对应章节。
- 对读者界面里的部分 snake_case 维护标签做中文化显示，降低代码字段感。
- 根据用户对首页上半部分的反馈，主目录不再采用“左边章节 / 右边一级目的”的并列结构，改成单一嵌套目录：
  - 一级目的作为父级容器；
  - 对应章节作为该目的下的子项；
  - 当前为三个一级目的：先建立市场全局地图、读懂正式材料、形成判断框架。
- 章节正文不再展示 `概念地图说明` 段，避免把 SVG 命名、图件地址和维护层字段暴露给读者。
- 概念词典从双列卡片改成单列展开列表，展开一个词条时不会牵动旁边列。
- 首页主目录视觉权重已提升：
  - 一级目的标题改为首页级大字号；
  - 对应章节改为纵向整行目录，不再是小卡片或横向压缩排列；
  - 桌面端章节标题约 28px、单行入口约 116px 高，接近最初白皮书目录的阅读尺度。
- 根据用户反馈将主目录字号略微收敛，保留白皮书目录的醒目程度，但降低“太莽”的压迫感。
- 从首页主目录移除“概念词典”目录行，只在目录下方保留独立词典区，避免视觉重复。
- 本轮已把 V1 beta 当前进度写入 `docs/HANDOFF.md`，并准备写入跨项目 `AI_LEARNING_KB` 作为可复用学习经验。
- 新增 `content/whitepaper/visual_briefs/SECTION_DIAGRAM_SYSTEM_V1.md`，规定小节级图表先抽取 `diagram spec`，不让 sub-agent 直接随手画最终图。
- 新增 `content/whitepaper/section_diagrams/` 下 10 个章节图表 spec 文件，为第一章至第十章接入 51 张小节图表。
- 更新 `scripts/build_whitepaper_site_data.mjs`、`site/assets/js/app.js` 和 `site/assets/css/app.css`，使章节页可按小节标题自动插入 compare / flow / axis / timeline / network / cycle / icon-grid 小图表。
- 根据用户反馈将小节图视觉从“小表格感”调整为更轻量的点线图、流程草图、几何图标和低密度关系图。
- 根据用户对第二章 `9. 加密资产` 图表的反馈，修正 flow 图型规则：
  - flow 节点只显示短标签，不再显示说明段落；
  - 删除底部箭头，改成点线路径；
  - 该图已从 6 个并列说明块压缩成 4 个观察入口：底层、持有、渠道、规则。
- 已用 in-app browser 检查桌面和移动端第一章至第十章小节图表，无页面级横向溢出，也未暴露维护字段。

## 未完成

- 尚未加入具体基金或 ETF 文件阅读样本。
- 尚未将 Mermaid / Lucide 依赖本地化。
- 尚未扩充更多题库和错题复习模式。
- 尚未做实时 Reddit/X 抓取；当前趋势雷达是静态训练材料。
- 用户已认可新版白皮书知识架构；第一轮章节正文已补齐。
- 尚未对章节正文做二轮统一编辑。
- 尚未将来源卡结构化映射到每章。
- 源 Markdown 中仍保留 `本章知识对象` 和部分 snake_case 维护字段；当前只在站点渲染层隐藏，后续需要二轮内容编辑时人类化。
- 章节主图仍需做自解释性审计；后续优先修图本身的标题、标签、层级、留白和阅读路径，不默认增加“怎么读”的长导语。
- 概念词典当前是第一版人工筛选词条；后续可从章节正文继续抽取补充，并增加同义词检索或正文词条反链。
- 小节级图表已覆盖第一章至第十章；后续主要风险不在覆盖率，而在二轮精修时进一步减少文字、增强图形化表达。

## 当前判断

当前 V1 beta 可以作为第一版 demo 的阶段性基线。后续不要回到旧 M00/M30/M50 样板，也不要把首页改回正文堆叠页。

后续更稳妥的顺序是：

1. 继续以当前白皮书网站为主线。
2. 继续保持“读者界面”和“维护层字段”分离；内部 token 不进主阅读流。
3. 主线程二轮统一术语、来源等级和章节密度。
4. 将来源卡结构化映射到每章。
5. 再补真实材料阅读样本、练习和附录工具表。
6. 继续压缩小节图表文字，增强点线、循环、图标和空间关系表达。

## 风险

- 金融资料如果没有来源分级，容易混入营销、荐股或投机内容。
- 技术工具容易让新手误以为“能回测 = 能赚钱”。
- 网站如果做得太像课程文章目录，会失去用户偏好的架构图学习体验。
- 社媒趋势如果直接进入结论层，会把“大家在讨论什么”误读成“应该买什么”。
- 游戏化如果做成排行榜、收益积分或刺激型反馈，会把学习网站带偏成投资游戏。
- 如果未确认知识结构就继续做前端，会继续出现“视觉换皮、内容浅、首页堆叠”的问题。
