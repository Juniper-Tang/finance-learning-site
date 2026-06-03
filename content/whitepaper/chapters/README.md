# Whitepaper Chapters Writing Guide

date: 2026-05-31
status: active_drafting_guide

## 命名规则

读者可见标题使用：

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
附录
```

文件名使用 `ch01_market_mechanism.md` 这类英文 slug，仅用于排序、引用和后续构建，不作为读者看到的标题。

## 单章固定结构

每章按以下结构写：

```text
# 第一章 市场机制

status:
source_scope:

## 本章解决什么
## 本章不回答什么
## 本章知识对象
## 概念地图说明
## 核心机制
## 对比表 / 矩阵
## 如何读真实材料
## 常见误区
## 判断流程
## 练习任务
## 本章 Reference Shelf
## needs_review
```

## 内容密度

- 每章必须像白皮书，不像卡片说明。
- 每章至少有一个对比表或矩阵。
- 每章至少有一个真实材料阅读任务。
- 每章至少有一个判断流程。
- 每章必须列出可追溯来源。
- 不写具体股票、基金、仓位或买卖时点建议。
- 社媒和社区内容只可作为观点拆解训练，不作为事实依据。

## 来源优先级

1. 官方监管、交易所、官方投教、行业协会。
2. 披露文件、产品文件、公司公告、基金报告。
3. 机构研究和行业统计。
4. 书籍和投资学派。
5. 社区和社媒，仅作为训练材料或弱信号。

## 章节文件分工

| 文件 | 读者标题 | 分工 |
| --- | --- | --- |
| `ch00_guide.md` | 导读 使用说明与总目录 | Content A |
| `ch01_market_mechanism.md` | 第一章 市场机制 | Content A |
| `ch02_asset_classes.md` | 第二章 资产类别 | Content A |
| `ch03_funds_etfs_index_products.md` | 第三章 基金 / ETF / 指数产品 | Content B |
| `ch04_stocks_and_companies.md` | 第四章 股票与公司 | Content B |
| `ch05_portfolio_and_strategy.md` | 第五章 投资组合与策略框架 | Content C |
| `ch06_risk_system.md` | 第六章 风险系统 | Content C |
| `ch07_data_and_tools.md` | 第七章 数据与工具 | Content C |
| `ch08_social_narrative_dissection.md` | 第八章 社媒观点拆解 | Content D |
| `ch09_region_rules.md` | 第九章 地区规则 | Content D |
| `ch10_reference_shelf.md` | 第十章 Reference Shelf | Content D |

