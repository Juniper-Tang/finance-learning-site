# V2 Layout And Visual Composition

date: 2026-05-31
status: composition_spec
scope: layout, component replacement, visual tokens, motion, responsive constraints
write_boundary: `content/site_blueprint/v2_layout_and_visual_composition.md`

## 1. 目标

V2 不是给 V1 换皮。V2 要把当前网站从“彩色学习卡片页”升级为：

> 可交互的投资学习图谱白皮书。

这意味着首页仍然是地图入口，但页面编排必须能承载更高密度的学习内容、练习和参考入口。视觉应像图解手册，不像金融行情终端、营销页、低龄游戏或课程文章墙。

金融边界保持不变：

- 不推荐具体证券、基金、仓位或买卖时点。
- 不把社媒热度包装成投资依据。
- 不把工具、回测、自动化暗示为盈利能力。
- 来源层回答“去哪里学习和查证”，不回答“买什么”。

## 2. 核心布局判断

### 2.1 信息架构

V2 采用五层结构：

| Layer | 面向谁 | 页面角色 | 是否直接暴露来源推理 |
| --- | --- | --- | --- |
| Atlas Layer | 新手用户 | 看到路线、当前位置和风险边界 | 否 |
| Chapter Layer | 学习用户 | 进入模块，阅读定义、误区、对比、流程 | 少量入口 |
| Practice Layer | 学习用户 | 把阅读转成判断动作 | 否 |
| Reference Shelf | 学习用户 | 进入官方、书籍、社区训练、工具文档 | 是，简化展示 |
| Source Ledger | AI 和维护者 | 保存来源分级、claim 可信度、needs_review | 是，完整保留 |

首页只负责导航和定调；模块页负责学习密度；Reference Shelf 负责查证入口；Source Ledger 继续留在 `docs/`、`references/research/` 或数据文件中。

### 2.2 视觉重心

每个屏幕只允许一个主视觉重心：

- 首页首屏：一张黑白灰学习地图。
- 地图区：一组轴测层级或流程网络。
- 模块页首屏：一个模块结构图。
- 练习区：一道判断任务或一个真实材料阅读任务。
- Reference Shelf：一个来源分类表或来源书架。

不要让图谱、长文、测验、来源列表同时抢首屏。

### 2.3 版面气质

采用“局部密集 + 局部留白”的白皮书布局：

- 左侧或上方给图谱，解释关系。
- 右侧或下方给章节索引，解释阅读路径。
- 正文区域可以高密度，但要分节、编号、表格化。
- 风险提示用线框、边栏和少量风险色，不用大面积红色警告块。

## 3. 首页编排

### 3.1 首屏目标

首屏要回答四个问题：

1. 这是什么：投资学习地图册，不是投顾。
2. 现在从哪里开始：当前 checkpoint。
3. 全局结构是什么：M00 到 M95 的路线关系。
4. 去哪里查证：Reference Shelf 入口。

### 3.2 桌面首页 Wireframe

```text
┌────────────────────────────────────────────────────────────────────┐
│ INVESTING LEARNING ATLAS        M00 M10 M20 ...      Reference     │
├────────────────────────────────────────────────────────────────────┤
│ FIG. 01 / MAP BEFORE ACTION                                         │
│                                                                    │
│ ┌──────────────────────────────────────────┐ ┌───────────────────┐ │
│ │                                          │ │ CURRENT CHECKPOINT│ │
│ │      monochrome atlas / axonometric map  │ │ M00 财务安全       │ │
│ │      route lines + module nodes          │ │ next: M10 风险画像 │ │
│ │                                          │ │ progress 0/11      │ │
│ │      M00 -> M10 -> M20                   │ ├───────────────────┤ │
│ │              -> M30/M40 -> M50           │ │ BOUNDARY           │ │
│ │              -> M60/M70/M80 -> M90/M95   │ │ 不推荐具体产品     │ │
│ │                                          │ │ 保本高收益先暂停   │ │
│ └──────────────────────────────────────────┘ ├───────────────────┤ │
│                                              │ REFERENCE SHELF    │ │
│                                              │ 官方 / 书籍 / 社区 │ │
├──────────────────────────────────────────────┴───────────────────┤
│ hint of next section: module lanes / chapter index                 │
└────────────────────────────────────────────────────────────────────┘
```

### 3.3 首页区域组织

