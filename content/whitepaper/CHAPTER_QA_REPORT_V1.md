# Whitepaper Chapter QA Report V1

date: 2026-05-31
status: first_draft_passed_structure_check
scope: `content/whitepaper/chapters/`

## 1. 检查结论

第一轮白皮书正文已补齐。

已完成章节：

| 文件 | 读者标题 | 行数 | 结构状态 |
| --- | --- | ---: | --- |
| `ch00_guide.md` | 导读 | 280 | pass |
| `ch01_market_mechanism.md` | 第一章 市场机制 | 363 | pass |
| `ch02_asset_classes.md` | 第二章 资产类别 | 393 | pass |
| `ch03_funds_etfs_index_products.md` | 第三章 基金 / ETF / 指数产品 | 335 | pass |
| `ch04_stocks_and_companies.md` | 第四章 股票与公司 | 395 | pass |
| `ch05_portfolio_and_strategy.md` | 第五章 投资组合与策略框架 | 263 | pass |
| `ch06_risk_system.md` | 第六章 风险系统 | 271 | pass |
| `ch07_data_and_tools.md` | 第七章 数据与工具 | 309 | pass |
| `ch08_social_narrative_dissection.md` | 第八章 社媒观点拆解 | 259 | pass |
| `ch09_region_rules.md` | 第九章 地区规则 | 294 | pass |
| `ch10_reference_shelf.md` | 第十章 Reference Shelf | 348 | pass |

## 2. 固定栏目检查

每章均包含 12 个固定栏目：

- 本章解决什么
- 本章不回答什么
- 本章知识对象
- 概念地图说明
- 核心机制
- 对比表 / 矩阵
- 如何读真实材料
- 常见误区
- 判断流程
- 练习任务
- 本章 Reference Shelf
- needs_review

## 3. 命名检查

读者标题已改为人类可读方式：

```text
导读
第一章 市场机制
第二章 资产类别
第三章 基金 / ETF / 指数产品
第四章 股票与公司
第五章 投资组合与策略框架
第六章 风险系统
第七章 数据与工具
第八章 社媒观点拆解
第九章 地区规则
第十章 Reference Shelf
```

文件名仍使用 `ch01_market_mechanism.md` 这类 slug，仅用于排序和后续构建。

## 4. 禁用内容检查

扫描关键词：

```text
推荐买
建议买
可以买入
买入时点
卖出时点
仓位
目标价
稳赚
保本高收益
自动下单
实盘接口
收益承诺
```

命中项均处于禁止、风险提示、识别流程或社媒观点拆解语境中；未发现具体荐股、基金推荐、仓位建议、买卖时点、收益承诺或自动交易实现。

## 5. 网站文件边界

本轮白皮书补齐没有继续修改 `site/`。

`site/` 中最近相关文件仍是上一轮 V2 旧修改时间：

```text
2026-05-31 11:16:57 site/index.html
2026-05-31 11:16:57 site/assets/css/app.css
2026-05-31 11:17:38 site/assets/js/app.js
2026-05-31 11:16:57 site/data/visual_tokens.json
```

白皮书章节集中在 12:00 后补齐，不属于网站实现。

## 6. 仍需二轮编辑

第一轮通过结构和密度检查，但进入网站前仍需要二轮编辑：

- 统一 `source_reliability / claim_credibility / constraint_strength` 标签格式。
- 把每章 Reference Shelf 转成可复用数据结构。
- 从每章“概念地图说明”抽出 visual brief。
- 合并重复来源，建立章节到来源卡的映射。
- 检查术语中英混用是否统一。
- 检查每章练习任务是否足够可执行。

## 7. 下一步

下一步不应直接生成网站。

建议顺序：

1. 先为 11 个章节生成 `visual_briefs/`。
2. 用户确认 visual brief 后，再生成单章 SVG。
3. SVG 和正文都确认后，再重建网站的目录首页和章节页面。

