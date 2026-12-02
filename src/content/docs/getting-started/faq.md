---
title: FAQs
description: Common questions about GVStash terminology, scene drafts, deduplication, edit rejections, permissions, and reporting issues.
sidebar:
  order: 3
---

## 1. What are StashID, `pHash`, and `OSHash`?

- **StashID**: The unique permanent identifier assigned to each Scene, Performer, Studio, or Tag on GVStash. Once your local Stash instance matches an item, storing its StashID allows future metadata updates to stay synced accurately.
- **`pHash` (Perceptual Hash)**: A visual fingerprint computed from video frames. Even if two files have different filenames, resolutions, or bitrates, matching `pHash` values let Stash recognize the same scene reliably.
- **`OSHash` & `MD5`**: Exact file-level hashes that identify identical binary video files.

## 2. Why can't I create a new Scene directly on the website?

GVStash requires new scenes to be submitted as **Drafts from a local Stash client** so that every newly created scene comes with authentic video fingerprints (`pHash` / `OSHash`) and accurate duration/resolution data rather than empty placeholder records. See [Stash Setup](/getting-started/stash-setup/#5-submit-a-scene-draft) for step-by-step instructions.

## 3. My submitted draft disappeared—what happened?

Drafts submitted from Stash remain in your queue at [gvstash.org/drafts](https://gvstash.org/drafts) for **24 hours**. If you do not finish editing and submit the draft for community review within 24 hours, it expires automatically. Simply re-submit the draft from Stash when you are ready to complete it.

## 4. How do I search thoroughly to avoid duplicates?

Before creating a new record, search across multiple fields:

- **Scenes**: Search by official **Studio Code** (try both with and without hyphens), native and English titles, release date, studio, and official URL.
- **Performers**: Search both **romanized/Latin names** and **native-script names** (Kanji, Kana, Chinese, Hangul), as well as studio-specific aliases.
- **Studios**: Check parent studios, abbreviations, and former historical names in **Aliases**.

## 5. Why did my edit receive comments or get rejected?

The most common reasons edits need revision are:

- Missing an **English Edit Comment** or verifiable source for a new record or substantive change.
- Putting an invented/machine translation into a scene's **Primary Title** instead of preserving the official title.
- Leaving the **Code** field empty when the release has an official catalog number, or prepending the code to the Title.
- Unofficially splitting a full-disc release whose chapters are not sold separately on the studio's own website.
- Omitting **Disambiguation** on a single-word stage name (e.g., `Kenji`) or coded studio alias (e.g., `Taiikukai #3`).

Remember: every pending edit can be updated up to **3 times**—check reviewer notes and update your open edit rather than letting it fail!

## 6. How do I unlock `EDIT` or `VOTE` permissions?

- **`EDIT`**: Read the guidelines, join our [official Discord server](https://discord.gg/XsTMFpMWH), and submit a brief request in `#edit-applications` (see [Contributing](/getting-started/contributing/)).
- **`VOTE`**: Unlocks automatically once you reach **10 approved edits**.

## 7. Where do I report wrong fingerprints, new tags, bulk edits, or violations?

- **Wrong fingerprints, tag proposals, bulk-edit approval, and general questions**: Post in the corresponding channel on our [official Discord server](https://discord.gg/XsTMFpMWH) (`#tag-proposals`, `#bulk-edits`, etc.).
- **Prohibited content**: Email **`admin@gvstash.org`** or use the **`#report`** channel on Discord, which only moderators and administrators can read (see our [DMCA & Privacy](/policies/dmca-and-privacy/) page).
- **DMCA image takedowns, performer privacy requests, and moderation appeals**: Email **`admin@gvstash.org`** directly; no GVStash or Discord account is needed (see our [DMCA & Privacy](/policies/dmca-and-privacy/) page).
