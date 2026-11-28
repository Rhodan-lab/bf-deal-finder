# Good Friday — Black Friday Deal Finder

A static, dependency-free price board authored for the `black-friday-deal-finder-01` bounty. The entry ships **48 sourced offers**, selected from **64 unique candidates** checked during this session on **November 28, 2026 UTC**. No starter deals are carried forward as evidence.

## Run

Requires Node 22. No install or build step.

```sh
node serve.ts
```

Open `http://localhost:8080/`. Use product search, category, retailer, minimum percentage off, and the three sort orders. Filter state is encoded in the hash URL. The compare link opens the same new Apple AirPods Pro 3 at Walmart and Best Buy.

## What ships

- `app/index.html`: document shell, local assets, restrictive network policy.
- `app/data.js`: the checked offer records and comparison group.
- `app/finder.js`: filtering, discount calculation, and verdict-weighted ranking.
- `app/cards.js`: escaped deal-card markup, source links, and UTC check times.
- `app/compare.js`: the two-store comparison with both source links.
- `app/main.js`: board composition, routes, and controls.
- `app/style.css`: the original design, responsive layout, and phone controls.

The browser makes no external asset or data requests. Only clicking a retailer, source, or price-history anchor leaves the static app. The `was` amount is the comparison price read in a source, not a claim about a proven long-term average selling price. The verdict key in the board explains both that limitation and the score weights.

## Inventory

| Store | Offers |
| --- | ---: |
| Best Buy | 26 |
| Walmart | 22 |
| **Total** | **48** |

| Category | Offers |
| --- | ---: |
| Audio | 14 |
| Home | 8 |
| Kitchen | 7 |
| Computers | 4 |
| Apparel | 3 |
| Gaming | 3 |
| Holiday | 2 |
| Kids | 2 |
| TVs | 2 |
| Fitness | 1 |
| Mobile | 1 |
| Outdoor | 1 |

Verdicts: 38 STRONG, 8 FAIR, 1 NEW LOW, and 1 INFLATED. The NEW LOW is a match to a linked reported low, not a guarantee that no lower price exists. The INFLATED verdict is a caution about the unusually high advertised reference price, not a demonstrated historical price manipulation.

## Session evidence

`research/candidates.json` preserves all 64 unique candidate offers, their observed names, prices, source links, merchant links, check timestamps, and selection decisions. The final board uses 21 offers from The Krazy Coupon Lady's Walmart roundup, 26 from Best Buy's own Black Friday event, and one directly checked Walmart AirPods listing.

The original extraction contained 65 rows; one duplicate Ninja SLUSHi listing was removed. Four additional publisher offers were excluded because their merchant URLs could not be independently resolved: cozy boots, Wonder Nation underwear, KPop socks, and holiday pajamas. All remaining source records were read during this session. See `research/NOTES.md` for source access and verification limits.

The brief's weekday is off by one day: **November 28, 2026 is Saturday**. Black Friday was Friday, November 27; Cyber Monday is Monday, November 30. The app correctly presents a November 28 Black Friday **weekend** snapshot.

## Captures and verification

The included screenshot scripts require an installed Google Chrome (`CHROME_BIN` can select another executable). They start `node serve.ts`, use the Chrome DevTools protocol, and save native JPEG screenshots without image post-processing. All development outputs stay under the ignored `.qa/` directory.

```sh
node scripts/capture.mjs
node scripts/verify.mjs
```

| Screenshot | Viewport | Bytes |
| --- | --- | ---: |
| `1-deals.jpg` | 1280 × 1220 | 148,358 |
| `2-filtered.jpg` | 1280 × 950 | 108,819 |
| `3-phone.jpg` | 390 × 844 | 51,606 |
| `4-compare.jpg` | 1280 × 950 | 63,673 |

`shots.json` contains the exact routes and viewports. Each image is below 256 KiB; every long side is at most 1280 pixels and every short side is at least 360 pixels. The cover was captured twice and its JPEG bytes matched exactly.

The checks exercise search, category/store/discount combinations, score/price/check-time sorts, empty results, the board jump, the two-store comparison, and desktop/tablet/phone overflow. They also assert 44-pixel phone input/select/store-button targets, zero console errors, zero failed local requests, and zero external runtime requests.

## Load and hand-in

The kit's own dossier measurement is:

```text
Totals: first load 7 files, 15395 bytes gzip-9 (45282 raw); later by import() 0 files, 0 bytes gzip-9; whole app 7 files, 45282 bytes
```

That is about **15.0 KiB gzipped** for the complete first load. This is a measured byte total, not a predicted judge score; a numeric scoring rubric was not supplied.

`main.ts`, `serve.ts`, the MIT `LICENSE`, and `vendor/makefun-frontend.ts` retain the starter's flow. A local hand-in can be inspected with:

```sh
MAKEFUN_OUTPUT_DIR=.qa/entry node main.ts
```

The verification script runs the actual `main.ts` twice in separate local output folders and compares the complete `dossier.json` bytes. Both runs must match. It also uses the kit's native app and screenshot caps. `research/verification.json` holds the measured report. No make.fun CLI or push is used.
