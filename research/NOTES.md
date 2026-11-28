# Source audit — November 28, 2026 UTC

All research, selection, data transcription, design, code, and screenshots were produced in this session. Runtime delivery is entirely static.

## Sources attempted

| Source | Session result | Use |
| --- | --- | --- |
| DealNews home | Direct HTTP 200 at 12:34:50 UTC; the rendered feed was also read. | Discovery and corroboration. Broad sale events without a complete product-price pair were not entered as product offers. |
| Brad's Deals home | Direct fetch returned HTTP 406; rendered text was accessible. | Read for discovery. No offers included in the final board. |
| Slickdeals front page | Direct fetch returned HTTP 403; rendered text included some date-inconsistent entries. | Read for discovery. Not used as final price evidence. |
| The Krazy Coupon Lady Black Friday hub | Direct HTTP 200 at 12:34:53 UTC; redirected to `/deals/black-friday-deals`. | Discovery of the current Walmart-specific roundup. |
| KCL Walmart Black Friday 2026 roundup | Direct HTTP 200, refreshed at 13:16:01 UTC, 1,613,905 bytes. | 38 structured product cards, representing 37 unique product offers after removing one Ninja duplicate. 21 retained on the public board after link review. |
| BestBlackFriday | DNS lookup failed; web reader also could not open it. | No prices used. |
| Best Buy official Black Friday 2026 event | Rendered event and linked product pages read during this session. | 26 product offers; ordinary listing check at 13:00:45 UTC, Sony XM5 recheck at 13:14:14 UTC. |
| Walmart AirPods Pro 3 product page | Product route and $149 new-condition offer read at 13:00:45 UTC. | One additional offer; same model compared with Best Buy. |
| Tom's Guide AirPods Pro 3 Black Friday article | Read in the session; names the reported $149 low. | A secondary price-history claim only. It is not an independent historical-price database. |

Primary price-source URLs:

- KCL Walmart roundup: `https://thekrazycouponlady.com/tips/store-hacks/best-walmart-black-friday`
- Best Buy event: `https://www.bestbuy.com/black-friday`
- Walmart AirPods product: `https://www.walmart.com/ip/AirPods-Pro-3/17835006350`
- Referenced history article: `https://www.tomsguide.com/audio/airpods/apples-airpods-pro-3-just-dropped-to-their-lowest-ever-price-for-black-friday-grab-them-while-you-can`

## How the record was made

KCL product-card HTML was parsed for the store, name, sale price, struck-through reference price, and percentage. The direct merchant product URL was decoded from each publisher link's `u=` query parameter; no search URL or invented product ID was substituted. The source check time is when that page was read in this session.

Best Buy entries came from individually priced event cards. Their product links were opened from the retailer's own listing. Best Buy sometimes calls the reference amount “comparable value”; the interface therefore calls it a source comparison price and does not claim it is an independently established usual selling price.

Every candidate keeps its observed source title; selected records also have the board's shorter `displayTitle`. Merchant product pages were used to clarify names such as the Vancasso ceramic dinnerware set. Percentages in the public board are calculated as `round((1 − sale / reference) × 100)`. No tax, shipping, rewards value, or financing payment is treated as a lower product price.

The candidate ledger is deduplicated by store and product URL. There are 37 KCL product candidates, 26 Best Buy candidates, and one direct Walmart candidate: 64 total. Forty-eight are marked `shortlisted`; the verification script checks each against the shipped data module.

## What could not be established

- Four KCL-sourced merchant URLs could not be independently resolved and are excluded from `app/data.js`: Walmart item IDs `20611765930`, `20211461874`, `20223107854`, and `20202900549`. Their publisher observations remain in the candidate ledger with an exclusion note.
- Some merchant endpoints block automated access or deliver different indexed/cached renderings. The KitchenAid mixer product route was successfully opened from Best Buy's event during discovery, but a later direct refetch could not be opened by the web reader. It remains linked to that observed product route, with the event as its explicit price source.
- A session check timestamp records a source observation. It does not certify the origin server's last price change or the age of a web reader's underlying crawl.
- Historical usual selling prices, every color/size, current stock, regional eligibility, and successful checkout were not established for every entry. Most offers rely on the retailer's or named publisher's stated reference price. The public verdict key states this.
- The $699.99 reference amount for the $113.99 nugget ice maker looks unusually high relative to the offer. It is deliberately flagged INFLATED and its score is heavily reduced. This is an editorial caution, not proof of historical markup.
- There is one genuine same-product comparison, spanning two stores. No additional store prices were invented to fill the compare view.

## Date clarification

The system/session date is Saturday, November 28, 2026. In the 2026 calendar, Black Friday is November 27 and Cyber Monday is November 30. The site uses the actual check date and describes this as Black Friday weekend, correcting the dates in the task brief.
