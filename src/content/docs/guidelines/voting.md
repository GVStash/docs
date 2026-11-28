---
title: Edits & Voting Guidelines
description: Edit comments, tiered sourcing standards, bulk-edit approval, voting thresholds, destructive edit cooldowns, and community voting etiquette.
sidebar:
  order: 5
---

Peer review and community voting protect the accuracy of GVStash. Good editorial collaboration is objective, well-sourced, and constructive.

## 1. Edit Comments & Sourcing

All edit comments and on-site review notes must be written in **English**.

### Tiered Sourcing Requirements

- **New entries and substantive edits**: Creating new records or modifying core metadata (titles, catalog codes, release dates, studios, performers, URLs, merges, or deletions) **must** explain *what* changed, *why*, and provide **verifiable sources** (such as official studio URLs, catalog numbers, footage timestamps, or cross-comparison evidence).
  - Even if a question was resolved on Discord first, always record the final sources and reasoning in the on-site **Edit Comment** so the full history remains permanently attached to the database entry.
- **Minor fixes and self-evident corrections**: Fixing obvious typos, stripping piracy prefixes, or adding clearly visible tags only requires a brief note stating what was fixed.

### Prohibited Submissions

- **Low-effort edits**: Submitting sparse entries with missing required fields, making unexplained overwrites, or repeatedly ignoring reviewer feedback will lead to rejection and potential loss of edit privileges.
- **Piracy sources**: Never paste piracy streaming URLs, torrent trackers, or file-sharing links as verification sources.

## 2. Updating, Cancelling & Bulk Edits

- **Updating pending edits**: Every open edit may be updated up to **3 times**. When a reviewer flags a fixable issue, update your open edit rather than abandoning it.
- **Cancelling edits**: You may cancel your own open edit if submitted by mistake, but **cancellations are permanent and cannot be undone**.
- **Bulk edits & script-assisted submissions**: Before running large-scale updates, studio-wide renames, or automated/script-assisted batch submissions, **request prior approval** in the `#bulk-edits` channel on our [official Discord server](https://discord.gg/XsTMFpMWH). Starting with a small test batch is strongly recommended so reviewers are not flooded.

## 3. Voting Mechanics & Thresholds

- **Unlocking voting rights (`VOTE`)**: Voting privileges are automatically unlocked once you reach **10 approved edits**.
- **Standard (non-destructive) edits** *(creating or editing records)*:
  - Standard voting window: **4 days (96 hours)**.
  - Early resolution: Passes or fails immediately upon receiving **3 unanimous `YES` or `NO` votes**.
  - Expiration outcome: If votes are mixed or fewer than 3 votes are cast, the edit resolves when the 4-day window ends; a **net total of 0 votes passes** automatically.
- **Destructive edits** *(Merges & Deletions)*:
  - Mandatory cooldown: Must remain open for at least **48 hours (2 days)** even if unanimous votes are cast early, giving the community time to catch erroneous merges or deletions.
  - Expiration outcome: Unlike standard edits, a **net total of 0 votes results in rejection**—destructive edits require positive community consensus to apply.

*(Note: During early growth periods, administrators may temporarily adjust voting parameters if needed to keep review queues healthy.)*

## 4. Voting Etiquette

Once you unlock `VOTE`, the community trusts you to verify every submission before casting a vote.

- **Verify before voting `YES`**: Never rubber-stamp edits, trade reciprocal votes, or solicit `YES` votes on Discord. Check titles, codes, studios, dates, performers, sources, and images against GVStash guidelines.
- **Always explain `NO` votes**: Never cast an unexplained `NO` vote. Cite the specific guideline violated (ideally linking directly to `docs.gvstash.org`) and explain clearly how the submitter can fix the edit.
- **Help submitters fix minor issues**: For small mistakes such as a typo, missing catalog code, or overlooked alias, prefer leaving a polite comment or voting `ABSTAIN` with suggestions so the submitter can use their pending updates rather than rejecting outright.
- **Abstain when unable to verify**: If an edit involves a regional studio, language, or performer you cannot reliably verify, skip it or select `ABSTAIN` (which also clears a previous vote).

:::caution[Revocation of Privileges]
Repeated blind voting, unexplained `NO` votes, retaliatory voting, vote solicitation, or persistent low-effort editing will result in revocation of `VOTE` or `EDIT` privileges.
:::

## 5. Merge & Delete Policy Summary

### Merging Duplicate Records

- **Preserve the stronger target**: Merge into the older entry or the entry with more valid fingerprints and linked records so existing StashID bindings are not disrupted.
- Always document objective proof that both entries represent the same entity in the **Edit Comment**.

### Deleting Records

Deletion is strictly limited to:

- Content violating [Zero-Tolerance Prohibitions](/overview/#5-zero-tolerance-prohibitions) (also report immediately to **`admin@gvstash.org`**).
- Fabricated, empty, or clearly out-of-scope entries that cannot be merged into a valid record.
