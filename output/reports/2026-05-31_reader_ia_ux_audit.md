# Reader IA / Knowledge Graph / UX Audit

date: 2026-05-31
role: 旁路可读性 / 知识图谱 / 交互纠察 Agent
scope: 只读审查当前项目，不修改站点实现文件

## 审查边界

本报告读取并对照了：

- `AGENTS.md`
- `README.md`
- `docs/PROJECT_CONTEXT.md`
- `docs/PROJECT_STATUS.md`
- `docs/TASKS.md`
- `docs/DECISIONS.md`
- `docs/SOURCE_INVENTORY.md`
- `docs/HANDOFF.md`
- `site/index.html`
- `site/assets/js/app.js`
- `site/assets/css/app.css`
- `site/data/whitepaper.json`
- `content/site_blueprint/v2_visual_content_learning_guide.md`
- `content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md`
- `content/whitepaper/chapters/ch07_data_and_tools.md`
- 用户截图：
  - `/Users/juniper/Desktop/截屏2026-05-31 15.26.49.png`
  - `/Users/juniper/Desktop/截屏2026-05-31 15.28.02.png`
  - `/Users/juniper/Desktop/截屏2026-05-31 15.28.22.png`

注意：读取期间观察到站点实现文件可能存在并行 Agent 修改痕迹。第一次读取 `app.js` 时首页右侧仍是 `map-panel` 图，随后带行号读取时已出现 `purpose-panel`、`purposeGroups`、`HIDDEN_READER_SECTIONS` 等修正痕迹。但 `whitepaper.json` 尚未出现 `purposeGroups`，`app.css` 仍主要保留 `.map-panel` 样式而没有对应 `.purpose-panel` 样式。因此，本报告按“用户截图反馈 + 当前文件快照”给出验收口径，不把半途改动视为已经通过。

## 结论摘要

同意用户反馈，而且这些反馈不是审美偏好问题，而是信息架构、读者词汇层、图表任务和主阅读流分层的问题。

当前版本已经从旧模块墙转向白皮书阅读器，这是正确方向；但首页仍没有稳定地完成“先按学习目的选择一级目录，再进入章节二级目录”的结构。用户截图中的右侧导航图把一个本应是目录的区域变成了图片预览，视觉上像图，但交互上没有承担一级目录功能。

章节页的问题更明显：`本章知识对象` 里的 `market_data`、`disclosure_data`、`price_field`、`survivorship_bias` 等 token 对维护者有用，对零基础读者却像内部字段。它们应转成“市场交易数据”“披露文件数据”“价格口径”“幸存者偏差”等人类可读知识条目，必要时保留英文缩写作次级索引，而不是把 code-like token 放在第一视觉层。

`本章不回答什么` 的内容本身是必要边界，但不应在主阅读流中反复阻断读者。它适合放到章节头部的短边界提示、折叠区、Reference Shelf 或维护层，而不是每章正文一开始就占据认知带宽。

图表和交互当前仍偏“完成了一张图/一个区域”，而不是“帮助读者判断下一步”。图需要先声明回答的问题、阅读起点、路径、结论和判断标准；交互需要暴露章节关系、学习目的和阅读路线，而不是只展示 SVG 文件或静态图像。

## 审查标准

### 信息架构标准

- 首页第一屏必须回答：我现在为了什么来学？我应该进入哪一组章节？
- 一级目录按学习目的 / 读者意图分组，例如“建立基础认知”“看懂产品文件”“判断风险与规则”“识别社媒叙事”“学习数据工具”。
- 二级目录对应章节，并且每章只归入最主要的 1 个目的组，必要时用交叉入口补充，不在首页重复堆叠。
- 首页上的图只能辅助目录理解，不能替代目录；如果图没有点击、分组、路径或判断功能，就不应占据目录主位。
- 主导航、首页目录、章节侧栏、Reference Shelf 应回答不同问题，不能互相重复。
- 移动端不能牺牲章节定位能力；桌面侧栏可以变成移动端章节锚点条或顶部分段目录，而不是直接消失。

### 知识图谱标准

- 知识对象应是读者能理解的概念，不是构建字段、slug、source id 或编程变量名。
- 每个知识对象需要有“中文名称 / 简短解释 / 为什么要区分 / 常见误读 / 可查来源”，而不是只有内部 code。
- 图谱关系要说明对象之间的关系类型：从属、因果、流程、证据强弱、风险传导、地区边界。
- 一张图只回答一个问题，图型必须匹配关系：目录用信息架构图，交易路径用流程图，产品组成用分层系统图，证据核验用阶梯/闸门图。
- 知识图谱不应把维护层字段直接暴露给读者；维护字段可以留在 JSON、docs、appendix 或 agent-facing 文件。