| 区域 | V2 角色 | 内容 |
| --- | --- | --- |
| Thin Topbar | 轻导航 | Logo 文字、模块锚点、Reference Shelf、风险边界 |
| Figure Header | 白皮书编号 | `FIG. 01 / INVESTING LEARNING ATLAS`，不写营销口号 |
| Atlas Canvas | 主视觉 | 轴测层级图、金字塔图或路径网络 |
| Checkpoint Rail | 当前学习状态 | 当前模块、下一步、进度、暂停条件 |
| Boundary Strip | 风险边界 | 一句话提醒，不展开长解释 |
| Reference Shelf Preview | 查证入口 | 官方、书籍、社区训练、工具文档四到六类 |

### 3.4 首页禁用

- 不放超大营销 H1。
- 不放大量彩色入口卡。
- 不在首屏堆所有来源评级。
- 不把测验作为首屏主操作。
- 不用收益、排名、打卡、积分作为动机。

## 4. 地图区编排

### 4.1 地图从网格卡片改为结构图

V1 的 `atlas-board` 是模块卡片网格。V2 应改为“结构图 + 节点说明”的组合：

```text
┌────────────────────────────────────────────────────────┐
│ ROUTE STRUCTURE                                        │
│                                                        │
│   [M00]──[M10]──[M20]──┬──[M30]──┐                     │
│                        │          ├──[M50]──┬──[M60]   │
│                        └──[M40]──┘          ├──[M70]   │
│                                             └──[M80]   │
│                                                   │     │
│                                                [M90]──[M95]
│                                                        │
├────────────────────────────────────────────────────────┤
│ lane index: base / product / risk / tool / social / book│
└────────────────────────────────────────────────────────┘
```

### 4.2 可用视觉模型

| Reference Pattern | 用于 V2 | 注意 |
| --- | --- | --- |
| `material_five_worlds_axonometric_corrected.svg` | 首页总地图：把知识分成安全、产品、风险、观察、实践五层 | 只借结构，不照搬主题 |
| `ai_pyramid_monochrome.svg` | 知识层级：财务安全 -> 风险 -> 产品 -> 组合 -> 工具 | 不要做成权力金字塔或收益阶梯 |
| `pattern_physical_p1_with_desc.html` | 模块族群说明：每列一个概念维度 | 适合 M30、M50 的概念拆解 |
| `pattern_meaning_behavior_p2.html` | 多角度解释：意义、行为、反转、拼接 | 适合风险红旗和社媒观点拆解 |
| `embodied_material_perception_16x9.svg` | 术语散点和心理偏误地图 | 适合 M10、M70 |

### 4.3 节点规则

- 节点形状使用小圆点、细线框、短编号，不使用彩色 icon block。
- 当前节点加粗边线或深色实心点。
- 已完成节点使用小刻度或细斜线，不使用绿色徽章。
- 风险节点可用 `--risk` 描边，但不能大面积填红。
- 节点 label 只写 `M30 基金 ETF`，详细解释放旁侧或模块页。

## 5. 模块页编排

### 5.1 模块页目标

模块页要从 V1 的“一句话 + 关键词 + 任务”升级为可学习章节。每个核心模块应包含：

- 章节定位：这个模块解决什么问题。
- 结构图：概念之间怎么连。
- 白皮书正文：定义、误区、对比、流程、注意。
- 练习：判断题、选择题、短答和真实材料阅读任务。
- Reference Shelf：本模块应读的来源入口。

### 5.2 桌面模块页 Wireframe

```text
┌────────────────────────────────────────────────────────────────────┐
│ M30 / 基金 ETF / FUND & ETF                         Back to Atlas │
│ problem: 如何看懂一个基金或 ETF，而不是只看涨幅排名？              │
├────────────────────────────────────────────┬───────────────────────┤
│ FIG. M30 / PRODUCT BREAKDOWN               │ CHAPTER INDEX         │
│                                            │ 01 定义               │
│        fund / etf structure diagram        │ 02 底层资产           │
│        assets, fees, holdings, risk        │ 03 费用和交易方式     │
│                                            │ 04 新手误区           │
│                                            │ 05 判断流程           │
├────────────────────────────────────────────┴───────────────────────┤
│ 01 Definition                                                      │
│ 正文 2-4 段，带小表格或边注。                                      │
│                                                                    │
│ 02 Compare                                                         │
│ 主动基金 / 指数基金 / ETF 对比表。                                 │
│                                                                    │
│ 03 Decision Flow                                                   │
│ 如果看不懂底层资产 -> 暂停；如果只看涨幅 -> 回到费用和风险。        │
├────────────────────────────────────────────────────────────────────┤
│ PRACTICE STRIP                                                     │
│ 判断题 / 选择题 / 短答 / 真实材料阅读任务                          │
├────────────────────────────────────────────────────────────────────┤
│ MODULE REFERENCE SHELF                                             │
│ 官方投教 / 行业协会 / 产品文件 / 书籍 / 不采信来源                  │
└────────────────────────────────────────────────────────────────────┘
```

