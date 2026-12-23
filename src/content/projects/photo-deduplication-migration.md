---
title: "Photo De-duplication and Archive Migration"
summary: "Moving 600 GB of OneDrive phone backups and twenty years of scattered external hard drives (2005 to 2026) into a single clean, de-duplicated photo archive."
pillar: "lab"
status: "In Progress"
updatedDate: 2026-12-23
featured: true
repoUrl: "https://github.com/marttiah"
coverImage: "/images/nordic-workspace.jpg"
coverAlt: "Minimalist Scandinavian wooden desk overlooking Finnish winter pine forest"
tags: ["Data Hygiene", "Cloud Migration", "Build Log", "Personal Lab"]
---

## Log #01 — Why Moving 600 GB of Photos Is Never "Simple"

I like to archive stuff, mainly photos.

Recently I wanted to get rid of my personal Microsoft 365 subscription because I was only using it to back up photos from my phone, yet OneDrive was unusable for actually viewing old pictures. I also wanted to stop paying for an Office suite I no longer used.

I originally started that subscription back in 2019 when I began freelancing, thinking every real business needed access to Microsoft tools. I should have known better. I knew better. By late 2026, it had been years since I really used those tools for anything other than backups — quietly paying about 10 euros (roughly 1.25 beers in Helsinki) every month just to store photos I could barely browse.

So I decided to migrate my backups to Google, whose tools I already use professionally and personally for everything except phone photo uploads.

On paper, moving files from one cloud to another sounds trivial. Unsurprisingly, Microsoft does not offer a direct migration tool to Google, and searching in late summer 2026 turned up no clean turnkey path. The fallback sounds simple enough: download the photos to a computer, then upload them to the new cloud. In practice, three immediate bottlenecks appeared.

### 1. Downloading 600 GB Over a Home Connection

I had roughly **600 GB** of pictures backed up in OneDrive. On a 100 Mbps home internet connection, the theoretical download time is 15 to 16 hours. In practice — based on later downloads in smaller batches — a single massive browser download takes far longer, drops easily, and can be impossible to resume. Switching to faster 300 Mbps mobile internet adds its own disconnection risk, while using APIs or CLI sync clients introduces authentication, scripting, and container overhead just to keep a transfer reliable.

### 2. Local Disk Space (The 1.2 TB Unzip Trap)

Downloading a 600 GB archive and unzipping it locally means needing roughly **1.2 TB** of free disk space at once. I bought a new **2 TB external hard drive** to serve as the clean consolidation target, though drive prices are currently steep enough that this is not a trivial side cost.

Simply dumping one giant 600 GB zip file into Google Drive would miss the point: I actually want to browse my photos, and with home upload speeds much slower than download speeds, pushing 600 GB through a browser would take at least a week with constant dropout risk.

### 3. Uploading — and "The Circumstances"

The real complication turned out to be my wider archive history. Alongside the **600 GB** of photos from the last seven years in OneDrive, I also had photos and videos going all the way back to **2005** spread across **three older external hard drives** and partial cloud backups:

- **2005 to 2015:** Years where photos lived on a single computer and an early **200 GB NAS with one SATA drive** (bought around 2010 or 2011; the SATA drive is still sitting in a drawer, condition unknown after a decade).
- **Mid-2010s:** A **500 GB external drive** that eventually filled up, serving as the only copy rather than a true backup.
- **2016 to 2017:** A **1 TB external drive** purchased to hold a duplicate copy of the 500 GB archive alongside newer files.
- **2026:** A brand-new **2 TB external drive** intended to become the single clean source of truth before syncing everything cleanly to the cloud.

Even when syncing year-by-year folders into Google Drive, real-world edge cases immediately pop up — corrupted files, unsupported formats, or stubborn leftovers that refuse to back up silently:

![Google Drive folder backup showing skipped items across 2018, 2019, and 2020 photo folders](/images/kuvat-folder-backup.png)

---

## Up Next in This Build Log

- **Log #02 (In Progress):** Auditing the three legacy hard drives, untangling overlapping folders from 2005 to 2026, and running exact hash de-duplication versus perceptual duplicate matching.
- **Log #03 (Planned):** Resolving the skipped backup items (the 8 items in 2020, 20 items in 2019, and 3 items in 2018), verifying EXIF capture dates, and locking in a final 3-2-1 backup workflow.
