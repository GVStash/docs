---
title: Stash Setup
description: Connect your local Stash instance to GVStash for metadata scraping, video fingerprint matching, and scene draft submissions.
sidebar:
  order: 1
---

GVStash is a community-maintained **Stash-Box** instance that provides structured metadata, artwork, and perceptual/file fingerprints (`pHash`, `OSHash`, `MD5`) for [Stash](https://stashapp.cc/).

:::note
GVStash **does not host or distribute** any video files—it indexes metadata, official imagery, and video fingerprints only.
:::

## 1. Retrieve Your API Key

1. Sign in to [gvstash.org](https://gvstash.org).
2. Click your username in the top-right corner and open **Account / API Key**.
3. Copy your personal **API Key** (generate one if you have not already).

:::caution[Keep Your API Key Private]
Never share your API Key publicly or expose it in screenshots or support messages. You are responsible for all actions performed with your key.
:::

## 2. Add GVStash to Stash

1. Open your local **Stash** web interface.
2. Navigate to **Settings → Metadata Providers**.
3. Under **Stash-Box Endpoints**, click **Add Stash-Box Instance** and enter:
   - **Name**: `GVStash`
   - **Endpoint**: `https://gvstash.org/graphql`
   - **API Key**: *(paste your personal API Key)*
4. Click **Test Credentials** to verify the connection, then click **Save**.

## 3. Generate Video Fingerprints

GVStash relies on video fingerprints—especially perceptual hashes (`pHash`)—to match scenes accurately regardless of filenames.

1. In Stash, go to **Settings → Tasks**.
2. Run **Scan** on your library. Stash computes each file's `OSHash` automatically during the scan.
3. Under **Generate**, enable **Perceptual Hashes (pHash)**, then run **Generate** before running **Identify**.

## 4. Identify & Scrape Your Library

1. Go to **Settings → Tasks → Identify** (or open **Tagger** on an individual scene).
2. Select **GVStash** as your Stash-Box source.
3. Choose the metadata fields you want to import (Title, Code, Date, Studio, Performers, Tags, Cover Image, URLs, etc.).
4. Run **Identify** to match local files against GVStash fingerprints.

## 5. Submit a Scene Draft

New scenes on GVStash must be submitted from a local Stash client as drafts so every new record includes genuine fingerprints and verified technical metadata:

1. Open an unmatched scene in your local Stash instance.
2. Fill in accurate local metadata and cover artwork if convenient.
3. Open the **Stash-Box** action menu and choose **Submit as Draft → GVStash**.
4. Within **24 hours**, open [gvstash.org/drafts](https://gvstash.org/drafts), complete all required fields and verifiable sources, and submit the draft for community review.

:::tip
Unsubmitted drafts expire automatically after **24 hours**. Always make sure your local scene has a valid `pHash` before submitting a draft.
:::

## 6. Submit Fingerprints to Existing Scenes

Adding your fingerprints to scenes that already exist on GVStash helps everyone match the same release:

1. Open **Scenes → Tagger** in your local Stash and select **GVStash** as the source.
2. Search your scenes and check each match carefully. Save a match only when it is clearly the same release.
3. Click **Submit Fingerprints** at the top of the Tagger to send the fingerprints of the saved matches.

:::caution
Only submit fingerprints for files you have confirmed as matches. Never submit fingerprints from watermarked, decensored, AI-restored, AI-upscaled, or edited files (see the [Scenes](/guidelines/scenes/) page). If you submitted a wrong fingerprint, report it to the moderators.
:::
