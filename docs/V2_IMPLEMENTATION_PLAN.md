# V2 Implementation Plan

date: 2026-05-31
status: ready_for_first_build

## 主判断

V2 第一轮应直接锁定：

```text
首页 + M00/M30/M50 三个高密度样板模块 + Reference Shelf
```

原因：

- 首页能快速验证整体视觉是否从“彩色卡片页”转向“图谱白皮书”。
- M00 覆盖财务安全和暂停条件。
- M30 覆盖产品拆解、表格和来源阅读。
- M50 覆盖风险红旗、社媒训练和规则边界。
- Reference Shelf 是用户明确要求的“相关 reference 入口”。

暂不先全量扩 11 个模块。全量扩写会拖慢视觉验证，也会让内容质量难以控制。

## 输入产物

| Artifact | Role |
| --- | --- |
| `content/site_blueprint/v2_visual_content_learning_guide.md` | V2 总指南 |
| `content/site_blueprint/v2_layout_and_visual_composition.md` | 页面编排和组件替换 |
| `content/v2_modules/m00_m30_m50_density_draft.md` | 三个样板模块高密度内容 |
| `content/reference_shelf/v1_reference_shelf.md` | Reference Shelf 内容结构 |
| `docs/V2_BUILD_ORCHESTRATION.md` | 并行工作总控 |

## 站点数据落点

新增或更新：

```text
site/data/module_chapters.json
site/data/reference_shelf.json
site/data/visual_tokens.json
```

保留兼容：

```text
site/data/learning_map.json
site/data/source_cards.json
site/data/quiz_bank.json
site/data/diagrams.json
```

## 第一轮站点改动范围

建议改动：

```text
site/index.html
site/assets/css/app.css
site/assets/js/app.js
site/data/module_chapters.json
site/data/reference_shelf.json
site/data/visual_tokens.json
```

不建议第一轮改动：

```text
references/research/
content/learning_routes/
content/quizzes/
```

## 页面改造目标

### 首页

从：

```text
intro-panel + quest-panel + atlas-board card grid
```

改为：

```text
atlas canvas + checkpoint rail + boundary strip + reference shelf preview
```

首页不展示完整长文，只展示路径、当前任务、风险边界和 reference 入口。

### 模块页

从：

```text
diagram-card + detail-card + pills + task-box
```

改为：

```text
FIG. module diagram
chapter index
whitepaper body
comparison table
decision flow
practice studio
module reference shelf
needs_review note
```

### Reference Shelf

从隐藏来源抽屉升级为可见书架：

```text
官方投教
监管/交易所规则
基金和 ETF 文件
书籍路线
社区观点训练
工具文档
```

UI 必须显示 `not_for` 短提示，避免用户误解为推荐。

## 技术选择

第一轮保守实现：

- 仍使用静态 HTML/CSS/JS。
- 保留 Mermaid 作为模块图 fallback。
- 首页地图优先用自绘 HTML/SVG 结构，不继续用彩色模块卡片。
- Lucide icons 只保留在工具按钮，不作为模块节点主识别。

## V2 首轮验收

视觉：

- 黑白灰为主，只有极少风险色。
- 首页像图解白皮书，不像课程卡片。
- 模块节点不是彩色 icon block。
- 没有卡片套卡片。

内容：

- M00/M30/M50 有定义、误区、对比表、判断流程、练习、来源入口。
- Reference Shelf 可见。
- 社媒和工具入口明确是训练/学习，不是推荐。

工程：

- 本地服务可打开。
- JSON 数据可加载。
- 桌面和移动端无横向溢出。
- 现有测验和来源抽屉不被破坏；如果被重组，必须仍可访问。

## 后续分工建议

如果继续并行：

| Workstream | Files |
| --- | --- |
| Data worker | `site/data/module_chapters.json`, `site/data/reference_shelf.json` |
| Visual worker | `site/assets/css/app.css` |
| UI worker | `site/index.html`, `site/assets/js/app.js` |
| QA worker | local server + desktop/mobile browser checks |

并行实现时，CSS 和 JS 不应由多个 worker 同时改。
