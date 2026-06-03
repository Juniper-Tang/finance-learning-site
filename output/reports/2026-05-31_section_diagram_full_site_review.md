# Section Diagram Full Site Review

date: 2026-05-31
status: pass_for_v1_beta

## Scope

本轮复查覆盖：

- 首页目录；
- Reference Shelf；
- 附录；
- 导读；
- 第一章至第十章；
- 小节级图表数据、渲染、移动端和桌面端横向溢出；
- 维护字段是否暴露到读者界面。

## What Changed

- 小节图表视觉从偏表格式改为更轻量的点线图、流程草图、几何图标和低密度关系图。
- 第一章至第十章全部接入小节图表：
  - 第一章：6 张；
  - 第二章至第十章：每章 5 张；
  - 合计：51 张。
- 支持图型：
  - `compare`
  - `flow`
  - `axis`
  - `timeline`
  - `network`
  - `cycle`
  - `icon-grid`
- `site/index.html`、`site/assets/js/app.js` 的 CSS / JS / JSON 引用增加版本号，降低本地缓存导致旧图表样式残留的概率。

## Verification

已运行：

```text
node --check site/assets/js/app.js
node --check scripts/build_whitepaper_site_data.mjs
node scripts/build_whitepaper_site_data.mjs
```

已检查数据：

```text
ch00_guide: 0
ch01_market_mechanism: 6
ch02_asset_classes: 5
ch03_funds_etfs_index_products: 5
ch04_stocks_and_companies: 5
ch05_portfolio_and_strategy: 5
ch06_risk_system: 5
ch07_data_and_tools: 5
ch08_social_narrative_dissection: 5
ch09_region_rules: 5
ch10_reference_shelf: 5
total: 51
```

浏览器复查：

- Desktop 1440 x 900:
  - 首页目录加载正常；
  - Reference Shelf 显示 34 个来源入口；
  - 附录加载正常；
  - 导读和第一章至第十章均加载主图；
  - 第一章至第十章图表数量正确；
  - 无页面级横向溢出；
  - 无 `svg_`、`needs_review`、`章节 slug`、`维护层记录什么` 泄露。
- Mobile 390 x 844:
  - 同上；
  - 第一章至第十章无页面级横向溢出；
  - 小节图表可进入移动端单列阅读。

错误日志：

```text
[]
```

## Screenshot Evidence

- `output/reports/screenshots/2026-05-31_final_desktop_section_diagrams.png`
- `output/reports/screenshots/2026-05-31_final_mobile_section_diagrams.png`
- `output/reports/screenshots/2026-05-31_flow_diagram_fix_crypto_viewport.png`
- `output/reports/screenshots/2026-05-31_flow_diagram_fix_crypto_mobile_viewport.png`

## Follow-up Correction

用户复查第二章 `9. 加密资产` 后指出：原 flow 图像六列表格，文字密、箭头节奏混乱，不符合“图表辅助理解”的目的。

已修正：

- flow 渲染层不再显示节点详情段落；
- flow 删除底部箭头，改为点线路径；
- flow 线条在最后一个节点附近结束，不再拖出无意义长尾；
- 第二章加密资产图从 6 个节点压缩为 4 个节点：底层、持有、渠道、规则；
- 桌面和移动端复查均无横向溢出，截图已留档；
- 修正后再次扫描导读和第一章至第十章：图表数量均正确，flow 箭头为 0，无页面级横向溢出，无维护字段泄露。

## Remaining Work

- 小节图表已覆盖全章，但仍可在二轮精修时继续压缩文字，把部分图从说明型进一步推向点线、循环、图标和空间关系表达。
- 这轮复查验证的是站点渲染和读者界面完整性，不等于最终金融内容发布审计。
- 下一轮内容审计仍应继续处理：
  - 章节正文术语统一；
  - 源 Markdown 内部 token 人类化；
  - 来源卡到章节的结构化映射；
  - 真实材料阅读样本；
  - 每章主图前导读。
