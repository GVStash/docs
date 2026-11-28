---
title: Stash 客户端配置
description: 将本地 Stash 实例接入 GVStash，实现元数据刮削、视频指纹匹配与场景草稿提交。
sidebar:
  order: 1
---

GVStash 是一个由社区共同维护的 **Stash-Box** 实例，用于为 [Stash](https://stashapp.cc/) 提供结构化元数据、官方封面图片以及视频感知与文件指纹（`pHash`、`OSHash`、`MD5`）。

:::note
GVStash **不托管也不分发**任何视频文件，仅索引元数据、官方图片与视频指纹。
:::

## 1. 获取你的 API Key

1. 登录 [gvstash.org](https://gvstash.org)。
2. 点击右上角用户名，进入 **Account / API Key** 页面。
3. 复制你的个人 **API Key**（如尚未生成，请先点击生成）。

:::caution[请妥善保管你的 API Key]
切勿公开分享你的 API Key，也不要将其暴露在截图或问题反馈中。通过该密钥产生的一切账号操作均由你本人负责。
:::

## 2. 在 Stash 中添加 GVStash

1. 打开你本地的 **Stash** 网页界面。
2. 前往 **Settings → Metadata Providers**（设置 → 元数据提供者）。
3. 在 **Stash-Box Endpoints** 下点击 **Add Stash-Box Instance**，填入以下信息：
   - **Name**：`GVStash`
   - **Endpoint**：`https://gvstash.org/graphql`
   - **API Key**：*（粘贴你的个人 API Key）*
4. 点击 **Test Credentials** 测试连接是否正常，确认通过后再点击 **Save** 保存。

## 3. 生成视频指纹

GVStash 高度依赖视频指纹——尤其是感知哈希（`pHash`）——即使本地文件名各不相同，也能精准识别对应场景。

1. 在 Stash 中前往 **Settings → Tasks**（设置 → 任务）。
2. 在 **Generate** 选项下勾选 **Perceptual Hashes (pHash)** 与 **OSHash**。
3. 在运行 **Identify** 之前，先对媒体库执行 **Generate** 任务。

## 4. 识别与刮削媒体库

1. 前往 **Settings → Tasks → Identify**（或在单个场景页面点击 **Tagger**）。
2. 将 **GVStash** 选为你的 Stash-Box 数据源。
3. 勾选你希望导入的字段（标题、编号、日期、厂牌、演员、标签、封面图、URL 等）。
4. 运行 **Identify**，将本地文件与 GVStash 指纹进行匹配。

## 5. 提交场景草稿（Draft）

为确保每条新建场景都携带真实有效的文件指纹与技术信息，新建场景需直接从本地 Stash 客户端以草稿形式提交：

1. 在本地 Stash 中打开尚未匹配到的场景。
2. 如有需要，先在本地填好准确的元数据并附上封面图。
3. 点击 **Stash-Box** 操作菜单，选择 **Submit as Draft → GVStash**。
4. 在 **24 小时内**前往 [gvstash.org/drafts](https://gvstash.org/drafts) 打开生成的草稿，补全详细信息与可核验来源后提交社区审核。

:::tip
未正式提交的草稿将在 **24 小时后自动过期**。提交草稿前，请务必确认该场景已生成有效的 `pHash` 指纹。
:::
