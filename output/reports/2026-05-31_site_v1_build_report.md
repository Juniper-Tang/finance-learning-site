# Site V1 Build Report

date: 2026-05-31
status: completed

## 本轮完成

已基于当前调研资料、V1 学习路线、视觉图谱系统和 Mermaid 模板，生成第一版本地 HTML 学习路线网站。

本网站定位为：

> 可点击的投资学习地图册。

它不是荐股站、基金推荐站、交易工具站或投资游戏。

## 访问方式

本地服务：

```text
http://127.0.0.1:8766/
```

本地文件：

```text
site/index.html
```

注意：由于网站读取 `site/data/*.json`，建议通过本地服务访问，而不是直接双击 HTML。

## 生成文件

```text
site/
  index.html
  assets/
    css/
      app.css
    js/
      app.js
  data/
    learning_map.json
    quiz_bank.json
    source_cards.json
    social_trend_radar.json
    book_map.json
    investing_schools.json
    diagrams.json
    visual_tokens.json
```

## 已实现功能

- 首屏“投资学习地图册”定位；
- 可点击知识地图；
- 当前任务面板；
- 本地学习进度；
- 模块详情；
- Mermaid 模块图谱；
- 基础测验和答题反馈；
- 30 天学习路线；
- 趋势雷达；
- 书籍和投资学派地图；
- 工具实验室折叠提醒；
- 来源抽屉；
- 移动端响应式布局。

## 技术选择

- 静态 HTML / CSS / JS；
- JSON 数据文件；
- Mermaid CDN 渲染图谱；
- Lucide CDN 渲染图标；
- localStorage 保存当前模块、完成状态和测验结果。

## 验证结果

使用本机 Chrome + Playwright 验证：

| Check | Desktop | Mobile |
| --- | --- | --- |
| 页面加载 | pass | pass |
| 模块节点数量 | 11 | 11 |
| Mermaid SVG 渲染 | 4 | 4 |
| Mermaid fallback | 0 | 0 |
| 点击 M70 模块 | pass | pass |
| 测验反馈 | pass | pass |
| 横向溢出 | none | none |
| 控制台错误 | none | none |

截图：

```text
/tmp/finance-learning-desktop-v2.png
/tmp/finance-learning-mobile-v2.png
```

## 已知限制

- Mermaid 和 Lucide 目前走 CDN；离线环境下图谱会降级显示 Mermaid 源码，图标可能不显示。
- 目前没有云端保存；进度只保存在当前浏览器 localStorage。
- 趋势雷达是静态训练材料，不实时抓取 Reddit/X。
- 没有接入复杂图数据库；V1 节点数量还不需要。
- 视觉参考仍待用户后续提供，当前按“轻松地图册”方向实现。

## 下一步建议

1. 用户提供 1-3 个视觉参考网站或截图后，微调配色、节点形状和地图气质。
2. 将 Mermaid 渲染依赖本地化，减少 CDN 依赖。
3. 增加更多题库和错题复习模式。
4. 为社媒观点拆解做一个小交互表单。
5. 如果节点超过 80-100 个，再考虑 Markmap 或 sigma.js。
