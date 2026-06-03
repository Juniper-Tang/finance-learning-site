# Visual Learning Design Research

date: 2026-05-31
status: completed

## 用户偏好修正

用户认可当前知识架构，但希望视觉更轻松，接近游戏化学习网站或图谱化知识手册。用户明确偏好：

- 知识图谱要求高；
- 不希望图上堆很多文字；
- 喜欢 Mermaid、架构图、图谱叙事；
- 视觉可以稍微好玩；
- 不想为了视觉投入过多时间；
- 仍以知识手册为主。

## 本轮结论

第一版网站应做成：

> 可点击的投资学习地图册。

它不是课程站，不是金融终端，也不是投资游戏。

## 学到的可迁移模式

1. Duolingo 给出的启发：新手需要一条清晰路径，练习和 guidebook 应嵌入路线。
2. Brilliant 给出的启发：硬知识可以通过 challenge、level、daily goal 变轻，但任务必须服务理解。
3. roadmap.sh 给出的启发：复杂知识适合先做路线图，降低“我不知道该从哪学”的压力。
4. Nicky Case / Explorable Explanations 给出的启发：复杂概念可以通过小型互动和可探索解释学习。
5. The Pudding 给出的启发：视觉叙事可以让复杂主题变得更容易进入。
6. Observable 给出的启发：后期可把 Markdown、图表、模拟和小计算器放到同一个学习页面。
7. Mermaid / Markmap / sigma.js 给出的启发：V1 用 Mermaid，节点变多后再考虑 Markmap 或 sigma.js。
8. 学习科学给出的约束：测验应作为 retrieval practice；游戏化元素要谨慎，不能只贴徽章和积分。

## 设计决策

### 采用

- 地图式首屏；
- 关卡式模块；
- Mermaid 图谱；
- 短卡片解释；
- 当前任务面板；
- 轻量进度；
- 错题反馈；
- 来源抽屉；
- 社媒观点拆解训练。

### 不采用

- 排行榜；
- 收益积分；
- “战胜市场”目标；
- 赌场/交易终端视觉；
- 满屏红绿涨跌；
- 大面积卡片墙；
- 一次展示所有文字；
- 实时抓取 X/Reddit 做动态推荐流。

## 新增文件

- `references/research/07_playful_knowledge_design_patterns.md`
- `content/site_blueprint/visual_graph_story_system.md`
- `content/site_blueprint/mermaid_diagram_templates.md`

## 对下一轮 HTML 的直接要求

下一轮生成网站时应先读：

```text
content/site_blueprint/visual_graph_story_system.md
content/site_blueprint/mermaid_diagram_templates.md
content/site_blueprint/html_naming_and_structure.md
content/learning_routes/v1_expanded_learning_route.md
```

V1 首页必须包含：

- 学习地图；
- 当前任务；
- 三个入口：保护资金、理解产品、观察市场；
- 模块详情；
- 基础测验；
- 趋势雷达；
- 书籍地图；
- 来源抽屉。

## Learning Receipt

- Target level: L4
- Achieved level: L4
- Sources used: Duolingo, Brilliant, roadmap.sh, Nicky Case, The Pudding, Observable, Mermaid, Markmap, sigma.js, CMU retrieval practice, gamification systematic reviews
- Source-quality notes: 官方产品页和文档用于设计模式；学术综述用于游戏化边界；社媒/社区未用于本轮设计结论
- What changed: 项目新增视觉方向、图谱密度规则、轻游戏化边界、Mermaid 模板
- Applied artifact: `visual_graph_story_system.md` 和 `mermaid_diagram_templates.md`
- Validation: 已将规则映射到 M00-M95 模块和下一轮 HTML 验收标准
- Reuse location: 项目内 `content/site_blueprint/`，并登记到 `AI_LEARNING_KB`
- Remaining uncertainty: 用户具体参考图、色彩偏好和是否接受 Mermaid 原生风格仍待确认
