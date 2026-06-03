# HTML Naming And Structure

date: 2026-05-31

## 推荐下一阶段文件结构

生成网站时建议升级为 Level 3 的轻量实现结构：

```text
site/
  index.html
  assets/
    css/
      app.css
    js/
      app.js
  data/
    learning_map.json
    quiz_bank.json
    source_cards.json
    glossary.json
    social_trend_radar.json
    book_map.json
    investing_schools.json
    diagrams.json
    visual_tokens.json
```

如果只做单页，也可以先用：

```text
index.html
```

但长期建议放入 `site/`，避免根目录变乱。

## 模块命名

模块 ID 使用稳定编号：

```text
M00_money_safety
M10_risk_profile
M20_asset_allocation
M30_fund_basics
M40_stock_basics
M50_risk_red_flags
M60_tool_lab
M70_global_trend_radar
M80_books_and_schools
M90_practice_loop
M95_market_boundary
```

子模块使用：

```text
M31_fund_types
M32_fund_fees
M33_fund_nav
M41_stock_company
M42_stock_trading_rules
M61_data_sources
M62_backtesting
M71_reddit_bogleheads_consensus
M72_x_twitter_sentiment_filter
M73_fund_flow_observation
M74_theme_hype_detector
M81_money_behavior_books
M82_index_investing_books
M83_asset_allocation_books
M84_stock_picking_books
M85_risk_failure_books
M91_before_buying_checklist
M92_social_post_dissection
M93_market_narrative_journal
```

## 内容卡片格式

建议每个学习卡片包含：

```json
{
  "id": "M10-C001",
  "module": "M10_risk_profile",
  "title": "风险承受能力",
  "plain_explanation": "你能承受多大波动，而不影响生活和计划。",
  "fun_explanation": "它像仪表盘上的红线，不是为了限制你，而是防止发动机烧坏。",
  "must_know": [
    "财务状况",
    "投资期限",
    "可承受亏损",
    "心理承受"
  ],
  "source_ids": ["SRC-INVESTOR-001", "SRC-NFRA-001"],
  "quiz_ids": ["Q-M10-001", "Q-M10-002"]
}
```

## 测验题格式

```json
{
  "id": "Q-M30-001",
  "module": "M30_fund_basics",
  "question": "基金为什么仍然可能亏损？",
  "type": "single_choice",
  "options": [
    "因为基金持有的资产会涨跌",
    "因为基金一定不受监管",
    "因为基金没有费用",
    "因为基金不能赎回"
  ],
  "answer": 0,
  "explanation": "基金是组合投资工具，但底层股票、债券等资产仍会波动。",
  "source_ids": ["SRC-AMAC-001", "SRC-FINRA-002"]
}
```

## 页面结构建议

首屏：

- 一句话定位：从零开始，不急着买，先搭好投资学习地图。
- 知识地图：M00 到 M95。
- 当前建议：先完成 M00 和 M10。
- 当前任务面板：告诉用户今天只做哪一个 checkpoint。

主体：

- 左侧或顶部：阶段导航。
- 中间：模块卡片。
- 右侧或底部：自测进度和风险红旗。

工具层：

- 默认折叠。
- 展开前显示提醒：工具用于学习，不用于自动赚钱。

趋势层：

- 默认显示为“雷达”或“训练场”，不要显示成投资推荐流。
- Reddit/Bogleheads 用于展示社区共识和常见问题。
- X/Twitter 用于展示叙事和情绪样本。
- 每条趋势都必须标注来源等级和交叉验证提醒。

书籍层：

- 按学习阶段和投资学派分组。
- 每本书只显示“读它解决什么问题”和“不要误用它做什么”。
- 长篇读书笔记不要塞进首页。

来源层：

- 不在首页堆来源。
- 每个模块提供“查看来源”按钮。
- 来源详情读取 `source_cards.json`。

## 报告命名

调研报告：

```text
references/research/NN_topic_slug.md
```

面向用户的总报告：

```text
output/reports/YYYY-MM-DD_research_synthesis.md
```

学习路线：

```text
content/learning_routes/vN_beginner_learning_route.md
```

题库：

```text
content/quizzes/vN_beginner_quiz_bank.md
```

趋势和书籍扩展：

```text
references/research/NN_global_social_trend_radar.md
references/research/NN_books_and_investing_schools.md
content/learning_routes/vN_expanded_learning_route.md
```

视觉和图谱扩展：

```text
references/research/NN_playful_knowledge_design_patterns.md
content/site_blueprint/visual_graph_story_system.md
content/site_blueprint/mermaid_diagram_templates.md
```

## 版本规则

- `v0`：结构草案，可改。
- `v1`：可生成网站。
- `v2`：加入用户反馈和更多题库。

## 不要放进 HTML 的内容

- 长篇来源评分。
- AI 学习过程。
- 具体投资建议。
- 具体证券或基金推荐。
- “预期收益率”宣传。
- 单条 Reddit/X 帖子得出的结论。
- 未验证的热点主题或 KOL 观点。
- 排行榜、收益积分、抽奖或“战胜市场”式游戏化。
- 大面积交易终端式红绿涨跌视觉。

这些内容应留在 `docs/` 和 `references/research/`。