### 5.3 模块页布局规则

- 模块首屏必须有结构图，不先铺长文。
- 章节索引可以 sticky，但不要遮挡正文。
- 正文用编号章节，不用随机卡片堆叠。
- 对比表优先于长段落解释。
- 练习区放在正文之后，也可在章节中插入轻量 checkpoint。
- 来源入口放模块底部和右侧索引，不放在每一句话后面。

### 5.4 样板模块优先级

先做三类样板，覆盖主要排版形态：

| Module | 编排重点 | 推荐图形 |
| --- | --- | --- |
| M00 财务安全 | 判断流程、暂停条件、资金分层 | 决策树 + 安全边界线 |
| M30 基金 ETF | 产品拆解、对比表、如何读材料 | 五列概念拆解 + 结构分解图 |
| M50 风险红旗 | 风险识别、社媒材料拆解、停止规则 | 三阶段触发图 + 象限/流程 |

## 6. 练习区编排

### 6.1 从 Quiz Card 升级为 Practice Studio

V1 的测验卡可保留，但 V2 应把练习拆成四种：

| 类型 | 目的 | UI 形态 |
| --- | --- | --- |
| Recall | 回忆概念 | 单选/判断 |
| Diagnose | 识别误区 | 情境选择 |
| Read The Material | 看真实材料 | 文档片段 + 标注任务 |
| Write A Rule | 写个人规则 | 短答框或本地记录提示 |

### 6.2 练习区位置

首页不把练习作为主视觉。练习应出现在：

- 模块正文之后的 `Practice Strip`。
- 当前模块右侧 rail 的小 checkpoint。
- 独立练习页或全站复习页。

### 6.3 反馈规则

- 反馈解释“为什么这个判断更稳”，不说“你很棒”。
- 错题回到对应章节，不制造失败感。
- 不用积分、排行榜、收益模拟奖励。
- 不用绿色大面积成功态，只用细线、勾选和文本反馈。

## 7. Reference Shelf 和来源层

### 7.1 Reference Shelf 是用户入口

Reference Shelf 应从 V1 的隐藏 `source-drawer` 升级为可见入口。它不是 provenance dump，而是学习书架。

推荐分类：

```text
Reference Shelf
  01 Official Investor Education
  02 Regulator / Exchange Rules
  03 Fund And ETF Documents
  04 Books And Schools
  05 Community As Training Material
  06 Tool Documentation
```

每个条目展示：

- `name`
- `category`
- `use_for`
- `reliability`
- `do_not_use_for`
- `url`

### 7.2 Source Ledger 是维护层

完整证据链不要挤进首页或模块正文。维护层继续保留：

- `source_reliability`
- `claim_credibility`
- `constraint_strength`
- `needs_review`
- `conflict_notes`
- `last_checked`

### 7.3 UI 中的来源展示规则

- 正文内只放短来源入口，如 `Official: FINRA Mutual Funds`。
- 模块底部放完整 shelf。
- 用户需要追溯时再打开 drawer 或详情。
- 社媒、论坛、截图只放在“观点训练”类，不放在“事实依据”类。

## 8. V1 到 V2 组件替换

