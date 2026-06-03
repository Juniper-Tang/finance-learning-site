# Diagram Information Architecture Rules V1

date: 2026-05-31
status: applied_to_svg_v2
scope: `content/whitepaper/svg/*_v2.svg`

## 为什么重做

第一批 SVG 的风格接近用户参考，但信息编排不够成熟：

- 视觉中心不稳定，空白和内容密度没有形成明确阅读路径。
- 部分标签过长，出现挤压和潜在溢出。
- 装饰性连接线多于结构性连接线。
- 图像没有先说明“这张图回答什么问题”，导致读者需要自己猜层级。
- 同一张图里混用系统图、流程图、层级图，语义不够干净。

## 外部规则吸收

本规则参考：

- [IBM Data Visualization: Design basics](https://www.ibm.com/design/language/data-visualization/design/basics/)：标题应反映主要洞察，图例解释视觉属性含义；尽量直接标注，减少长图例；文本应简洁易懂。
- [IBM Technical Diagrams](https://www.ibm.com/design/language/infographics/technical-diagrams/usage/)：技术图可以表达关系、层级和流程；清晰和可读性优先；图例、词语标注和节点类型必须有语义。
- [Financial Times Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md)：先选择适合问题的图表符号系统，而不是先追求视觉效果。
- [Nielsen Norman Group: 5 Visual-design Principles in UX](https://media.nngroup.com/media/articles/attachments/Principles_Visual_Design-Letter.pdf)：用尺度、视觉层级、平衡、对比和 Gestalt 原则引导视线。
- [Hennepin County Data Visualization Guide](https://www.hennepin.us/design-system/-/media/hennepin-branding/data-visualization-guide-march-2021.pdf)：先给信息分层，让读者先看到最关键内容；直接标注优先；规则线只在帮助理解时使用。

## 7 条硬规则

### 1. 一图一问

每张图只能回答一个主问题。

| 图 | 主问题 |
| --- | --- |
| 导航系统 | 首页如何从正文堆叠变成目录入口？ |
| 市场机制 | 一笔交易经过哪些事件和机构？ |
| 基金 / ETF | 基金产品机器由哪些层组成？ |
| 社媒拆解 | 一个 claim 如何从热度进入证据核验？ |

### 2. 先定图型，再定样式

| 信息关系 | 图型 |
| --- | --- |
| 总目录 / 页面跳转 | 信息架构图 |
| 事件顺序 / 机构流程 | 泳道流程图 |
| 产品组成 / 机制层 | 分层系统图 |
| 证据高低 / 处理路径 | 阶梯 + 闸门流程 |

不能把同一张图同时做成流程图、海报和装饰图。

### 3. 阅读路径必须可见

读者不应猜从哪里开始。

- 左到右：流程和路径。
- 上到下：证据等级或层级。
- 中心向外：系统组成。
- 每张图最多一个主路径。

### 4. 语义分组优先于漂亮散点

同类信息必须靠近、对齐、共享边界或共享轴线。距离、对齐和分组先于线条装饰。

### 5. 文字安全区

- 主要标签不超过 12 个汉字或 22 个英文字符。
- 辅助说明拆成两行。
- 同一节点最多 3 行文字。
- 英文只做辅助，不抢主标题。
- 长词改为短标签 + 下方注释，不塞进节点。

### 6. 视觉层级只用 4 层

| 层级 | 用途 | 视觉 |
| --- | --- | --- |
| L1 | 主问题 / 主路径 | 17-20px、较高 opacity、主轴线 |
| L2 | 分组 / 核心节点 | 13-15px、中等 opacity、结构线 |
| L3 | 解释 / 例子 | 10-12px、弱 opacity |
| L4 | 来源 / 注释 | 8.5-9.5px、最弱 opacity |

### 7. 规则线必须有功能

每条线只承担一种功能：

- 主路径。
- 分组边界。
- 从属关系。
- 核验入口。

如果线条不能帮助读者理解，就删除。

## SVG V2 验收标准

- 不出现文字溢出、重叠或贴边。
- 每张图有一个明确起点和一个明确结论。
- 读者 5 秒内能说出图的主结构。
- 黑白灰风格服务层级，不服务装饰。
- 不进入网站页面；仍只作为白皮书 SVG 样张。
