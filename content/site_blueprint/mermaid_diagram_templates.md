# Mermaid Diagram Templates

date: 2026-05-31
status: v1_templates

## 使用规则

这些模板用于第一版 HTML 网站。原则：

- 图先讲关系，文字放详情；
- 节点短；
- 一张图只解决一个问题；
- 不在图里推荐具体产品；
- 每张图都应能映射到模块 ID。

## 1. 总学习地图

```mermaid
flowchart LR
  M00["M00 财务安全"] --> M10["M10 风险画像"]
  M10 --> M20["M20 资产配置"]
  M20 --> M30["M30 基金 ETF"]
  M20 --> M40["M40 股票基础"]
  M30 --> M50["M50 风险红旗"]
  M40 --> M50
  M50 --> M70["M70 趋势雷达"]
  M50 --> M80["M80 书籍学派"]
  M70 --> M90["M90 实践闭环"]
  M80 --> M90
  M90 --> M95["M95 市场边界"]

  classDef base fill:#dcfce7,stroke:#0f766e,color:#0f172a
  classDef product fill:#dbeafe,stroke:#2563eb,color:#0f172a
  classDef risk fill:#fee2e2,stroke:#dc2626,color:#0f172a
  classDef social fill:#fef3c7,stroke:#f59e0b,color:#0f172a
  classDef book fill:#ede9fe,stroke:#7c3aed,color:#0f172a
  classDef practice fill:#e0f2fe,stroke:#0284c7,color:#0f172a
  classDef boundary fill:#f1f5f9,stroke:#475569,color:#0f172a

  class M00,M10,M20 base
  class M30,M40 product
  class M50 risk
  class M70 social
  class M80 book
  class M90 practice
  class M95 boundary
```

## 2. 投资前资金决策树

```mermaid
flowchart TD
  A["这笔钱能投资吗"] --> B{"会影响生活吗"}
  B -->|"会"| C["先留现金"]
  B -->|"不会"| D{"有应急金吗"}
  D -->|"没有"| E["先建安全垫"]
  D -->|"有"| F{"期限够长吗"}
  F -->|"短于1年"| G["先别进高波动"]
  F -->|"较长"| H["进入学习资金池"]
  H --> I["小额模拟"]
  H --> J["继续学习"]

  classDef stop fill:#fee2e2,stroke:#dc2626,color:#111827
  classDef go fill:#dcfce7,stroke:#0f766e,color:#111827
  class C,E,G stop
  class H,I,J go
```

## 3. 风险画像仪表盘

```mermaid
flowchart LR
  R["风险画像"] --> A["财务承受"]
  R --> B["时间期限"]
  R --> C["心理反应"]
  R --> D["知识水平"]
  R --> E["退出计划"]

  A --> A1["亏损金额"]
  B --> B1["用钱时间"]
  C --> C1["恐慌阈值"]
  D --> D1["理解产品"]
  E --> E1["何时暂停"]
```

## 4. 基金/ETF 拆解图

```mermaid
flowchart TB
  F["基金或 ETF"] --> A["底层资产"]
  F --> B["费用"]
  F --> C["持仓"]
  F --> D["交易方式"]
  F --> E["风险"]
  A --> A1["股票 债券 现金"]
  B --> B1["管理费 托管费"]
  C --> C1["集中或分散"]
  D --> D1["申赎或交易"]
  E --> E1["波动 流动性"]
```

## 5. 社媒观点拆解流程

```mermaid
flowchart TD
  P["看到热门观点"] --> Q{"它在说什么"}
  Q --> A["规则事实"]
  Q --> B["数据观察"]
  Q --> C["个人观点"]
  Q --> D["情绪叙事"]
  Q --> E["营销导流"]
  A --> V["查官方来源"]
  B --> V2["查数据来源"]
  C --> V3["找反方假设"]
  D --> V4["暂停再判断"]
  E --> V5["直接标红旗"]
  V --> S["记录证据"]
  V2 --> S
  V3 --> S
  V4 --> S
  V5 --> S
```

## 6. 书籍和投资学派

```mermaid
mindmap
  root((投资书籍地图))
    金钱观
      小狗钱钱
      Psychology of Money
      Your Money or Your Life
    指数投资
      Common Sense Investing
      Bogleheads Guide
      Simple Path to Wealth
    资产配置
      Four Pillars
      Asset Allocation
      Investor Manifesto
    主动研究
      Intelligent Investor
      One Up on Wall Street
      Common Stocks
    风险案例
      Fooled by Randomness
      Black Swan
      When Genius Failed
```

## 7. 30 天学习路线

```mermaid
timeline
  title 30 天投资学习路线
  第 1 周 : 财务安全 : 风险画像 : 复盘小狗钱钱
  第 2 周 : 资产配置 : 基金 ETF : 费用和持仓
  第 3 周 : 股票基础 : 风险红旗 : 基础测验
  第 4 周 : 社媒拆解 : 书籍地图 : 个人守则
```

## 8. 来源可信度阶梯

```mermaid
flowchart BT
  X["X Reddit 热帖"] --> C["社区线索"]
  C --> I["机构观点"]
  I --> D["数据报告"]
  D --> O["官方规则"]
  O --> P["产品文件"]

  classDef weak fill:#fef3c7,stroke:#f59e0b,color:#111827
  classDef strong fill:#dcfce7,stroke:#0f766e,color:#111827
  class X,C weak
  class O,P strong
```

## 9. 学习体验 Journey

```mermaid
journey
  title 从空白到可复盘
  section 初始
    不知道从哪学: 2: 用户
    想直接买点什么: 2: 用户
  section 地图
    看到完整路线: 4: 用户
    先做财务安全: 4: 用户
  section 理解
    用图理解基金股票: 4: 用户
    做错题后修正: 5: 用户
  section 实践
    拆解社媒观点: 4: 用户
    写个人守则: 5: 用户
```

## 10. 风险红旗象限

```mermaid
quadrantChart
  title 风险红旗优先级
  x-axis 低紧急 --> 高紧急
  y-axis 低危险 --> 高危险
  quadrant-1 立刻停止
  quadrant-2 谨慎核查
  quadrant-3 记录观察
  quadrant-4 延后处理
  保本高收益: [0.86, 0.92]
  带单群: [0.78, 0.88]
  收益截图: [0.66, 0.74]
  热门讨论: [0.42, 0.38]
  术语不懂: [0.35, 0.62]
```

## 后续可转成数据结构

```json
{
  "diagram_id": "learning_map_overview",
  "type": "mermaid",
  "module_ids": ["M00", "M10", "M20", "M30", "M40", "M50", "M70", "M80", "M90", "M95"],
  "default_view": "overview",
  "click_action": "open_module_detail"
}
```
