---
title: 标签规范（Tags）
description: GVStash 受控标签分类体系、命名规范、多语言别名及新标签提案流程。
sidebar:
  order: 5
---

严谨的受控标签体系能够保证检索结果精准可靠，避免多语言社区中出现大量重复、混乱的标签。

## 1. 受控分类体系（`EDIT_TAGS` 权限）

GVStash 将标签的创建与修改权限限定给拥有 **`EDIT_TAGS`** 角色的成员（`require_tag_role: true`）。普通编辑者可自由为场景打上已有标签，新标签及别名更新则通过社区提案统一审核维护。

## 2. 核心标注原则

1. **仅限客观可核验特征**：标签必须描述可观察的客观事实，严禁主观评价或打分。
   - **允许**：体型外貌（`Bear`、`Twink`、`Muscular`、`Jock`）、角色与行为、场景与服饰（`Suit`、`Sportswear`、`Office`）、制作形式（`Solo`、`Threesome`、`POV`、`Unscripted`）。
   - **禁止**：主观感受类词汇（`Hot`、`Handsome`、`Best Scene`、`Must Watch`）。
2. **以画面实际内容为准**：仅根据经过核实的实际视频内容打标签，切勿轻信夸张标题、宣传文案或凭空猜测。
3. **避免复合标签**：当已有原子标签（如 `Muscular`、`Asian` 等）可组合使用时，不要提议创建 `Muscular Asian Top` 这类复合标签。
4. **英文主名称 + 多语言别名**：
   - 每个标签均采用标准化的规范**英文主名称**。
   - 常用的中文、日文及地区习惯用语统一收录为 **Tag Aliases（标签别名）**，确保用户用任何语言搜索都能准确映射到同一个标准标签。

## 3. 核心标签大类

为避免概念重叠，标签按清晰的顶级大类组织：

| 分类 | 示例 |
| :--- | :--- |
| **体型与外貌（Body & Appearance）** | `Bear`、`Twink`、`Muscular`、`Hairy`、`Tattooed`、`Beard` |
| **角色与行为（Roles & Acts）** | 具体的性行为、角色定位及演员组合关系 |
| **服饰与恋物（Clothing & Fetish）** | `Suit`、`Uniform`、`Sportswear`、`Underwear`、`Leather` |
| **场景与主题（Setting & Theme）** | `Office`、`Gym`、`Outdoors`、`Bathhouse`、`Roleplay` |
| **制作与形式（Production & Format）** | `Solo`、`Duo`、`Group`、`POV`、`Compilation`、`Behind the Scenes` |

## 4. 提议新标签或别名

在提议新标签前，请先同时搜索现有标签**及别名**，确认该概念尚未被覆盖。

请在社区的 `#tag-proposals` 频道提交提案，并附上以下信息：

1. **建议的英文主名称**及归属 **大类（Category）**
2. **简明客观的定义**（清晰无歧义，便于审核参考）
3. **建议的别名**（英文同义词及中文/日文常用对应词，如有）
4. **使用示例**：至少列举 **3–5 条 GVStash 站内已有场景**，说明该标签具有实际使用需求
