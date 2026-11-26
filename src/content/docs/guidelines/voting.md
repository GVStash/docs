---
title: Editing & Voting Etiquette
description: Source citation requirements, voting behavior rules, and destructive edit (merge/delete) policies.
sidebar:
  order: 6
---

Community voting is the backbone of GVStash data integrity. Good voting is collaborative, objective, and grounded in these guidelines.

## 1. Citations & Edit Comments

- **No source, no approval**: Every non-trivial edit must include a clear explanation or verifiable reference in the **Edit Comment** (official URL, catalog code, timestamp, or cross-reference).
- **Explain changes concisely**: For updates, briefly state *what* changed and *why* (e.g., *"Corrected release date per official studio page; added missing performer alias"*).
- **No piracy links**: Never paste pirate streaming or file-host URLs as sources.

## 2. Voting Rules

Once you unlock the `VOTE` role, you are trusted to verify edits carefully before casting a vote.

- **Verify before voting `YES`**: Never "rubber-stamp" edits blindly or trade reciprocal `YES` votes with friends. Confirm that the title, code, studio, date, performers, and images actually comply with guidelines.
- **Always explain a `NO` vote**: Voting `NO` without leaving a comment is not allowed. Cite the specific guideline section (a direct link to `docs.gvstash.org` is ideal) and explain how the submitter can fix the issue.
- **Give submitters a chance to fix minor issues**: Every edit can be updated up to **3 times** (`edit_update_limit: 3`). For minor typos or missing fields, leave a helpful comment first—or vote `ABSTAIN` with feedback—before rejecting outright.
- **Abstain when unsure**: If you cannot verify a claim (for example, an unfamiliar regional studio or performer), click `ABSTAIN` or skip the edit rather than guessing.

:::caution[Abuse of Voting Privileges]
Consistent blind voting, unexplained `NO` votes, or retaliatory voting will result in revocation of the `VOTE` role.
:::

## 3. Voting Windows & Thresholds

- **Standard edits** remain open for the configured voting period (standard: **4 days** / 96 hours) unless they reach the early consensus threshold (standard: **3 unanimous votes**).
- **Destructive edits** (Merges and Deletions) are subject to a mandatory minimum review window (**48 hours**) even if votes accumulate quickly, giving the community time to catch mistakes.

*(Note: During GVStash's early cold-start phase, administrators may temporarily use shorter voting periods and lower thresholds to keep reviews moving smoothly.)*

## 4. Merge & Delete Policy

### Merging Duplicates
When merging duplicate Scenes, Performers, or Studios:
- **Keep the older / better-populated target**: Preserve the entity that was created earlier, has more attached fingerprints, or is already widely linked by Stash clients—this avoids breaking existing users' Stash IDs.
- Always explain why the two entities are confirmed duplicates in the Edit Comment.

### Deleting Entries
Deletion is strictly reserved for:
- Content violating [Zero-Tolerance Prohibitions](/guidelines/#3-zero-tolerance-prohibitions) (report immediately to moderators as well).
- Completely fabricated, empty, or out-of-scope entries that cannot be merged into a valid record.
