# Design Benchmarks

date: 2026-05-31
status: ingested

## 资料角色

这组资料来自用户拖入的原 `未命名文件夹`，现归档为网站 V2 的视觉和内容密度参考。

它们用于指导“零基础投资理财学习路线网站”的表达方式，不作为金融事实来源，不直接进入网站正文。

## 目录

```text
references/design_benchmarks/
  visual_reference/
    PPT通用制图规范-v1.0.md
    pattern_physical_p1_with_desc.html
    pattern_meaning_behavior_p2.html
    ai_access_pixel_cartoon.svg
    ai_pyramid_monochrome.svg
    embodied_material_perception_16x9.svg
    emotional_triggers_4x3_handrawn.svg
    material_five_worlds_axonometric_corrected.svg
  content_density_reference/
    OpenClaw橙皮书-从入门到精通-v1.4.0.pdf
```

## 使用边界

| Source Group | Use | Reliability For This Project | Do Not Use For |
| --- | --- | --- | --- |
| PPT 通用制图规范 | 黑白灰、线条、字号、留白、图谱密度规则 | 高：直接体现用户偏好的视觉语言 | 金融内容结论 |
| SVG / HTML 图解样本 | 图谱结构、微动画、轴测层级、解释型画面布局 | 高：可直接转化为网站组件风格 | 逐字照搬主题内容 |
| OpenClaw 橙皮书 PDF | 白皮书密度、目录组织、章节编号、表格、FAQ、速查表、资源入口 | 中：可借鉴信息架构和排布 | 事实依据、金融信源、产品推荐 |

## 本轮提取结论

- 视觉方向应从 V1 的彩色卡片式地图，升级为“黑白灰图谱手册”。
- 内容方向应从一句话模块，升级为“地图层 + 白皮书层 + 练习层 + 来源层”。
- 首页仍应克制，不堆长文；高密度内容应进入模块详情、手册页或展开层。
- 来源和证据继续放在可追溯入口，不混入视觉参考说明。

## 关联产物

- `content/site_blueprint/v2_visual_content_learning_guide.md`
