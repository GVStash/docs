---
title: Stash Client Setup
description: Connect your local Stash instance to GVStash for metadata scraping and fingerprint matching.
sidebar:
  order: 1
---

GVStash is a community-maintained **Stash-Box** instance providing structured metadata, cover artwork, and perceptual video fingerprints (`pHash`, `OSHash`, `MD5`) for use with [Stash](https://stashapp.cc/).

:::note
GVStash does **not** host or distribute video files. It only indexes metadata, images, and cryptographic/perceptual hashes.
:::

## 1. Obtain Your API Key

1. Sign in to [gvstash.org](https://gvstash.org).
2. Click your username in the top-right corner and open **Account / API Key**.
3. Copy your personal **API Key** (generate one if you have not already).

:::caution[Keep Your API Key Private]
Never share your API key publicly or include it in screenshots or bug reports. Account activity tied to your key is your responsibility.
:::

## 2. Add GVStash to Stash

1. Open your local **Stash** web interface.
2. Go to **Settings → Metadata Providers**.
3. Under **Stash-Box Endpoints**, click **Add Stash-Box Instance** and enter:
   - **Name**: `GVStash`
   - **Endpoint**: `https://gvstash.org/graphql`
   - **API Key**: *(paste your personal API key)*
4. Click **Save**.

## 3. Generate Video Fingerprints

GVStash relies heavily on video fingerprints—especially perceptual hashes (`pHash`)—to identify scenes accurately even when filenames differ.

1. In Stash, go to **Settings → Tasks**.
2. Enable **Perceptual Hashes (pHash)** and **OSHash** under Generate options.
3. Run the **Generate** task on your library before running **Identify**.

## 4. Identify & Tag Your Library

1. Go to **Settings → Tasks → Identify** (or open a single scene and click **Tagger**).
2. Select **GVStash** as your Stash-Box source.
3. Configure which fields you want to import (Title, Date, Studio, Performers, Tags, Cover Image, URLs).
4. Run **Identify** to match local files against GVStash fingerprints.

## 5. Submitting Scene Drafts

Because GVStash requires verified file fingerprints for new scenes (`require_scene_draft` is enabled), new scenes should be submitted directly from Stash:

1. Open the unmatched scene in your local Stash instance.
2. Fill in accurate local metadata (or attach a cover image) if desired.
3. Click the **Stash-Box** action menu and choose **Submit as Draft → GVStash**.
4. Open the generated draft on [gvstash.org](https://gvstash.org/drafts) within **24 hours** to complete details, cite sources, and submit it for community voting.

:::tip
Drafts automatically expire after **24 hours** if not submitted. Always double-check that your scene has a valid `pHash` before submitting a draft.
:::