| V1 Component | V2 Decision | 处理方式 |
| --- | --- | --- |
| `topbar` | 保留但降噪 | 去掉彩色 brand mark，改为细线 topbar 和文字导航 |
| `brand-mark` | 重做 | 从绿色方块改为 `FIG.` 或细线 monogram |
| `topnav` | 保留 | 文案更白皮书化，减少 icon 依赖 |
| `hero-grid` | 重做 | 从 intro card + quest card 改为 atlas canvas + checkpoint rail |
| `intro-panel` | 降级 | 不再承担大标题营销，只做 atlas caption 或首屏说明 |
| `quest-panel` | 保留并重做 | 变为 checkpoint rail，使用细线、列表、暂停条件 |
| `atlas-board` | 重做 | 从模块按钮网格改为结构图画布 |
| `node-button` | 降级 | 只作为图谱节点或移动端列表项，不再是主视觉卡片 |
| Mermaid `overviewDiagram` | 临时保留 | 作为 fallback 或生成基础结构，最终优先自绘 SVG/HTML 图谱 |
| `overview-card` | 合并 | 并入地图 section，不做独立浮卡 |
| `module-section` | 重做 | 改为 chapter page pattern |
| `diagram-card` | 保留但重写样式 | 从虚线卡片变成 `FIG.` 图解画布 |
| `detail-card` | 重做 | 变为 whitepaper body，不再只有 one-liner 和 pills |
| `pill-list` | 降级 | 改为章节索引、术语表或细线 tag，减少胶囊 |
| `fun-copy` | 保留内容能力，换位置 | 作为边注或例子，不做橙色大块 |
| `task-box` | 重做 | 并入 Practice Studio |
| `quiz-card` | 保留并扩展 | 支持判断、选择、短答、材料阅读任务 |
| `route-section` | 保留但降噪 | 作为路线索引，不抢首页主视觉 |
| `radar-section` | 降级 | 并入 Reference Shelf 或 M70 模块 |
| `books-section` | 降级 | 并入 Reference Shelf 或 M80 模块 |
| `tool-section` | 保留边界 | 默认折叠，强调不接实盘 |
| `source-drawer` | 保留并升级 | 变为 shelf detail drawer，不再是唯一来源入口 |
| Lucide icons | 少量保留 | 工具按钮可用，模块节点不用 icon 作为主识别 |
| 彩色 lane styles | 重做 | 用线型、透明度、位置和小编号区分 |

## 9. CSS Token 建议

V2 tokens 应从彩色主题改为无彩色图解系统。建议先新增一组 token，再逐步替换旧变量。

```css
:root {
  color-scheme: light;

  --p: #141413;
  --s: #3d3d3a;
  --t: #73726c;
  --q: #aaa8a0;

  --bg: #fafafa;
  --paper: #ffffff;
  --paper-warm: #f6f6f2;
  --wash-01: rgba(20, 20, 19, 0.012);
  --wash-02: rgba(20, 20, 19, 0.025);
  --wash-03: rgba(20, 20, 19, 0.045);

  --line-strong: rgba(20, 20, 19, 0.72);
  --line: rgba(20, 20, 19, 0.22);
  --line-soft: rgba(20, 20, 19, 0.12);
  --line-faint: rgba(20, 20, 19, 0.06);

  --risk: #9f1d1d;
  --risk-wash: rgba(159, 29, 29, 0.055);

  --radius-0: 0;
  --radius-1: 2px;
  --radius-2: 4px;
  --radius-3: 8px;

  --shadow-none: none;

  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-serif: Georgia, "Times New Roman", "Songti SC", serif;

  --step--1: 12px;
  --step-0: 14px;
  --step-1: 16px;
  --step-2: 20px;
  --step-3: 24px;
  --step-4: 28px;

  --measure: 72ch;
  --page-max: 1240px;
  --gutter: clamp(16px, 3vw, 44px);
}
```

### 9.1 旧 token 替换方向

| Old | New |
| --- | --- |
| `--primary`, `--secondary`, `--purple`, `--leaf`, `--amber` | 移除或仅作数据兼容，不用于 UI 主色 |
| `--surface`, `--surface-soft` | `--paper`, `--paper-warm`, `--wash-*` |
| `--shadow` | 默认 `none`，只在 drawer/modal 使用极弱阴影 |
| `--radius: 8px` | 降为 2-4px，重复条目最多 8px |
| 彩色 soft background | 改为 `--wash-*` 和线条透明度 |

### 9.2 文本层级

- Page title: 24-28px, 500。
- Figure caption: 9.5-11px, letter spacing 1-3px。
- Chapter title: 20-24px, 500。
- Body: 15-16px, line-height 1.75-1.9。
- Table: 13-14px。
- Marginalia: 11-12px。
- 不使用 viewport width 缩放字号。

## 10. 动效原则

动画必须解释关系，不制造兴奋。

| 动效 | 用途 | 约束 |
| --- | --- | --- |
| draw | 路线或判断流程逐步出现 | 只用于当前路径 |
| grow | 知识树或分支展开 | 一次只展开一组 |
| spotlight | 章节或风险点轮流强调 | opacity 和 stroke-width 轻变化 |
| flip | 观点/证据、风险/收益对照 | 不连续闪烁 |
| spread | 拆开基金费用、底层资产、持仓 | 位移小于 16px |
| slide | 练习材料阅读路径 | 慢速，不做跑马灯 |

全局规则：

- 单周期 4-8 秒。
- 首屏只允许一个自动动画。
- 用户操作后的动画不超过 220ms。
- 提供 `prefers-reduced-motion`，关闭循环动画和 smooth scroll。
- 不使用金币、烟花、排行榜、收益曲线庆祝。

