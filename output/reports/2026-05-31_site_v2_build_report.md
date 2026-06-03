# Site V2 Build Report

date: 2026-05-31
status: completed

## 本轮完成

已基于用户提供的视觉参考、内容密度参考和并行 sub-agent 产物，将 V1 网站升级为 V2 首轮样板。

V2 定位：

> 可交互的投资学习图谱白皮书。

它不是荐股站、基金推荐站、交易工具站或投资游戏。

## 访问方式

本地服务：

```text
http://127.0.0.1:8766/
```

建议通过本地服务访问，因为网站读取 `site/data/*.json`。

## 主要变化

- 首页从“彩色卡片式学习地图”改为“atlas canvas + checkpoint rail + boundary strip”。
- 全站视觉改为黑白灰图谱白皮书方向，弱化彩色、阴影、圆角和低龄游戏感。
- 新增可见 `Reference Shelf`，入口包括官方投教、监管/交易所规则、基金和 ETF 文件、书籍路线、社区观点训练、工具文档。
- 新增 `site/data/module_chapters.json`，接入 M00、M30、M50 三个高密度样板章节。
- 新增 `site/data/reference_shelf.json`，接入 6 个 reference 入口。
- 补齐 `site/data/source_cards.json` 中被新数据引用但缺失的 12 个来源卡。
- 模块页从 one-liner 卡片升级为章节结构：定义、误区、对比表、判断流程、练习、来源入口、needs_review。

## 改动文件

```text
site/index.html
site/assets/css/app.css
site/assets/js/app.js
site/data/visual_tokens.json
site/data/module_chapters.json
site/data/reference_shelf.json
site/data/source_cards.json
```

辅助产物：

```text
content/v2_modules/m00_m30_m50_density_draft.md
content/reference_shelf/v1_reference_shelf.md
content/site_blueprint/v2_layout_and_visual_composition.md
docs/V2_BUILD_ORCHESTRATION.md
docs/V2_IMPLEMENTATION_PLAN.md
```

## 验证结果

使用本机 Chrome + 自动化检查：

| Check | Desktop 1440×900 | Mobile 390×844 |
| --- | --- | --- |
| 页面加载 | pass | pass |
| JS 语法检查 | pass | pass |
| JSON 解析 | pass | pass |
| route nodes | 11 | 11 |
| Reference Shelf cards | 6 | 6 |
| M30 章节块 | 6 | 6 |
| M30 表格 | 2 | 2 |
| M30 练习卡 | 5 | 5 |
| M30 来源卡 | 6 | 6 |
| Reference drawer | pass | pass |
| source missing marker | 0 | 0 |
| 横向溢出 | none | none |
| 控制台错误 | none | none |

截图：

```text
/tmp/finance-v2-desktop.png
/tmp/finance-v2-mobile-home.png
/tmp/finance-v2-mobile-after-close.png
```

## needs_review

- 用户真实收入、支出、债务、应急金、未来 6-12 个月支出未知；M00 不能替用户做个性化财务规划。
- 目标市场和账户类型未知；M30 不能写死 ETF/基金申赎、税务和适当性规则。
- 社媒样本是否进入网站正文仍需确认；当前只作为训练材料。
- 具体基金或 ETF 文件样本尚未选定；如后续加入必须标记 `reading_sample_only`。
- Mermaid 和 Lucide 仍使用 CDN；离线稳定版仍需本地化或替换为自绘 SVG。

## 下一步建议

1. 先人工查看 V2 首页和 M00/M30/M50 样板是否符合审美方向。
2. 如果方向通过，再把高密度章节扩展到 M10、M20、M40。
3. 为 M30 加入一个真实但不推荐的产品文件阅读样本，标记 `reading_sample_only`。
4. 将 Mermaid / Lucide 依赖本地化，或逐步用自绘 SVG 替代核心图谱。
