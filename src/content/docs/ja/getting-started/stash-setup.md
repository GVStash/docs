---
title: Stash クライアント設定
description: ローカルの Stash インスタンスを GVStash に接続し、メタデータ取得とフィンガープリント照合を行う手順。
sidebar:
  order: 1
---

GVStash はコミュニティによって運営される **Stash-Box** インスタンスであり、[Stash](https://stashapp.cc/) 向けに構造化メタデータ、カバー画像、および動画の知覚フィンガープリント（`pHash`、`OSHash`、`MD5`）を提供します。

:::note
GVStash は動画ファイル自体を**一切ホスト・配布しません**。メタデータ、画像、およびハッシュ値のみをインデックスしています。
:::

## 1. API キーの取得

1. [gvstash.org](https://gvstash.org) にサインインします。
2. 右上のユーザー名をクリックし、**Account / API Key** を開きます。
3. 個人用の **API Key** をコピーします（未生成の場合は新規作成してください）。

:::caution[API キーは厳重に管理してください]
API キーを公開したり、スクリーンショットや不具合報告に含めたりしないでください。ご自身のキーに紐づく操作はすべてアカウント所有者の責任となります。
:::

## 2. Stash に GVStash を追加

1. ローカルの **Stash** Web 画面を開きます。
2. **Settings → Metadata Providers** へ移動します。
3. **Stash-Box Endpoints** の **Add Stash-Box Instance** をクリックし、以下を入力します：
   - **Name**：`GVStash`
   - **Endpoint**：`https://gvstash.org/graphql`
   - **API Key**：*（取得した個人用 API キーを貼り付け）*
4. **Save** をクリックして保存します。

## 3. 動画フィンガープリントの生成

GVStash は動画フィンガープリント、特に知覚ハッシュ（`pHash`）を活用することで、ファイル名が異なっていても正確にシーンを特定できます。

1. Stash で **Settings → Tasks** を開きます。
2. Generate オプションで **Perceptual Hashes (pHash)** と **OSHash** を有効にします。
3. **Identify** を実行する前に、ライブラリに対して **Generate** タスクを実行してください。

## 4. ライブラリの識別とタグ付け

1. **Settings → Tasks → Identify** を開きます（または個別シーン画面で **Tagger** をクリックします）。
2. Stash-Box ソースとして **GVStash** を選択します。
3. インポートする項目（タイトル、公開日、スタジオ、出演者、タグ、カバー画像、URL など）を設定します。
4. **Identify** を実行し、ローカルファイルを GVStash のフィンガープリントと照合します。

## 5. シーンのドラフト（Draft）提出

GVStash では新規シーンに検証済みファイルフィンガープリントを必須としているため（`require_scene_draft` 有効）、新規シーンは Stash クライアントから直接提出します：

1. ローカルの Stash で未登録のシーンを開きます。
2. 必要に応じて正確なメタデータやカバー画像をローカルで入力します。
3. **Stash-Box** アクションメニューから **Submit as Draft → GVStash** を選択します。
4. **24 時間以内**に [gvstash.org/drafts](https://gvstash.org/drafts) で生成されたドラフトを開き、詳細と出典を追記してコミュニティ投票へ提出してください。

:::tip
未提出のドラフトは **24 時間後に自動失効**します。ドラフトを送る前に、該当シーンに有効な `pHash` が生成されていることを必ず確認してください。
:::
