# Diagram Information Architecture Rework Report

date: 2026-05-31
status: svg_v2_created

## Action Taken

用户指出第一批 SVG 只有大概风格，但层级、信息排列、图片结构和溢出处理粗糙。本轮没有继续微调旧图，而是新增一层图表信息架构规则，并生成 v2 样张。

## Learning Applied

新增：

- `content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`

吸收规则：

- 一图一问。
- 先定图型，再定样式。
- 阅读路径必须可见。
- 语义分组优先于漂亮散点。
- 文字安全区先于画面密度。
- 视觉层级限制在 4 层。
- 规则线必须服务理解。

参考来源：

- IBM Data Visualization: Design basics
- IBM Technical Diagrams
- Financial Times Visual Vocabulary
- Nielsen Norman Group visual design principles
- Hennepin County Data Visualization Guide
- 用户本地 `PPT通用制图规范-v1.0.md`

## SVG V2 Outputs

| SVG | 图型 | 变化 |
| --- | --- | --- |
| `content/whitepaper/svg/whitepaper_navigation_system_v2.svg` | 信息架构图 | 从装饰式目录改为 Home / Chapter system / Support 三层架构 |
| `content/whitepaper/svg/market_mechanism_map_v2.svg` | 泳道流程图 | 从轴测角色图改为事件序列：发行、下单执行、清算结算、披露监管 |
| `content/whitepaper/svg/fund_etf_mechanics_v2.svg` | 分层系统图 | 从五栏图改为阅读顺序：文件、结构、价格交易、摩擦 |
| `content/whitepaper/svg/claim_dissection_ladder_v2.svg` | 闸门流程 | 从单纯证据塔改为 Input、Gate 1、Gate 2、Output |

## Validation

已完成：

- `xmllint --noout content/whitepaper/svg/*_v2.svg`
- 扫描硬编码颜色、RGB/HSL、渐变、阴影和圆角属性，未发现命中。
- Quick Look 渲染 v2 PNG 预览。
- 发现 `fund_etf_mechanics_v2.svg` 早期预览底部压线后，已重新压缩行高并修正。

## Next Alignment Point

下一步需要用户判断的是：v2 是否更接近“图表辅助理解”的方向，而不是只看风格。若 v2 方向成立，再将这个规则应用到剩余章节 SVG。