### 人类可读性标准

- 主阅读流优先出现读者问题、概念解释、判断流程、真实材料阅读任务。
- 禁止让读者在章节开头连续遇到“本章不回答什么”“本章知识对象”“source_scope”“needs_review”等维护型框架。
- 英文术语只有三种合理位置：行业通用英文名、括号中的二级说明、Reference Shelf 的来源名。snake_case 只适合内部数据层。
- 边界提示需要短、稳定、可折叠；不应每章用一大段否定句开场。
- 章节标题和小节标题应是行动/理解型语言，例如“本章主图怎么读”“关键对照表”“延伸来源”，而不是维护模板名。

### 图表可读性标准

- 图必须先回答“这张图帮我判断什么”，而不是只展示一个 SVG 文件。
- 图要有明确起点、主路径、终点和读后判断标准。
- 文字安全区优先于视觉密度；主要标签不超过 12 个汉字或 22 个英文字符，同一节点最多 3 行。
- 规则线必须有功能：主路径、分组边界、从属关系、核验入口。装饰性连线应删除。
- 图和正文要分工：图负责关系，正文负责解释，表格负责对比，练习负责迁移，不要互相重复。
- SVG 文件名、构建 slug、内部图号不是读者关心的信息，不应成为主视觉标签。

## 当前问题

### P0. 首页右侧区域没有稳定承担一级目录功能

证据：

- 用户截图 `/Users/juniper/Desktop/截屏2026-05-31 15.26.49.png` 中，首页右侧显示 `FIG. 00 / Navigation System` 的 SVG，读者看到的是图，不是一级目录。
- 初始读取到的 `site/assets/js/app.js` 中，`renderToc()` 使用 `<aside class="map-panel">` 和 `chapters[0].svgPath` 渲染导航图。
- 后续读取到的 `site/assets/js/app.js:78-107` 已出现 `purpose-panel` 和 `purposeGroups`，但 `site/data/whitepaper.json` 末尾只有 `referenceSvgPath` 和 `sourceCardsPath`，未见 `purposeGroups` 数据。
- `site/assets/css/app.css:263-292`、`site/assets/css/app.css:636-688` 仍在样式层保留 `.map-panel`，未见对应 `.purpose-panel`、`.purpose-group`、`.purpose-chapters` 样式。

影响：

首页的第一任务应是“选目的”，而不是“看一张图”。如果数据和样式没有闭合，即使 JS 有目的目录函数，实际页面也可能出现空面板或未设计样式的列表。

### P0. 当前目录结构仍是章节线性列表优先，不是目的分组优先

证据：

- `site/assets/js/app.js:94-107` 左侧仍是 `${chapters.map(renderDirectoryRow).join("")}` 的章节目录，右侧才是目的面板。
- `site/assets/js/app.js:110-120` 下方另有 Reading Routes，形成“章节列表 + 目的组 + 路线卡”的三套入口。
- 截图中读者第一眼看到的是导读、第一章、第二章的线性目录和右侧图，而不是按学习意图分组的目录。

影响：

零基础读者不会先问“第几章”，而会问“我想先搞懂产品 / 风险 / 工具 / 社媒观点，该看哪里”。当前结构仍要求读者自己把章节映射成目的。

### P1. `本章知识对象` 暴露内部 token，降低人类可读性

证据：

- 用户截图 `/Users/juniper/Desktop/截屏2026-05-31 15.28.02.png` 展示 `market_data`、`disclosure_data`、`price_field`、`adjusted_price`、`holdings_data`、`nav_data`、`edgar`、`fred`、`exchange_data` 等 code-like token。
- 源内容来自 `content/whitepaper/chapters/ch07_data_and_tools.md:26-42`。
- `site/data/whitepaper.json` 中多个章节的 `sections` 仍包含 `"本章知识对象"`。
- 当前 `site/assets/js/app.js:4` 已把 `"本章知识对象"` 加入 `HIDDEN_READER_SECTIONS`，这是正确补救方向，但只是渲染层隐藏；源内容仍是内部 token 口径，后续构建或其他页面仍可能复现。

影响：

