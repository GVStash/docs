---
title: Scenes
description: Standards for scene drafts, fingerprints, full vs. split releases, titles, catalog codes, dates, URLs, covers, and deduplication.
sidebar:
  order: 1
---

Scenes are the foundational records of GVStash. Consistent scene metadata and clean video fingerprints allow Stash libraries everywhere to identify releases accurately.

## 1. Draft Submissions & Video Fingerprints

All new scenes must be created via **Draft submissions** from a local Stash client rather than manually on the web form.

- **Verified technical data**: Submit drafts with genuine file fingerprints (`pHash`, `OSHash`, or `MD5`) alongside accurate duration and resolution details.
- **24-hour draft window**: Once submitted from Stash, open your draft on GVStash within **24 hours**, complete all metadata fields and verifiable sources, and submit it for community review. Unsubmitted drafts expire automatically after 24 hours.
- **Prohibited fingerprints**: Never submit fingerprints generated from:
  - Trailers, sample previews, or truncated promotional cuts.
  - Heavily re-encoded files bearing third-party piracy watermarks, borders, or ad overlays.
  - Cropped, sped-up, slowed-down, or otherwise altered edits that can trigger false perceptual hash matches.
  - Unofficial decensored, AI-restored, or AI-upscaled versions of a release.
- **Reporting bad fingerprints**: If you encounter an incorrect fingerprint attached to an existing scene, report it on our [official Discord server](https://discord.gg/XsTMFpMWH) so moderators can review and remove it.

## 2. Full Releases, Split Scenes & Re-Releases

Before creating a new scene, always search thoroughly by catalog code, title, studio, release date, and official URL to avoid duplicates.

### Full Movies vs. Split Scenes

GVStash aligns scene structure with each release's **official first-party distribution format**:

- **Full-disc / full-movie only**: If a studio sells or distributes a title **only as a complete movie or full anthology disc** (without selling chapters individually on its own store), create **one single full-movie scene**. Do not unofficially split full DVDs into separate scene entries.
- **Officially split scenes**: Individual scene entries are permitted **only when the first-party studio website or official digital storefront distributes or sells those scenes separately**.
  - **Retailer splits do not count**: Scenes split by third-party retailers (such as AEBN or GayHotMovies) are not eligible for separate entries. Retailers split the same movie at different points, which would create overlapping entries, and stash-box has no Movie entity yet to group them. This may be revisited if stash-box adds movie support.
- **Official compilations**: Commercial compilation releases (such as official "Best Of" collections) distributed as standalone studio products may be cataloged according to their official release format and tagged `Compilation`. Unofficial fan-made compilations are out of scope.
- **Web scenes and full-movie releases can coexist**: When a studio releases scenes individually on its website and later collects them into a DVD or full-movie release, both formats are official and both may be cataloged. Tag the full-movie entry `Full Movie`. The full-movie entry and the individual scene entries are **not duplicates** and must never be merged, because their fingerprints differ.

### Re-Releases, Remasters & Alternate Versions

- **Same substantive content → merge into one scene**: HD/4K remasters, alternate encodings, or editions with minor intro/outro differences must share **one Scene entry**. Attach the additional fingerprints to the existing scene and preserve the **earliest verifiable official release date**.
- **Substantively different content → separate scenes allowed**: Significantly extended director's cuts, alternate camera angles, or visually distinct censored vs. uncensored editions may be cataloged as **separate Scene entries**. Clearly note the distinction in **Details** and apply appropriate tags (such as `Uncensored`).
- **Official uncensored editions only**: An uncensored edition qualifies only when the studio itself officially released it. Unofficial decensored, AI-restored, or AI-upscaled files are altered files: never create Scene entries for them or submit their fingerprints.

## 3. Core Metadata Fields

### Title

- **Official English title preferred**: When the studio or creator publishes an official English title, use it as the Primary Title.
- **Original language fallback**: When no official English title exists (common for Japanese, Chinese, Thai, Korean, and independent releases), **keep the official original-language title as published**. **Never** invent unofficial translations or paste machine translations into the Primary Title; instead, record secondary-language official titles or helpful romanization at the top of **Details**.
- **Keep titles clean**: Strip piracy-site prefixes, resolution or format markers (`1080p`, `4K`, `MP4`), file extensions, and unrelated promotional text.
- **Separate from Studio Code**: Do **not** prepend the catalog code to the Title field. Only include a code inside the Title when the studio's official title literally incorporates it, or when the release has no official title other than its catalog code.

### Studio Code (`Code`)

- **Mandatory whenever available**: If a release has an official catalog number or product ID (e.g., `COAT-1234`, `GM-0456`), it **must** be entered in the **Code** field using the studio's official formatting and hyphenation. Accurate codes are essential for deduplication and scraping.
- **Source priority**: The studio's official website, then the cover or packaging, then retailers. Write codes in uppercase and keep the hyphen. Never use a retailer's internal product ID (such as DMM/FANZA content IDs like `1coat00123`).
- **Re-releases with a new code**: Enter the earliest release's code in **Code**. List other codes at the top of **Details** as `Also released as: XXX-123`, and add their product pages to **URLs**.

### Release Date (`Date`)

- Enter the date the studio first publicly sold or distributed the release (`YYYY-MM-DD`), as stated in official sources. Never use the filming date.
- If only the year or year-month can be verified, enter partial precision rather than guessing or fabricating an exact day.

### Studio

- Assign the scene to the most specific **Child Studio / Imprint** when one applies; otherwise assign the primary commercial studio.
- For independent creator releases, assign the creator's own Studio (see the [Studios](/guidelines/studios/) page).
- **Licensed or syndicated releases**: Always assign the **original production studio**. Pages on distributor, reseller, or licensed partner sites are added as **URLs** on the same scene; never create a separate scene for them.

### Performers & Scene Credits (`As`)

- Link only performers with an official credit for this release: on the studio's website, the cover, the end credits, or the official social media of the studio or the performer (see the [Performers](/guidelines/performers/) page). Never link a performer based on recognizing their face or body.
- If a performer is credited under a stage name different from their GVStash Primary Name in that specific scene, enter that scene-specific credit in the **`As`** field.

### Director & Details

- **Director**: Fill in only when officially credited by the studio or release.
- **Details**: Use for objective official synopses or release notes (stripped of ads, formatting clutter, and external piracy links), as well as secondary-language titles or romanization where helpful.

### URLs

- **Priority order**:
  1. First-party studio product page or verified creator release post.
  2. An archived copy of the official page (for example, on the Wayback Machine) when the official page is no longer available.
  3. Authorized retail storefronts or clean metadata databases (such as TLAgay, GayHotMovies, FANZA/DMM, or GEVI) when the official studio page is defunct or unavailable.
- **Strictly prohibited**: Piracy streaming sites, torrent trackers, file-sharing/cloud storage links, or unauthorized re-upload mirrors.

## 4. Scene Images (Covers & Stills)

- **Primary cover**: Upload a clean, high-resolution **official static landscape cover** (supported up to 1920 px on the longest side). If no official cover exists, a clean, representative, unwatermarked still or frame capture is acceptable.
- **Additional stills**: A modest selection of clean **official stills** may be uploaded alongside the primary cover; avoid uploading redundant, blurry, or low-effort screenshots.
- **Studio marks**: Small official studio corner logos are acceptable when a clean textless cover is unavailable.
- **Prohibited images**: Third-party piracy watermarks, QR codes, gambling/advertising banners, heavily compressed artifacts, and animated GIFs.

## 5. Merging & Deleting Scenes

### Merging Duplicates

When merging duplicate scenes:

- **Choose the merge target in this order**: (1) the entry with more valid fingerprints; (2) if similar, the one with higher data quality (more complete, better-sourced metadata and images); (3) if still similar, the one created earlier. The merged entry's ID redirects to the target, so existing StashID bindings keep working.
- Clearly explain why the two entries represent the same release in the **Edit Comment**.

### Deleting Scenes

Scene deletion is strictly limited to:

- Entries violating [Zero-Tolerance Prohibitions](/overview/#5-zero-tolerance-prohibitions) (also report immediately by email to `admin@gvstash.org` or in the Discord `#report` channel).
- Completely fabricated, empty, or clearly out-of-scope entries that cannot be merged into a valid record.
