---
title: Stash クライアント設定
description: ローカルの Stash インスタンスを GVStash に接続し、メタデータ取得、フィンガープリント照合、ドラフト提出を行う手順。
sidebar:
  order: 1
---

GVStash はコミュニティによって運営される **Stash-Box** インスタンスであり、[Stash](https://stashapp.cc/) 向けに構造化メタデータ、公式画像、動画フィンガープリント（`pHash`、`OSHash`、`MD5`）を提供します。

:::note
GVStash は動画ファイルを**一切ホスト・配布しません**。メタデータ、公式画像、動画フィンガープリントのみを索引化します。
:::

## 1. API キーを取得する

1. [gvstash.org](https://gvstash.org) にログインします。
2. 右上のユーザー名をクリックし、**Account / API Key** ページを開きます。
3. 個人の **API Key** をコピーします（未生成の場合は先に生成してください）。

:::caution[API キーは厳重に管理してください]
API キーを公開したり、スクリーンショットや問い合わせ画面に写り込ませたりしないでください。そのキーを通じて行われた操作はすべて所有者の責任となります。
:::

## 2. Stash に GVStash を追加する

1. ローカルの **Stash** Web UI を開きます。
2. **Settings → Metadata Providers** に進みます。
3. **Stash-Box Endpoints** の下にある **Add Stash-Box Instance** をクリックし、以下を入力します。
   - **Name**：`GVStash`
   - **Endpoint**：`https://gvstash.org/graphql`
   - **API Key**：*（コピーした個人用 API キーを貼り付け）*
4. **Test Credentials** をクリックして接続を確認し、問題なければ **Save** をクリックして保存します。

## 3. 動画フィンガープリントを生成する

GVStash はファイル名に依存せず正確に作品を照合するため、動画フィンガープリント（特に知覚ハッシュ `pHash`）を活用します。

1. Stash で **Settings → Tasks** を開きます。
2. **Generate** セクションで **Perceptual Hashes (pHash)** と **OSHash** を有効にします。
3. **Identify** を実行する前に、ライブラリ全体に対して **Generate** タスクを実行します。

## 4. ライブラリの識別とメタデータ取得

1. **Settings → Tasks → Identify** を開きます（個別シーン画面の **Tagger** からも実行可能です）。
2. Stash-Box ソースとして **GVStash** を選択します。
3. 取り込みたい項目（タイトル、品番、発売日、スタジオ、出演者、タグ、カバー画像、URL など）を選択します。
4. **Identify** を実行し、ローカルファイルを GVStash のフィンガープリントと照合します。

## 5. シーンのドラフトを提出する

すべての新規シーンに正確なフィンガープリントと技術情報を含めるため、新規シーンはローカルの Stash クライアントからドラフトとして提出します。

1. ローカル Stash で未照合のシーンを開きます。
2. 必要に応じてローカル側で正確なメタデータとカバー画像を設定します。
3. **Stash-Box** メニューから **Submit as Draft → GVStash** を選択します。
4. **24 時間以内**に [gvstash.org/drafts](https://gvstash.org/drafts) を開き、詳細情報と検証可能な出典を補完してコミュニティレビューへ提出してください。

:::tip
未提出のドラフトは **24 時間後に自動で期限切れ**となります。ドラフト送信前に必ず有効な `pHash` が生成されていることを確認してください。
:::