这些 token 会让读者感觉自己在读 schema 或内部字段，不是在读投资知识。对新手来说，`market_data` 不如“市场交易数据”清楚，`survivorship_bias` 不如“幸存者偏差：只看还活着的样本”清楚。

### P1. `本章不回答什么` 是必要边界，但不应进入主阅读流

证据：

- 用户截图 `/Users/juniper/Desktop/截屏2026-05-31 15.28.22.png` 中，`本章不回答什么` 占据整屏主要阅读区域。
- `content/whitepaper/chapters/` 下所有章节都包含该标题；`rg` 命中 `ch00` 到 `ch10`。
- 当前 `site/assets/js/app.js:4` 已将 `"本章不回答什么"` 加入隐藏集合，`site/assets/js/app.js:415-427` 的 `visibleMarkdownLines()` 会跳过隐藏 section，这是正确方向。

影响：

边界不是问题，位置是问题。新手进入章节后应先获得“我能学到什么”和“怎么判断”，而不是先被连续否定句打断。否定清单适合折叠为“本章边界”，或放进章节末尾 / Reference Shelf / 维护层。

### P1. 主图展示暴露 SVG 文件名，像内部资产清单

证据：

- `site/assets/js/app.js:214-219` 的 `figure-head` 显示 `${chapter.label} 主图` 和 `${chapter.svg}`。
- 截图首页也展示 `FIG. 00 / Navigation System`，偏图纸资产标签，不是读者任务标签。

影响：

读者不需要知道 `data_tool_lifecycle_v2.svg` 或 `whitepaper_navigation_system_v2.svg`。更好的展示是“本图回答：数据从来源到结论要经过哪些检查？”并配合“起点 / 路径 / 结论 / 判断标准”。

### P1. SVG 和正文之间缺少显式阅读协议

证据：

- `site/assets/js/app.js:206-224` 在章节 header 后直接放 `<figure class="chapter-figure">`，然后渲染 Markdown。
- `content/whitepaper/visual_briefs/DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md` 已要求“一图一问、先定图型、阅读路径必须可见、语义分组优先、文字安全区、规则线必须有功能”，但页面层没有把这些规则转译成读者可见的图前导读。

影响：

图被放在页面上，但读者仍需要自己猜从哪里看、看完应得到什么判断。图表会显得“为了好看而好看”，没有变成阅读路径的一部分。

### P1. 当前实现存在半更新风险：JS 已改，数据和 CSS 未闭合

证据：

- `site/assets/js/app.js:79-107` 读取 `purposeGroups = []` 并渲染 `.purpose-panel`。
- `site/data/whitepaper.json` 未提供 `purposeGroups`。
- `site/assets/css/app.css` 未提供 `.purpose-panel`、`.purpose-list`、`.purpose-group`、`.purpose-group-head`、`.purpose-description`、`.purpose-chapters` 的样式。
- 当前目录不是 git 仓库，无法通过 `git status` 快速判断并行修改边界。

影响：

这不是 UX 观点，而是交付风险。下轮如果直接验收浏览器，可能看到空目录、未样式化目的组，或截图与文件状态不一致。

### P2. Reference Shelf 仍偏来源审计表，不够像读者入口

证据：

- `site/assets/js/app.js:258-269` 的 `renderSourceGroup()` 每行展示 `source.name`、`source.use`、`source.rating`。
- `site/assets/css/app.css:573-590` 将 source row 做成三列，其中 rating 是独立短列。
- `content/site_blueprint/v2_visual_content_learning_guide.md` 要求 Reference Shelf 展示“解决什么问题、适合什么时候读、可信度等级、不适合拿来做什么、进入链接”。

影响：

`A / 1-2 / C5` 对维护者有效，但对新手不是入口语言。Reference Shelf 应先是“我要查费用 / 风险 / 规则 / 观点证据时去哪”，评分细节可以折叠或放到维护层。

### P2. 移动端章节定位能力被削弱

证据：

- `site/assets/css/app.css:691-692` 在 620px 以下直接 `display: none` 隐藏 `.chapter-rail`。
- `site/assets/js/app.js:186-199` 的章节小目录只在 `.chapter-rail` 内。

影响：

移动端确实避免了长侧栏占首屏，但也丢掉了章节内定位。白皮书章节很长，移动端需要一个轻量章节锚点条、折叠目录或当前段落进度，而不是完全没有小目录。

### P2. 代码样式会放大内部字段感

证据：

