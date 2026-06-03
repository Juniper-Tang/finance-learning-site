# AGENTS.md

## 语言与角色

默认使用中文。

这个文件夹是“零基础投资理财学习路线网站”的项目工作间。它不是荐股、投顾、实盘交易或自动交易项目。

## 读取顺序

进入本项目后先读：

```text
README.md
docs/PROJECT_CONTEXT.md
docs/PROJECT_STATUS.md
docs/TASKS.md
docs/DECISIONS.md
docs/SOURCE_INVENTORY.md
docs/HANDOFF.md
```

如果要生成或修改网站，再读：

```text
content/site_blueprint/html_naming_and_structure.md
content/site_blueprint/fun_explainer_patterns.md
content/site_blueprint/visual_graph_story_system.md
content/site_blueprint/mermaid_diagram_templates.md
content/learning_routes/v1_expanded_learning_route.md
content/quizzes/v0_beginner_quiz_bank.md
references/research/
```

## 文件夹规则

- `docs/`：项目上下文、状态、任务、决策、来源清单、handoff。
- `references/research/`：外部资料调研、来源质量、交叉验证报告。
- `content/`：后续网站可直接转化的结构化内容。
- `output/reports/`：本轮可读报告。
- `input/`：用户后续拖入的原始资料。
- `archive/`：旧版或被替代材料。

根目录只保留入口文件，不要堆放原始资料或长报告。

## 金融内容质量规则

- 先做投资者教育，不做具体投资建议。
- 任何“收益承诺、保本高收益、稳赚、荐股、自动交易盈利”都要标记为高风险。
- 官方监管、交易所、行业协会、投资者教育网站优先。
- 商业机构资料可以用于解释，但要标注利益冲突。
- 社交媒体、论坛、群聊、截图、AI 生成内容只能作为线索，不能作为事实依据。
- 开源项目只能证明“工具能做什么”，不能证明“策略会赚钱”。

## 输出风格规则

输入端要严谨：

- 每个关键结论必须能追溯到来源。
- 区分 `source_reliability`、`claim_credibility`、`constraint_strength`。
- 不确定内容标记 `needs_review`。

输出端可以有趣：

- 面向新手的网站解释可以使用生活化比喻、关卡、仪表盘、路线图。
- 不在用户界面堆长篇 provenance。
- 来源、证据、AI 推理放在 `docs/` 或 `references/research/`。

## 禁止事项

- 不推荐具体证券、基金、仓位或买卖时点。
- 不生成自动下单或实盘交易脚本。
- 不把技术回测结果包装成收益承诺。
- 不因为用户有 1-2 万元资金就默认应该马上投入市场。

## 当前下一步

下一阶段建议：基于 `site/index.html`、`site/assets/css/app.css`、`site/assets/js/app.js` 和 `site/data/` 继续迭代第一版网站；保持“可点击的投资学习地图册”方向，不做荐股、产品推荐或投资游戏。