## 11. 移动端约束

移动端不是把桌面图谱缩小，而是改成分段阅读。

### 11.1 首页移动端

```text
┌──────────────────────────┐
│ INVESTING ATLAS          │
├──────────────────────────┤
│ FIG. 01                  │
│ vertical route map       │
│ M00                      │
│  │                       │
│ M10                      │
│  │                       │
│ M20 ─ M30 / M40          │
├──────────────────────────┤
│ Current checkpoint       │
├──────────────────────────┤
│ Reference Shelf preview  │
└──────────────────────────┘
```

规则：

- 地图从横向 flow 改为纵向 route。
- 侧边 rail 改为折叠摘要。
- Reference Shelf 预览最多 3 个入口，其余进入详情。
- 不允许横向滚动作为主要阅读方式。
- 高密度表格在移动端改为 stacked comparison。

### 11.2 模块页移动端

- 模块图先显示简化版，复杂 SVG 提供展开按钮。
- 章节索引变为 sticky segmented control 或下拉目录。
- 白皮书正文单栏，最大行宽不超过 72ch。
- 表格使用横向滚动只作为最后选择；优先改为逐项对比块。
- 练习按钮全宽，但文本不超过两行。

## 12. 数据和实现对接建议

这份文档不改代码，但主线程实现 V2 时建议同步调整数据结构。

### 12.1 Module 数据扩展

当前 `learning_map.json` 的 `one_liner`、`fun_explanation`、`must_know` 不够支撑白皮书层。建议新增：

```json
{
  "problem": "",
  "before_this": [],
  "after_this": [],
  "chapter_index": [],
  "definition": "",
  "beginner_mistakes": [],
  "comparison_tables": [],
  "decision_flow": [],
  "practice_tasks": [],
  "reference_shelf": [],
  "do_not_use_sources": []
}
```

### 12.2 Source 数据扩展

当前 `source_cards.json` 有 `type`、`use`、`rating`，V2 shelf 建议拆细：

```json
{
  "category": "official | regulator | product_doc | book | community_training | tool_doc",
  "use_for": "",
  "do_not_use_for": "",
  "source_reliability": "",
  "claim_credibility": "",
  "constraint_strength": "",
  "last_checked": "",
  "needs_review": false
}
```

## 13. 推荐实现顺序

1. 建立 V2 tokens，不改内容逻辑。
2. 把首页首屏改成 `atlas canvas + checkpoint rail + shelf preview`。
3. 将 `atlas-board` 从卡片网格替换为结构图，保留移动端列表 fallback。
4. 为 M00、M30、M50 添加高密度模块数据。
5. 重做模块页为 `figure + chapter index + whitepaper body + practice + references`。
6. 升级 Reference Shelf，使来源入口从隐藏抽屉变成显式书架。
7. 最后处理 M70、M80、M60 的独立区块：能合并进模块页的就合并，不能合并的作为专题页。

## 14. 给并行 Agent 的分工接口

### Content Extraction Agent

交付：

- M00、M30、M50 的定义、误区、对比表、判断流程、练习。
- 每条关键结论绑定来源 ID。
- 不确定写 `needs_review`。

### Visual Implementation Agent

交付：

- V2 CSS tokens。
- 首页 atlas canvas。
- 模块页 figure 样式。
- 移动端图谱降级方案。

### Data Structure Agent

交付：

- 扩展 `learning_map.json` 和 `source_cards.json` 的 schema。
- 保留 V1 字段兼容，避免一次性破坏现有渲染。

### Main Thread

负责整合：

- 决定是否自绘 SVG 替代 Mermaid。
- 决定 Reference Shelf 是首页区块、模块底部，还是独立页面。
- 控制首轮 V2 改动范围，建议先做 M00、M30、M50。

## 15. 验收标准

视觉：

- 第一眼像图解白皮书，不像彩色课程卡片。
- 黑白灰占 95% 以上，风险色只用于风险状态。
- 首页只有一个主图谱重心。
- 页面没有卡片套卡片。
- 移动端无横向溢出。

内容：

- M00、M30、M50 至少具备定义、误区、对比/流程、练习、来源入口。
- 社媒内容只作为训练材料。
- 工具内容只作为学习工具，不暗示实盘收益。
- 来源入口能区分官方、监管、行业、书籍、社区和工具。

交互：

- 用户能从首页进入任意模块。
- 用户能知道当前该读什么、下一步是什么。
- 用户能在模块底部进入练习和来源。
- `prefers-reduced-motion` 下仍可完整使用。