- `site/assets/js/app.js` 的 `formatInline()` 会把反引号内容渲染为 `<code>`。
- `site/assets/css/app.css` 中 `code` 有边框和底色。
- 截图中 token 因为 code 样式变得非常显眼。

影响：

当 Markdown 中的反引号用于内部字段时，样式会把它们抬到读者视觉中心。即使隐藏了“本章知识对象”，其他章节里的 `source_reliability`、`claim_credibility`、`constraint_strength`、`needs_review` 仍可能在主阅读流里显得像内部系统词。

## 修正建议

### 首页

1. 把首页主结构改成“一级目录在右侧，章节列表在左侧或下方”的明确 IA，而不是“章节列表 + 右侧图 + 下方路线卡”三套入口并列。
2. 一级目录建议按学习目的分 5 组：

| 一级目录 | 读者意图 | 二级章节 |
| --- | --- | --- |
| 建立投资世界观 | 我完全零基础，先知道市场、资产和风险是什么 | 导读、第一章、第二章、第六章 |
| 看懂产品和公司 | 我听过基金、ETF、股票，但不知道文件怎么看 | 第二章、第三章、第四章、第十章 |
| 组织自己的学习框架 | 我想知道组合、策略、风险如何连起来 | 第五章、第六章、第十章 |
| 判断信息真假 | 我看到社媒观点、营销话术或地区规则，不知道能不能信 | 第八章、第九章、第十章 |
| 学数据和工具 | 我想用数据、回测或开源工具，但不想误以为会赚钱 | 第七章、第六章、第十章 |

3. 每个一级目录只显示：目的标题、读者问题、3-4 个章节入口、一个“先读这里”的推荐章。
4. 首页右侧不要再放 `whitepaper_navigation_system_v2.svg` 作为主内容。如果保留图，只放在附录或“图谱清单”，或作为目录背景中的弱辅助。
5. 去掉首页中的实现说明句，例如“首页目录按学习目的分组；每个目的下的章节是二级入口...”。这是 agent-facing 解释，不是读者需要看的 UI 文案。
6. 数据层需要真正写入 `purposeGroups`，CSS 需要补齐 `.purpose-panel` 相关样式，否则目的目录只是半成品。

### 章节页

1. 主阅读流建议固定为：

```text
章节标题
本章回答的问题
读完你应能做出的判断
本章主图怎么读
核心解释
关键对照表
真实材料阅读
判断流程
练习任务
延伸来源
```

2. `本章不回答什么` 改为：
   - 章节头部 1 句边界提示，例如“本章不提供买卖建议，只训练判断流程”；
   - 或折叠区“本章边界”；
   - 或 Reference Shelf / appendix / agent-facing docs。
3. `本章知识对象` 不进入主阅读流。需要保留时，改成“关键概念”并人类化：

| 当前 | 建议读者可见写法 |
| --- | --- |
| `market_data` | 市场交易数据：开盘、收盘、成交量、买卖价差等 |
| `disclosure_data` | 披露文件数据：公司、基金或产品正式文件中的事实 |
| `price_field` | 价格口径：交易价、净值、结算价、复权价不是一回事 |
| `survivorship_bias` | 幸存者偏差：只看仍存在的样本会让结果偏乐观 |
| `lookahead_bias` | 前视偏差：回测时用了当时不可能知道的信息 |

4. 反引号策略要收紧：读者正文中只给真正的命令、文件名、URL、标准英文缩写使用 code 样式；概念词不使用 snake_case。
5. 章节小目录在移动端不能完全消失。建议移动端在标题后放一行横向锚点或折叠按钮，至少保留“核心解释 / 表格 / 判断流程 / 练习 / 来源”。

### SVG

1. 每张 SVG 入页前都需要一个图前导读：

```text
这张图回答什么：
从哪里开始看：
主路径：
看完要能判断：
```

2. 页面上不要显示 SVG 文件名。把 `chapter.svg` 换成读者任务名，例如“数据工具生命周期”“风险分类与证据入口”。
3. 不要让 SVG 承担目录功能。目录必须是可点击、可扫描、可按意图分组的 HTML 结构；SVG 只作为章节主图或附录图谱。
4. 每张图验收时按 `DIAGRAM_INFORMATION_ARCHITECTURE_RULES_V1.md` 逐项检查：
   - 一图一问；
   - 图型匹配关系；
   - 阅读路径可见；
   - 语义分组优先；
   - 文字安全区；
   - 视觉层级最多四层；
   - 每条线有功能。
