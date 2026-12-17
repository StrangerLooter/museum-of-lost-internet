# 37 — Media Inventory (`museum-media-workbench`)

**Date:** 2026-12-17  
**Machine-Readable Manifests:** `museum-media-workbench/media-manifest.json` & `museum-media-workbench/media-manifest.csv`

## 1. Initial Workbench State & Collection Method
- On initial inspection, `museum-media-workbench/` did not exist in the repository.
- Per project authorization, openly licensed historical internet media (Public Domain, CC0, CC BY, CC BY-SA) were collected from Wikimedia Commons, magic-byte inspected (`FF D8 FF` JPEG, `89 50 4E 47` PNG), dimension-checked, and SHA-256 hashed.
- SVG vector sources were ingested as Commons-rendered PNGs to eliminate untrusted inline SVG script execution risks.

## 2. Inventory Summary
- **Total Assets Discovered & Inspected:** 17
- **Valid Decodable Assets (Magic-Byte Verified):** 17 (3 JPEG, 14 PNG)
- **Duplicates:** 0
- **Rejected / Corrupted:** 0
- **Approved for Public Display (`public/media/exhibits/`):** 16
- **Quarantined (`PENDING_RIGHTS_REVIEW`, not published):** 1 (`limewire-logo-gplv3.png`, `GPLv3`)

## 3. Asset Inventory Table

| Asset ID | Filename | Magic MIME | Dimensions | SHA-256 (prefix) | Status |
|---|---|---|---|---|---|
| `media-arpanet-imp-1969` | `arpanet-bbn-imp-1969.jpg` | `image/jpeg` | 800×408 | `b077f86bbfc8` | `VERIFIED` |
| `media-arpanet-chm-2007` | `arpanet-imp-chm-2007.jpg` | `image/jpeg` | 800×600 | `afff6252837a` | `VERIFIED` |
| `media-cern-nextcube` | `cern-first-web-server-nextcube.jpg` | `image/jpeg` | 800×600 | `ba17caa15228` | `VERIFIED` |
| `media-ncsa-mosaic-1993` | `ncsa-mosaic-browser-screenshot.png` | `image/png` | 772×668 | `f74dc1a1503d` | `VERIFIED` |
| `media-geocities-wordmark` | `geocities-wordmark.png` | `image/png` | 960×947 | `50247032142e` | `VERIFIED` |
| `media-yahoo-wordmark` | `yahoo-directory-wordmark.png` | `image/png` | 960×267 | `9965b47b8415` | `VERIFIED` |
| `media-friendster-mark` | `friendster-mark.png` | `image/png` | 960×960 | `3e3f597823b1` | `VERIFIED` |
| `media-myspace-wordmark` | `myspace-wordmark.png` | `image/png` | 960×251 | `5fb4f8316e37` | `VERIFIED` |
| `media-orkut-mark` | `orkut-mark.png` | `image/png` | 836×836 | `b442aab96c5c` | `VERIFIED` |
| `media-google-reader-sunset` | `google-reader-discontinuation-2013.png` | `image/png` | 457×168 | `90a4a7e6234c` | `VERIFIED` |
| `media-google-reader-icon` | `google-reader-icon.png` | `image/png` | 512×512 | `3d2bb95dc36f` | `VERIFIED` |
| `media-vine-wordmark` | `vine-wordmark.png` | `image/png` | 960×989 | `1e411d848e58` | `VERIFIED` |
| `media-livejournal-icon` | `livejournal-icon.png` | `image/png` | 960×960 | `04c6bae6c42f` | `VERIFIED` |
| `media-usenet-diagram` | `usenet-servers-clients.png` | `image/png` | 960×883 | `77f9598a806a` | `VERIFIED` |
| `media-internet-archive-mark` | `internet-archive-wordmark.png` | `image/png` | 960×933 | `715df97a79fe` | `VERIFIED` |
| `media-under-construction-icon` | `under-construction-sign.png` | `image/png` | 547×456 | `3d37b3c1946d` | `VERIFIED` |
| `media-limewire-quarantined` | `limewire-logo-gplv3.png` | `image/png` | 960×957 | `7fdec243ce3e` | `PENDING_RIGHTS_REVIEW` |
