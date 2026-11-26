---
title: Scene Guidelines
description: Standards for submitting scene drafts, titles, studio codes, compilation splitting, fingerprints, and cover images.
sidebar:
  order: 2
---

Scenes are the core unit of GVStash. Keeping scenes consistent ensures accurate fingerprint matching across all Stash libraries.

## 1. Draft Requirement & Fingerprints

GVStash enforces **Draft-only scene creation** (`require_scene_draft: true`).

- New scenes must be submitted from a local Stash client with valid file fingerprints (`pHash`, `OSHash`, or `MD5`) and accurate duration/resolution.
- **Do not submit fingerprints** for:
  - Promotional trailers, censored previews, or heavily watermarked re-encodes.
  - Cropped, sped-up, or heavily re-edited clips that could cause false positives within the `pHash` matching radius (`phash_distance: 4`).
- If multiple genuine editions exist (e.g., original release vs. re-mastered HD web release), attach valid fingerprints to the **same** scene rather than creating a duplicate entry.

## 2. Titles & Multilingual Naming

Because GV spans Japanese, East Asian, and Western studios, follow these consistent naming rules:

- **Primary Title**:
  - For Western studios: use the official English release title.
  - For Japanese / Asian studios: use the official original title or standard romanized/studio-provided title consistently within that studio. If the studio publishes an official English title alongside the native title, prefer the official title and record the alternate title in the **Details** field.
- **No clutter**: Strip piracy site prefixes, resolution tags (`1080p`, `4K`, `MP4`), file extensions, and promotional slogans from titles.
- **Studio Code (`Code`)**: Always populate the official catalog/product code when available (e.g., `COAT-1234`, `GM-0456`). Accurate codes are critical for deduplication and scraping.

## 3. Splitting Multi-Scene DVDs & Compilations

Many Japanese and Asian GV releases are distributed as multi-chapter DVDs containing 3–6 distinct segments with different performers.

- **Split by distinct scene/chapter**: Create **one Scene per independent segment** so performers, tags, and fingerprints map accurately.
- **Code convention for split discs**: Append a zero-padded part number to the base catalog code—for example: `COAT-1234-01`, `COAT-1234-02`, `COAT-1234-03`.
- **Full-disc ISO / unsplit files**: Do not create a separate "full DVD" scene if the individual segments are already indexed, unless the entire release is genuinely one continuous single-story film.

## 4. Release Date & URLs

- **Date**: Enter the earliest official release date (`YYYY-MM-DD`). If only the year or month is verifiable, do not fabricate a day—leave unknown components blank or use the verified partial precision supported by the form.
- **URLs**: Link **only** to official studio product pages, official store pages, or verified creator posts. **Never** link to piracy sites, trackers, or unauthorized re-hosters.

## 5. Cover Images

- Prefer clean, high-resolution **official landscape covers** or representative high-quality stills (maximum dimension supported: `1920px`).
- **Forbidden images**: Images containing third-party piracy watermarks, QR codes, gambling ads, or excessive compression artifacts.
- Official studio corner logos are acceptable if no logo-free version exists.
