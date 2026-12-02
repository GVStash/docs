---
title: Stash 設定
description: 將本機 Stash 執行個體連接至 GVStash，實現詮釋資料刮削、影片指紋比對與場景草稿提交。
sidebar:
  order: 1
---

GVStash 是一個由社群共同維護的 **Stash-Box** 執行個體，用於為 [Stash](https://stashapp.cc/) 提供結構化詮釋資料、官方封面圖片以及影片感知與檔案指紋（`pHash`、`OSHash`、`MD5`）。

:::note
GVStash **不託管也不分發**任何影片檔案，僅索引詮釋資料、官方圖片與影片指紋。
:::

## 1. 取得你的 API Key

1. 登入 [gvstash.org](https://gvstash.org)。
2. 點擊右上角使用者名稱，進入 **Account / API Key** 頁面。
3. 複製你的個人 **API Key**（如尚未產生，請先點擊產生）。

:::caution[請妥善保管你的 API Key]
切勿公開分享你的 API Key，也不要將其暴露在截圖或問題回報中。透過該金鑰產生的一切帳號操作皆由你本人負責。
:::

## 2. 在 Stash 中新增 GVStash

1. 開啟你本機的 **Stash** 網頁介面。
2. 前往 **Settings → Metadata Providers**（設定 → 詮釋資料提供者）。
3. 在 **Stash-Box Endpoints** 下點擊 **Add Stash-Box Instance**，填入以下資訊：
   - **Name**：`GVStash`
   - **Endpoint**：`https://gvstash.org/graphql`
   - **API Key**：*（貼上你的個人 API Key）*
4. 點擊 **Test Credentials** 測試連線是否正常，確認通過後再點擊 **Save** 儲存。

## 3. 產生影片指紋

GVStash 高度仰賴影片指紋——尤其是感知雜湊（`pHash`）——即使本機檔名各不相同，也能精準識別對應場景。

1. 在 Stash 中前往 **Settings → Tasks**（設定 → 任務）。
2. 對媒體庫執行 **Scan**。掃描時 Stash 會自動計算每個檔案的 `OSHash`。
3. 在 **Generate** 選項下勾選 **Perceptual Hashes (pHash)**，並在執行 **Identify** 之前先執行 **Generate** 任務。

## 4. 識別與刮削媒體庫

1. 前往 **Settings → Tasks → Identify**（或在單一場景頁面點擊 **Tagger**）。
2. 將 **GVStash** 選為你的 Stash-Box 資料來源。
3. 勾選你希望匯入的欄位（標題、番號、日期、片商、演員、標籤、封面圖、URL 等）。
4. 執行 **Identify**，將本機檔案與 GVStash 指紋進行比對。

## 5. 提交場景草稿（Draft）

為確保每筆新建場景皆攜帶真實有效的檔案指紋與技術資訊，新建場景須直接從本機 Stash 用戶端以草稿形式提交：

1. 在本機 Stash 中開啟尚未比對到的場景。
2. 如有需要，先於本機填好準確的詮釋資料並附上封面圖。
3. 點擊 **Stash-Box** 操作選單，選擇 **Submit as Draft → GVStash**。
4. 於 **24 小時內**前往 [gvstash.org/drafts](https://gvstash.org/drafts) 開啟產生的草稿，補齊詳細資訊與可核驗來源後提交社群審核。

:::tip
未正式提交的草稿將於 **24 小時後自動過期**。提交草稿前，請務必確認該場景已產生有效的 `pHash` 指紋。
:::

## 6. 為既有場景提交指紋

為 GVStash 上既有的場景補充你的檔案指紋，能幫助所有人比對到同一部作品：

1. 在本機 Stash 中開啟 **Scenes → Tagger**，來源選擇 **GVStash**。
2. 搜尋場景並逐一核對比對結果，只有確認是同一部作品時才儲存比對。
3. 點擊 Tagger 頁面上方的 **Submit Fingerprints**，提交已儲存比對的指紋。

:::caution
只提交已確認比對的檔案指紋。帶浮水印、去碼、AI 修復、AI 放大或剪輯過的檔案，一律不得提交指紋（見 [場景](/zh-tw/guidelines/scenes/)）。如果提交了錯誤的指紋，請向板主檢舉。
:::
