---
title: Studios
description: Studio inclusion criteria, banned studios policy, commercial parent/child hierarchies, independent creator studios, approved creator platforms, naming, logos, and merging rules.
sidebar:
  order: 3
---

A clean studio hierarchy keeps catalogs organized, links related releases reliably, and prevents duplicate or fragmented studio entries.

## 1. Studio Eligibility & Banned Studios

### Eligible Studios

GVStash catalogs the following studio types:

- **Commercial studios & networks**: Active commercial GV production companies, distribution networks, and official imprints/sub-sites.
- **Classic & defunct commercial studios**: Historical commercial GV studios whose legacy releases remain in scope.
- **Independent creator studios**: Individual or self-produced creator channels publishing full-length releases on an approved creator platform (see **Approved Creator Platforms** in Section 3).

### Banned Studios Policy

:::danger[Prohibited Studios]
Studios with a documented pattern of underage or suspected underage content, non-consensual or hidden-camera footage, or systemic failure to enforce legal age verification are **banned** from GVStash.
:::

- All scenes originating from a banned studio are excluded from GVStash.
- **Documented illegal conduct**: Studios with a documented record of illegal or criminal conduct (such as a court ruling, law-enforcement action, or official regulatory finding) are also banned.
- **Effect**: Every scene from a listed studio is excluded. New submissions are rejected and existing entries are removed.
- Administrators maintain the **Banned Studios List** below.
- If you suspect a studio violates our safety or compliance standards, report it in the **`#report`** channel on our [official Discord server](https://discord.gg/XsTMFpMWH) or by email to **`admin@gvstash.org`**.

| Studio | Reason | Date Added |
| :--- | :--- | :--- |
| *(None listed yet)* | | |

## 2. Commercial Parent & Child Hierarchy

Many commercial GV companies operate as an umbrella network with multiple sub-brands or imprints.

- **Parent Studio**: The main production company, studio group, or distribution network (e.g., `COAT Corporation`, `Men.com`).
- **Child Studio**: An official sub-brand, standalone sub-site, or formal release imprint/label with its own distinct brand identity or dedicated official site section (e.g., `COAT WEST` under `COAT Corporation`).
  - **Japanese labels (レーベル)**: A label with its own label name **and** its own catalog-code prefix is a Child Studio, even without a separate website (e.g., a maker whose label A uses `ABC-` and label B uses `XYZ-` gets two Child Studios). A series that shares the parent's code prefix is not a Child Studio.
- **Do not create studios for ordinary DVD series**: Short-run thematic DVD series, trilogies, or temporary themed collections without standalone imprint branding must remain under their parent studio and be distinguished through Scene titles and catalog codes rather than fragmenting the studio directory.
- **No Studios for pure distributors**: Do not create a Studio for a distributor, reseller, or licensing site that only re-publishes other studios' releases and has no original productions of its own.

## 3. Independent Creators & Subscription Platforms

Independent creators often publish across multiple subscription platforms and may also appear in releases produced by commercial studios.

- **One Studio per creator**: Create **one** individual Studio under the creator's official brand or channel name. Do **not** split the same creator into multiple duplicate Studios across platforms (e.g., separate entries for OnlyFans and JustForFans).
  - Self-released scenes belong to the creator's own Studio.
  - Scenes filmed for a commercial studio belong directly to that commercial studio.
- **Standalone Studio, no Parent Studio**: A creator's Studio is always a standalone top-level Studio. Do not nest it under a platform, and do not create Studios for the platforms themselves.
- **Platform visibility via URLs**: List **all** of the creator's active official platform profile URLs (OnlyFans, JustForFans, MyFans, Fansly, etc.) in the Studio's **URLs** field.
- **Creator Studio name**: Use the creator's stage or brand name in normal capitalization, usually matching their performer name (`Alex Saint`, not `alexsaintxxx`). Use a platform handle as the name only when the creator uses no other name, and write it exactly as shown, without `@`.
- **Handles in Aliases**: Record every platform username or handle in the Studio's **Aliases**, without `@`, so the creator can be found and duplicates spotted.
- **Disambiguating name collisions**: Studios have no Disambiguation field, so add a short qualifier in parentheses to the name, and only when two names actually collide:
  - Two creators with the same handle: add the handle's platform (`alissa (OnlyFans)`, `alissa (Fansly)`).
  - Two creators with the same stage name: add a short objective qualifier such as country or region (`Alex (Japan)`).
  - A creator with the same name as a commercial studio: `Name (Creator)`.
  - The URLs field is what tells such Studios apart; check the platform profile links before editing.

### Approved Creator Platforms

Only independent releases published on the platforms below are in scope. Releases from any other platform are rejected.

- **Inclusion criteria**: A platform is listed only if it verifies the real identity and age (18+) of every performer who appears in its content.
- **Adding a platform**: To propose a new platform, contact the administrators via [official Discord server](https://discord.gg/XsTMFpMWH) or **`admin@gvstash.org`** with the platform name and evidence of its verification policy. Administrators maintain this list.

| Platform | Website |
| :--- | :--- |
| OnlyFans | onlyfans.com |
| JustForFans | justfor.fans |
| MyFans | myfans.jp |
| Fansly | fansly.com |
| ManyVids | manyvids.com |

## 4. Naming, Aliases & URLs

- **Primary Name**: Standardized in **Latin script**. Use the official English or romanized brand name; only when none exists, romanize it following the rules on our [Performers](/guidelines/performers/) page. Keep the native-script name in **Aliases**.
- **Aliases**: Record native-script names (Japanese, Chinese, Korean, etc.), official abbreviations/acronyms, and former historical names in the **Aliases** field.
- **URLs**: Link only to official studio websites, official storefronts, verified creator platform profiles, or clean metadata reference pages when the original website is defunct. Never link to piracy aggregators or unauthorized file-sharing sites.

## 5. Studio Logos (Studio Images)

- **Preferred formats**: Upload the **latest official primary logo**, prioritizing **SVG** or **transparent-background PNG** (or a clean, high-resolution wide wordmark when no transparent asset is available).
- **Prohibited images**:
  - Temporary holiday or seasonal logo variants whenever a standard primary logo is available.
  - Blurry screenshots, unrelated promotional posters, or images bearing third-party watermarks.

## 6. Merging & Deleting Studios

### Merging Studios

- **Choose the merge target in this order** (duplicates and rebrands): (1) the studio with more linked scenes; (2) if similar, the one with higher data quality (more complete, better-sourced fields and logo); (3) if still similar, the one created earlier.
- Preserve previous brand names and abbreviations under **Aliases**, and explain the relationship with verifiable sources in the **Edit Comment**.

### Deleting Studios

Studio deletion is strictly limited to:

- Empty, fabricated, or erroneous studio entries that cannot be merged into an existing record.
- Studios clearly outside GVStash's scope or removed under our Banned Studios policy.
