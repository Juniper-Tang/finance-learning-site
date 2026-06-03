# V2 Build Orchestration

date: 2026-05-31
status: active_parallel_workplan

## 目标

把当前 V1 网站从“彩色卡片式学习地图”升级为“黑白灰图谱白皮书”。

这不是只调色，也不是等指南写完再慢慢改。V2 需要并行推进三件事：

1. 抽取高密度学习内容；
2. 建立 reference shelf；
3. 重做整体视觉和页面编排。

最后再由主线程整合成可实现的网站改版。

## 并行工作流

| Workstream | Owner | Write Scope | Expected Artifact |
| --- | --- | --- | --- |
| 高密度内容抽取 | sub-agent | `content/v2_modules/m00_m30_m50_density_draft.md` | M00、M30、M50 样板模块内容 |
| Reference Shelf | sub-agent | `content/reference_shelf/v1_reference_shelf.md` | 官方投教、监管规则、基金 ETF 文件、书籍、社区训练、工具文档入口 |
| 视觉和整体编排 | sub-agent | `content/site_blueprint/v2_layout_and_visual_composition.md` | 首页、模块页、动效、移动端和组件替换方案 |
| 总控整合 | main agent | `docs/` and final integration plan | 合并判断、实施顺序、下一轮改站点范围 |

## 不变边界

- 不推荐具体证券、基金、仓位或买卖时点。
- 不把社媒观点包装成投资结论。
- 不把视觉参考作为金融事实来源。
- 不在首页展示 AI 推理或完整 provenance。
- 不把网站做成交易终端、课程文章墙或低龄游戏地图。

## V2 最小实现范围

第一轮网站实现不追求全量重写。建议先做：

```text
site/index.html
site/assets/css/app.css
site/assets/js/app.js
site/data/visual_tokens.json
site/data/learning_map.json
site/data/source_cards.json
```

新增内容数据可以先放在：

```text
site/data/module_chapters.json
site/data/reference_shelf.json
```

## 合并顺序

1. 先读三个 sub-agent 产物。
2. 抽出必须进入网站的数据字段。
3. 确定 V2 首页和模块页的信息架构。
4. 生成 `site/data/module_chapters.json` 和 `site/data/reference_shelf.json`。
5. 改 CSS tokens 和布局。
6. 改 JS 渲染逻辑。
7. 用本地服务和浏览器检查桌面/移动端。

## 验收点

视觉：

- 第一眼像图解白皮书，不像彩色关卡页。
- 黑白灰为主，只保留极少风险色。
- 页面有结构线、编号、图谱和白皮书正文层级。

内容：

- M00、M30、M50 至少达到样板模块密度。
- 每个关键结论有来源入口。
- Reference Shelf 可进入，而不是只藏在抽屉。

协作：

- 每个子任务产物有明确路径。
- 主线程只整合，不覆盖子任务文件。
- 后续如果继续并行，实现任务必须按文件写入范围拆开。
