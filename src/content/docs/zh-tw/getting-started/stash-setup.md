---
title: Stash 用戶端設定
description: 將本機 Stash 執行個體連接至 GVStash，以進行詮釋資料刮削與影片指紋比對。
sidebar:
  order: 1
---

GVStash 是一個由社群共同維護的 **Stash-Box** 執行個體，專為 [Stash](https://stashapp.cc/) 提供結構化詮釋資料、封面圖片以及影片感知指紋（`pHash`、`OSHash`、`MD5`）。

:::note
GVStash **不託管也不散播**任何影片檔案，僅索引詮釋資料、封面圖片以及加密／感知雜湊指紋。
:::

## 1. 取得你的 API Key

1. 登入 [gvstash.org](https://gvstash.org)。
2. 點擊右上角使用者名稱，開啟 **Account / API Key** 頁面。
3. 複製你的個人 **API Key**（若尚未產生，請先點擊產生）。

:::caution[請妥善保管你的 API Key]
切勿公開分享你的 API Key，也不要將其暴露在截圖或錯誤回報中。透過該金鑰產生的所有帳號操作均由你本人負責。
:::

## 2. 在 Stash 中新增 GVStash

1. 開啟你本機的 **Stash** 網頁介面。
2. 前往 **Settings → Metadata Providers**（設定 → 詮釋資料提供者）。
3. 在 **Stash-Box Endpoints** 下方點擊 **Add Stash-Box Instance**，填入以下資訊：
   - **Name**：`GVStash`
   - **Endpoint**：`https://gvstash.org/graphql`
   - **API Key**：*（貼上你的個人 API Key）*
4. 點擊 **Save** 儲存。

## 3. 產生影片指紋

GVStash 高度依賴影片指紋——特別是感知雜湊（`pHash`）——即使檔案名稱不同，也能精準辨識對應場景。

1. 在 Stash 中前往 **Settings → Tasks**（設定 → 工作）。
2. 在 Generate 選項中勾選 **Perceptual Hashes (pHash)** 與 **OSHash**。
3. 在執行 **Identify** 之前，先對媒體庫執行 **Generate** 工作。

## 4. 辨識與刮削媒體庫

1. 前往 **Settings → Tasks → Identify**（或在單一場景頁面點擊 **Tagger**）。
2. 將 **GVStash** 選為你的 Stash-Box 資料來源。
3. 勾選想要匯入的欄位（標題、日期、片商、演員、標籤、封面圖、URL 等）。
4. 執行 **Identify**，將本機檔案與 GVStash 指紋進行比對。

## 5. 提交場景草稿（Draft）

由於 GVStash 要求新建場景必須附帶經核驗的檔案指紋（已啟用 `require_scene_draft`），新建場景須直接從 Stash 用戶端提交：

1. 在本機 Stash 中開啟尚未比對到的場景。
2. 如有需要，先在本機填妥準確的詮釋資料（或附上封面圖）。
3. 點擊 **Stash-Box** 操作選單，選擇 **Submit as Draft → GVStash**。
4. 在 **24 小時內**前往 [gvstash.org/drafts](https://gvstash.org/drafts) 開啟產生的草稿，補齊詳細資訊與核驗來源後提交社群投票審核。

:::tip
未提交的草稿將於 **24 小時後自動過期**。提交草稿前，請務必確認該場景已產生有效的 `pHash` 指紋。
:::
