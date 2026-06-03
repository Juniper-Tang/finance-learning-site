# Whitepaper Visual Briefs

date: 2026-05-31
status: full_v2_svg_set
scope: `content/whitepaper/svg/`

## 用途

Visual brief 不是让用户再次判断金融内容，而是给 SVG 生产设定边界：

- 这张图解决哪个知识问题。
- 参考用户给的哪种画面格式。
- 哪些元素必须出现。
- 哪些视觉和金融表达不能出现。

## 统一视觉规则

来源：`references/design_benchmarks/visual_reference/PPT通用制图规范-v1.0.md`

- 画布：`viewBox="0 0 1280 720"`。
- 背景：透明。
- 色彩：黑 / 白 / 灰，只使用 `var(--p)`、`var(--s)`、`var(--t)` 与 opacity。
- 禁止：彩色填充、渐变、阴影、圆角卡片、粗边框、emoji、AI 感装饰。
- 线条：主轴 2px，结构线 0.5px，弱关联线 0.25-0.4px。
- 字体：标题 20px，副标题 13px，节点 11-17px，边缘注释 9.5px。
- 画面气质：学术克制 + 有机温度，局部密集 + 局部留白。

## 第一批 SVG

| SVG | 对应章节 | 参考格式 | 知识任务 |
| --- | --- | --- | --- |
| `whitepaper_navigation_system.svg` | 导读 | 轴测层级 + 目录系统 | 让首页成为目录和跳转入口，而不是正文堆叠页 |
| `market_mechanism_map.svg` | 第一章 | 轴测世界 / 角色网络 | 展示发行、交易、交易后、披露监管的角色关系 |
| `fund_etf_mechanics.svg` | 第三章 | 五栏解释 / 产品机器 | 把基金和 ETF 拆成资产、文件、价格、交易、摩擦五层 |
| `claim_dissection_ladder.svg` | 第八章 | 金字塔 / 阶梯 | 把社媒叙事从热度拆到证据，不允许直接跳到行动 |

## V2 信息架构重做

用户反馈第一批图“乍看还行，细看层级和信息排列粗糙”。因此新增：

- `DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`
- `content/whitepaper/svg/whitepaper_navigation_system_v2.svg`
- `content/whitepaper/svg/market_mechanism_map_v2.svg`
- `content/whitepaper/svg/fund_etf_mechanics_v2.svg`
- `content/whitepaper/svg/claim_dissection_ladder_v2.svg`
- `content/whitepaper/svg/SVG_READABILITY_AUDIT_V1.md`
- `content/whitepaper/visual_briefs/REMAINING_CHAPTER_SVG_PLAN_V1.md`

V2 不再优先追求“像参考图”，而是先确定图型：

| SVG V2 | 图型 | 主问题 |
| --- | --- | --- |
| `whitepaper_navigation_system_v2.svg` | 信息架构图 | 首页如何成为目录入口？ |
| `market_mechanism_map_v2.svg` | 阶段流程图 | 一笔交易经过哪些事件和机构？ |
| `fund_etf_mechanics_v2.svg` | 分层系统图 | 基金产品机器由哪些层组成？ |
| `claim_dissection_ladder_v2.svg` | 闸门流程 + 阶梯 | 社媒 claim 如何进入证据核验？ |

## 全章节 V2 SVG

本轮已把白皮书主线扩展到 11 张 v2 SVG。后续网站和交接以本表为准。

| SVG V2 | 对应章节 | 图型 | 主问题 |
| --- | --- | --- | --- |
| `whitepaper_navigation_system_v2.svg` | 导读 | 信息架构图 | 首页如何成为目录入口？ |
| `market_mechanism_map_v2.svg` | 第一章 | 阶段流程图 | 一笔交易经过哪些事件和机构？ |
| `asset_class_system_v2.svg` | 第二章 | 分层矩阵图 | 产品名称背后的底层暴露是什么？ |
| `fund_etf_mechanics_v2.svg` | 第三章 | 分层系统图 | 基金产品机器由哪些层组成？ |
| `company_disclosure_map_v2.svg` | 第四章 | 公司披露地图 | 如何从公司、报表、披露和市场解释理解股票？ |
| `portfolio_construction_flow_v2.svg` | 第五章 | 组合构建流程图 | 组合如何从产品清单升级为风险暴露系统？ |
| `risk_taxonomy_flow_v2.svg` | 第六章 | 风险分类 + 核查流程图 | 风险如何拆成可核查类别？ |
| `data_tool_lifecycle_v2.svg` | 第七章 | 数据生命周期图 | 数据、工具和回测分别能证明什么？ |
| `claim_dissection_ladder_v2.svg` | 第八章 | 闸门流程 + 阶梯 | 社媒 claim 如何进入证据核验？ |
| `region_rule_boundary_map_v2.svg` | 第九章 | 地区规则边界检查器 | 全球知识进入个人账户前要确认哪些规则边界？ |
| `reference_shelf_system_v2.svg` | 第十章 | 资料架系统图 | 遇到不同问题时应该读哪类来源？ |

## 质量闸门

每张 SVG 必须通过：

- XML 可解析。
- 无硬编码颜色。
- 无 `linearGradient` / `radialGradient` / `filter` / `drop-shadow`。
- 不进入 `site/`。
- 不出现具体证券、基金、ETF、仓位、时点、收益承诺。

当前验证记录：

- `xmllint --noout content/whitepaper/svg/*_v2.svg` 通过。
- 硬编码颜色、渐变、阴影、圆角卡片扫描无命中。
- Quick Look 预览已检查并修正第九章、第十章底部挤压问题。
- 已复制到 `site/assets/svg/`，用于白皮书网站。
