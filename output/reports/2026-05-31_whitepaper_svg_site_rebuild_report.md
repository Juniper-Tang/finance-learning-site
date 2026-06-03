# Whitepaper SVG And Site Rebuild Report

date: 2026-05-31
status: completed

## 本轮目标

把已确认的白皮书知识结构推进到可读网站，而不是继续旧版首页堆正文或只做视觉换皮。

## Action Taken

- 使用 sub-agent 完成 SVG 可读性审计和剩余章节 SVG 计划。
- 补齐 11 张白皮书 v2 SVG 的完整章节图谱体系。
- 将第一章图型口径从“泳道图”修正为“阶段流程图”，避免规范误导。
- 修正基金图缩写解释、第九章和第十章图的文字挤压问题。
- 新增 `scripts/build_whitepaper_site_data.mjs`，把白皮书章节 Markdown 和 SVG 生成站点数据。
- 生成 `site/data/whitepaper.json`，复制 SVG 到 `site/assets/svg/`。
- 重建 `site/` 为白皮书阅读器：
  - `#toc`：总目录和阅读路径；
  - `#chapter/<chapter_id>`：独立章节视图；
  - `#reference`：Reference Shelf 和来源入口；
  - `#appendix`：图谱清单。

## 新增或更新的关键文件

### SVG

- `content/whitepaper/svg/asset_class_system_v2.svg`
- `content/whitepaper/svg/company_disclosure_map_v2.svg`
- `content/whitepaper/svg/portfolio_construction_flow_v2.svg`
- `content/whitepaper/svg/risk_taxonomy_flow_v2.svg`
- `content/whitepaper/svg/data_tool_lifecycle_v2.svg`
- `content/whitepaper/svg/region_rule_boundary_map_v2.svg`
- `content/whitepaper/svg/reference_shelf_system_v2.svg`
- `site/assets/svg/*_v2.svg`

### 网站

- `site/index.html`
- `site/assets/css/app.css`
- `site/assets/js/app.js`
- `site/data/whitepaper.json`
- `scripts/build_whitepaper_site_data.mjs`

### 交接与审计

- `content/whitepaper/svg/SVG_READABILITY_AUDIT_V1.md`
- `content/whitepaper/visual_briefs/REMAINING_CHAPTER_SVG_PLAN_V1.md`
- `docs/PROJECT_STATUS.md`
- `docs/TASKS.md`
- `docs/HANDOFF.md`

## 验证结果

### SVG

- `xmllint --noout content/whitepaper/svg/*_v2.svg`：通过。
- `xmllint --noout site/assets/svg/*_v2.svg`：通过。
- 硬编码颜色、渐变、阴影、圆角卡片扫描：SVG 无命中。
- Quick Look 预览：已检查并修正第九章、第十章底部挤压问题。

### 网站

- `node scripts/build_whitepaper_site_data.mjs`：成功生成 11 章。
- `node --check site/assets/js/app.js`：通过。
- 本地服务：`http://127.0.0.1:8766/#toc`。
- in-app Browser 验证：
  - 首页目录显示 11 个章节入口。
  - 点击章节路由可进入独立章节视图。
  - Reference Shelf 可进入独立页面。
  - SVG 加载成功。
- Chrome headless 验证：
  - desktop 1440×900 / `#toc`：无页面级横向溢出。
  - desktop 1440×900 / `#chapter/ch05_portfolio_and_strategy`：无页面级横向溢出。
  - mobile 390×844 / `#toc`：无页面级横向溢出。
  - mobile 390×844 / `#chapter/ch02_asset_classes`：无页面级横向溢出。

## 当前判断

当前网站已经从旧 V2 的“地图 + 模块样板 + 正文堆叠”切换为白皮书阅读器。首页只承担目录和路径选择，正文进入章节视图。

下一步不应再重做首页方向，而应继续补：

- 章节二轮编辑；
- 来源卡到每章的结构化映射；
- 真实基金 / ETF / 公司披露文件阅读样本；
- 练习题与附录表；
- Reference Shelf 的精修。

## Next Alignment Point

除非用户重新定调视觉方向，否则下一轮建议直接做“章节二轮编辑 + 来源映射 + 阅读样本”，不再回到旧版模块墙。