5. 对图表的“好看”判断降级，把“读者 5 秒内能说出这张图在讲什么”作为第一验收标准。

### Reference Shelf

1. Reference Shelf 首页应是“按问题找来源”，不是“按来源打分列表”。
2. 推荐分组：

| 读者问题 | 来源入口 |
| --- | --- |
| 我想学基础概念 | 官方投教、书籍 |
| 我要查规则 | 监管、交易所、结算、税务入口 |
| 我要读产品 | 招募说明书、基金合同、KID/KFS、费用表、持仓 |
| 我要查公司事实 | 年报、公告、EDGAR、交易所披露 |
| 我要核数据 | 交易所、官方数据、行业协会、数据字典 |
| 我要拆社媒观点 | 社区样本、诈骗警示、claim checklist |
| 我要学工具 | API 文档、回测框架、数据质量说明 |

3. 每个来源卡读者可见字段建议为：
   - 用来解决什么；
   - 什么时候读；
   - 不能拿来做什么；
   - 原文入口；
   - 可信度简写。
4. `source_reliability / claim_credibility / constraint_strength` 的三分法保留，但默认折叠或放到维护视图，不在主列表中以 `A / 1-2 / C5` 作为唯一标签。
5. Reference Shelf 不应显示成“推荐榜”。所有条目都要强调“学习 / 查证 / 读原文”，不引导买产品。

## 验收清单

每轮改版后建议按 100 分打分。低于 85 分不建议进入下一轮视觉微调，先修 IA 和可读性。

| 项目 | 分值 | 验收问题 | 通过标准 |
| --- | ---: | --- | --- |
| 首页一级目录 | 15 | 首页是否按学习目的分组？ | 第一屏能看到 4-6 个目的组，每组有章节入口 |
| 章节二级目录 | 10 | 章节是否作为二级入口，而非一串无语境列表？ | 每个章节能归入一个主要学习目的 |
| 图不替代目录 | 10 | 首页右侧是否仍用 SVG 当目录？ | SVG 不占据目录主位；目录是 HTML 可点击结构 |
| 主阅读流 | 10 | 章节开头是否先回答读者问题？ | 首屏出现“本章回答什么 / 读完能判断什么” |
| 内部字段屏蔽 | 10 | 是否仍出现 snake_case token？ | 主阅读流无 `market_data` 这类 code-like 概念词 |
| 边界分层 | 8 | `本章不回答什么` 是否仍阻断阅读？ | 只作为短提示、折叠区或维护层 |
| SVG 读图协议 | 10 | 每张图是否有问题、起点、路径、结论？ | 图前说明完整，图中主路径可见 |
| 图表功能性 | 10 | 图是否服务判断，而非装饰？ | 读者 5 秒能说出主结构，30 秒能说出判断标准 |
| Reference Shelf | 8 | 来源页是否按问题找来源？ | 来源卡展示用途、读时机、不能证明什么 |
| 移动端可读性 | 5 | 移动端是否保留章节定位？ | 有折叠目录或锚点条，无横向正文溢出 |
| 实现闭合 | 4 | JS / 数据 / CSS 是否一致？ | 新字段有数据，新组件有样式，无空面板 |

### 快速红线

- 首页第一屏仍以图替代目录：不通过。
- 主阅读流仍出现大段 `本章不回答什么`：不通过。
- 主阅读流仍出现大量 `snake_case` 概念 token：不通过。
- SVG 文件名作为读者可见标题：不通过。
- `purposeGroups` 只在 JS 中存在，数据和 CSS 未闭合：不通过。

## 建议下一步

1. 先冻结并行修改，确认当前 `site/assets/js/app.js`、`site/assets/css/app.css`、`site/data/whitepaper.json` 三者状态一致。
2. 不急着继续画图，先把首页一级目录数据结构和章节主阅读流整理清楚。
3. 对章节正文做一次“读者词汇替换”：把内部字段、slug、source rating、needs_review 从主阅读流迁出。
4. 对 2 个页面做样板验收：`#toc` 首页和 `#chapter/ch07_data_and_tools`，通过后再扩全站。

Action Taken：完成旁路只读审查，形成信息架构、知识图谱、人类可读性、图表可读性四类标准，并把当前问题与修正建议落到本报告。

Next Alignment Point：下一轮需要确认是先修“首页一级目录 + 数据/CSS 闭合”，还是先修“章节正文的人类可读词汇与隐藏边界”。建议先修首页，因为它决定全站入口和后续章节组织方式。
