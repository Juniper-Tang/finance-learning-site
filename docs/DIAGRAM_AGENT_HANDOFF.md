# Diagram Agent Handoff

last_updated: 2026-05-31
status: active_handoff_for_visual_agent

## 给接手 Agent 的一句话

本项目正在把“零基础投资理财学习网站”重建成白皮书式指导网站。你接手时不要先做漂亮图，也不要改网站；先保证每张 SVG 的信息架构清楚、阅读路径明确、文字不溢出，图表能辅助理解。

## 当前用户要求

- 网站最终必须是白皮书形式。
- 首页应是目录和跳转入口，不应堆正文。
- 内容密度要足够像白皮书，能学习知识。
- 图表不是为了好看而好看，必须帮助理解。
- 用户喜欢黑白灰、线条、连接关系、有机温度，但不能牺牲可读性。
- 没有重大定调问题，不要频繁打断用户。

## 必读文件

按顺序读：

```text
AGENTS.md
README.md
docs/PROJECT_STATUS.md
docs/TASKS.md
docs/HANDOFF.md
content/whitepaper/CONTENT_EVIDENCE_GATE_V1.md
content/whitepaper/WHITEPAPER_MASTER_TOC_V1.md
content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md
references/design_benchmarks/visual_reference/PPT通用制图规范-v1.0.md
content/whitepaper/chapters/
content/whitepaper/visual_briefs/
content/whitepaper/svg/
```

## 工作边界

当前阶段不要改：

```text
site/
```

除非主线程明确进入网站重建阶段。

允许改：

```text
content/whitepaper/visual_briefs/
content/whitepaper/svg/
output/reports/
docs/HANDOFF.md
docs/TASKS.md
docs/PROJECT_STATUS.md
```

## 视觉规范

来自用户拖入的参考：

```text
references/design_benchmarks/visual_reference/PPT通用制图规范-v1.0.md
```

硬约束：

- 画布：`viewBox="0 0 1280 720"`。
- 背景透明。
- 只使用 `var(--p)`、`var(--s)`、`var(--t)` 和 opacity。
- 不硬编码颜色。
- 禁止彩色填充、渐变、阴影、圆角卡片、粗边框、emoji、AI 感装饰。
- 字体层级克制，标题 20px，副标题 13px，节点 11-17px。
- 线条必须有信息功能。

## 信息架构规则

以此文件为准：

```text
content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md
```

硬规则：

1. 一图一问。
2. 先定图型，再定样式。
3. 阅读路径必须可见。
4. 语义分组优先于漂亮散点。
5. 主要标签不超过 12 个汉字或 22 个英文字符。
6. 视觉层级只用 4 层。
7. 规则线必须有功能。

## 内容证据边界

以此文件为准：

```text
content/whitepaper/CONTENT_EVIDENCE_GATE_V1.md
```

SVG 只能表达：

- 知识结构。
- 判断流程。
- 证据层级。
- 来源入口。
- 文件阅读路径。

SVG 不能表达：

- 具体证券、基金、ETF、股票或代币推荐。
- 仓位比例。
- 买卖时点。
- 目标价。
- 收益承诺。
- 自动交易或实盘接口。

## 当前 SVG 状态

已生成第一版和 v2。后续以 v2 为准。

已存在 v2：

```text
content/whitepaper/svg/whitepaper_navigation_system_v2.svg
content/whitepaper/svg/market_mechanism_map_v2.svg
content/whitepaper/svg/fund_etf_mechanics_v2.svg
content/whitepaper/svg/claim_dissection_ladder_v2.svg
```

本轮继续补齐的目标：

```text
content/whitepaper/svg/asset_class_system_v2.svg
content/whitepaper/svg/company_disclosure_map_v2.svg
content/whitepaper/svg/portfolio_construction_flow_v2.svg
content/whitepaper/svg/risk_taxonomy_flow_v2.svg
content/whitepaper/svg/data_tool_lifecycle_v2.svg
content/whitepaper/svg/region_rule_boundary_map_v2.svg
content/whitepaper/svg/reference_shelf_system_v2.svg
```

## 生成或修改 SVG 后必须验证

运行：

```text
xmllint --noout content/whitepaper/svg/*.svg
rg -n "#[0-9A-Fa-f]{3,8}|rgb\\(|hsl\\(|linearGradient|radialGradient|filter=|drop-shadow|shadow|rx=|ry=" content/whitepaper/svg
qlmanage -t -s 1280 -o /tmp/finance_whitepaper_svg_preview content/whitepaper/svg/*_v2.svg
```

检查预览：

- 标题不贴边。
- 文本不重叠。
- 节点内文字不溢出。
- 图的起点和结论明显。
- 连接线不只是装饰。
- 读者 5 秒内能说出主结构。

## 网站重建方向

网站最终应进入这个结构：

```text
Home / Whitepaper TOC
  - 总目录
  - 白皮书导航图
  - 阅读路径
  - Reference Shelf 入口

Chapter View
  - 左侧章节导航或顶部目录
  - 主 SVG
  - 白皮书正文
  - 表格 / 练习 / Reference Shelf

Reference Shelf
  - 官方投教
  - 监管与交易所
  - 产品文件
  - 公司披露
  - 数据源
  - 书籍和学派
  - 社区训练
  - 工具文档
```

不要回到旧 V2 的正文堆叠首页。

