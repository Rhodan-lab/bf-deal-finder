// Prices transcribed from live Black Friday publisher and retailer pages on 2026-11-28.
// A card keeps its source and product URL; the interface never fetches either at runtime.
const walmartCheckedAt = "2026-11-28T13:16:01Z";
const bestBuyCheckedAt = "2026-11-28T13:00:45Z";
const walmartSource = "The Krazy Coupon Lady — Walmart Black Friday 2026";
const walmartSourceUrl = "https://thekrazycouponlady.com/tips/store-hacks/best-walmart-black-friday";
const bestBuySource = "Best Buy — Black Friday 2026 deals";
const bestBuySourceUrl = "https://www.bestbuy.com/black-friday";

function offer(id, title, store, category, price, was, url, proof, verdict, extras = {}) {
  const bestBuy = store === "Best Buy";
  const percent = Math.round(((was - price) / was) * 100);
  return {
    id, title, store, category, price, was, url, percent,
    checked: extras.checked || (bestBuy ? bestBuyCheckedAt : walmartCheckedAt),
    source: extras.source || (bestBuy ? bestBuySource : walmartSource),
    sourceUrl: extras.sourceUrl || (bestBuy ? bestBuySourceUrl : walmartSourceUrl),
    verdict: verdict ?? (percent >= 35 ? "STRONG" : "FAIR"),
    evidence: proof ?? `${bestBuy ? "Best Buy lists" : "KCL lists"} $${price.toFixed(2)} against a $${was.toFixed(2)} comparison price.`,
    ...extras,
  };
}

export const deals = [
  // Walmart product pages are the same URLs used by the publisher's deal cards.
  offer("ninja-slushi-wm", "Ninja SLUSHi frozen drink maker, 96 oz", "Walmart", "Kitchen", 169, 319, "https://www.walmart.com/ip/18893414176"),
  offer("wrangler-jeans", "Wrangler men's regular-fit jeans", "Walmart", "Apparel", 13, 19.98, "https://www.walmart.com/ip/930319"),
  offer("tree-bookshelf", "Casacomoda six-tier tree bookshelf", "Walmart", "Home", 26.99, 57.99, "https://www.walmart.com/ip/15674118497"),
  offer("towel-warmer", "Ktaxon 20 L bucket towel warmer", "Walmart", "Home", 62.98, 93.99, "https://www.walmart.com/ip/5156836953"),
  offer("lounge-set", "Women's two-piece lounge set", "Walmart", "Apparel", 19.99, 35.18, "https://www.walmart.com/ip/18177409152"),
  offer("meteor-lights", "LED meteor-shower string lights", "Walmart", "Holiday", 18.95, 40.95, "https://www.walmart.com/ip/1674384562"),
  offer("area-rug", "Cozydesg 8 × 10-foot shag area rug", "Walmart", "Home", 44.89, 92.98, "https://www.walmart.com/ip/2034763509"),
  offer("kids-snowsuit", "One-piece insulated kids' snowsuit", "Walmart", "Kids", 32.99, 99.99, "https://www.walmart.com/ip/17300661937"),
  offer("espresso-grinder", "Espresso machine with built-in grinder", "Walmart", "Kitchen", 149.99, 369.99, "https://www.walmart.com/ip/19904252564"),
  offer("astercook-set", "Astercook 20-piece ceramic cookware set", "Walmart", "Kitchen", 54.99, 139.98, "https://www.walmart.com/ip/15688474535"),
  offer("support-pillow", "Wondertech memory-foam support pillow", "Walmart", "Home", 9, 29.99, "https://www.walmart.com/ip/20626059072"),
  offer("pop-up-tree", "Five-foot pop-up Christmas tree", "Walmart", "Holiday", 19.99, 39.99, "https://www.walmart.com/ip/1907850376"),
  offer("gaming-chair-wm", "GTRACING ergonomic gaming chair", "Walmart", "Gaming", 69.99, 179.99, "https://www.walmart.com/ip/575897870"),
  offer("automatic-bins", "Two-pack automatic trash cans", "Walmart", "Home", 25.99, 58.99, "https://www.walmart.com/ip/16695973834"),
  offer("fireplace-console", "70-inch electric-fireplace TV stand", "Walmart", "Home", 159.98, 299.99, "https://www.walmart.com/ip/11184101815"),
  offer("dinnerware-set", "Vancasso 12-piece ceramic dinnerware set", "Walmart", "Kitchen", 39.99, 95.97, "https://www.walmart.com/ip/18913071762"),
  offer("spin-scrubber", "Cordless electric spin scrubber", "Walmart", "Home", 17.89, 42.99, "https://www.walmart.com/ip/5351899822"),
  offer("crocs-lined", "Crocs Baya lined clogs", "Walmart", "Apparel", 24, 59.99, "https://www.walmart.com/ip/342045377"),
  offer("hanes-socks", "Hanes kids' ankle socks, six-pack", "Walmart", "Kids", 3.6, 6, "https://www.walmart.com/ip/18456813466"),
  offer("cookware-toolset", "KitchenAid 20-piece kitchen-tool set", "Walmart", "Kitchen", 15, 70.82, "https://www.walmart.com/ip/19700168421"),
  offer("nugget-machine", "Nugget ice maker, 35 lb/day", "Walmart", "Kitchen", 113.99, 699.99, "https://www.walmart.com/ip/20057058939", "KCL lists $113.99 versus $699.99; the unusually deep reference discount is unverified against price history.", "INFLATED"),

  // Best Buy Black Friday offers; product links were opened from the retailer's own deal listing.
  offer("airpods-pro-bestbuy", "Apple AirPods Pro 3", "Best Buy", "Audio", 149.99, 249.99, "https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F", "Best Buy's Black Friday doorbuster is $149.99 after a $100 saving.", "STRONG"),
  offer("tcl-65-s4cf", "TCL 65-inch S4CF 4K Fire TV", "Best Buy", "TVs", 229.99, 469.99, "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP"),
  offer("lenovo-chromebook", "Lenovo IdeaPad Slim 3 14-inch Chromebook", "Best Buy", "Computers", 189, 419, "https://www.bestbuy.com/product/lenovo-chromebook-ideapad-slim-3-14-2k-touchscreen-laptop-mediatek-kompanio-500-series-2026-4gb-memory-64-gb-storage-cosmic-blue/JJGH3QCJKR"),
  offer("jlab-go-pop", "JLab GO Pop ANC wireless earbuds", "Best Buy", "Audio", 14.99, 31.99, "https://www.bestbuy.com/product/jlab-go-pop-anc-true-wireless-bluetooth-earbuds-with-active-noise-cancelling-24-hour-battery-custom-eq-transparent-purple/J3GW8XZHW9/sku/6631192"),
  offer("shark-pet-stick", "Shark Cordless Pet Plus stick vacuum", "Best Buy", "Home", 199.99, 329.99, "https://www.bestbuy.com/product/shark-cordless-pet-plus-stick-vacuum-with-anti-allergen-complete-seal-powerfins-up-to-40-min-runtime-blue/JXJVXGZF86/sku/12514554"),
  offer("logitech-mx-keys", "Logitech MX Keys S wireless keyboard", "Best Buy", "Computers", 94.99, 129.99, "https://www.bestbuy.com/product/logitech-mx-keys-s-wireless-keyboard-with-palm-rest-fluid-precise-quiet-typing-programmable-keys-and-bluetooth-black/J7H7ZYLZ9V/sku/6689701"),
  offer("anker-maggo", "Anker MagGo wireless charging station", "Best Buy", "Mobile", 54.99, 99.99, "https://www.bestbuy.com/product/anker-maggo-wireless-charging-station-black/JJ858RSR86/sku/6688086"),
  offer("dualsense-gray", "Sony DualSense PS5 controller, gray camouflage", "Best Buy", "Gaming", 54.99, 74.99, "https://www.bestbuy.com/product/sony-interactive-entertainment-dualsense-wireless-controller-for-ps5-pc-mac-mobile-gray-camouflage/JXHQ37T9KF/sku/6522931"),
  offer("samsung-75-u7900", "Samsung 75-inch U7900 4K smart TV", "Best Buy", "TVs", 399.99, 599.99, "https://www.bestbuy.com/product/samsung-75-class-u7900-series-uhd-4k-smart-tizen-tv/JJGRF3V3L2/sku/6688397"),
  offer("bose-qc-green", "Bose QuietComfort wireless headphones", "Best Buy", "Audio", 169, 359, "https://www.bestbuy.com/product/bose-quietcomfort-wireless-noise-cancelling-over-the-ear-bluetooth-headphones-cypress-green/J7C5V6TLY2"),
  offer("sony-xm6", "Sony WH-1000XM6 noise-canceling headphones", "Best Buy", "Audio", 348, 458, "https://www.bestbuy.com/product/sony-wh-1000xm6-best-wireless-noise-cancelling-headphones-black/J7XSRH5RCF", "The $110 reduction is about 24% of Best Buy's stated comparison price.", "FAIR"),
  offer("skullcandy-anc2", "Skullcandy Crusher ANC 2 headphones", "Best Buy", "Audio", 119.99, 239.99, "https://www.bestbuy.com/product/skullcandy-crusher-anc-2-over-the-ear-noise-canceling-wireless-bluetooth-headphones-black/J3GTFHVCCT"),
  offer("jbl-tune-245", "JBL Tune 245NC wireless earbuds", "Best Buy", "Audio", 39.95, 109.95, "https://www.bestbuy.com/product/jbl-tune-245nc-true-wireless-noise-cancelling-earbuds-black/J7LXFW3Y2V"),
  offer("bose-qc-gen2", "Bose QuietComfort headphones, 2nd gen", "Best Buy", "Audio", 199, 359, "https://www.bestbuy.com/product/bose-quietcomfort-headphones-2nd-gen-wireless-over-ear-active-noise-cancelling-immersive-audio-usb-c-charging-hazelnut-taupe/J7C5V6W9X4"),
  offer("samsung-buds3pro", "Samsung Galaxy Buds3 Pro", "Best Buy", "Audio", 139.99, 249.99, "https://www.bestbuy.com/product/samsung-galaxy-buds3-pro-wireless-earbud-headphones-silver/J3ZYG2KRJL"),
  offer("shokz-openrun", "Shokz OpenRun Pro bone-conduction headphones", "Best Buy", "Fitness", 89.99, 159.99, "https://www.bestbuy.com/product/shokz-openrun-pro-premium-bone-conduction-open-ear-sport-headphones-black/J3R8WS6QXY"),
  offer("bose-qc-ultra-buds", "Bose QuietComfort Ultra earbuds, 2nd gen", "Best Buy", "Audio", 229, 299, "https://www.bestbuy.com/product/bose-quietcomfort-ultra-earbuds-2nd-gen-true-wireless-noise-cancelling-in-ear-earbuds-with-immersive-audio-black/J7C5V6WCKZ", "Best Buy lists this as 23% off its comparison price, below the 35% strong-deal cutoff.", "FAIR"),
  offer("skullcandy-evo", "Skullcandy Crusher Evo wireless headphones", "Best Buy", "Audio", 89.99, 209.99, "https://www.bestbuy.com/product/skullcandy-crusher-evo-over-the-ear-wireless-headphones-matte-black/J3GWL576GQ/sku/6580350"),
  offer("logitech-superlight", "Logitech PRO X SUPERLIGHT gaming mouse", "Best Buy", "Gaming", 64.99, 139.99, "https://www.bestbuy.com/product/logitech-pro-x-superlight-lightweight-wireless-optical-gaming-mouse-with-hero-25k-sensor-wireless-black/J7H7ZY3CZT/sku/6440334"),
  offer("anker-solix-c1000", "Anker SOLIX C1000X Gen 2 power station", "Best Buy", "Outdoor", 469, 999.99, "https://www.bestbuy.com/product/anker-solix-c1000x-gen2-portable-power-station-peak-3000w-battery-solar-generator-for-outdoor-camping-power-outages-1024-wh-capacity-dark-gray/JJ858RLLVK/sku/11944215"),
  offer("samsung-odyssey-g9", "Samsung Odyssey OLED G9 49-inch monitor", "Best Buy", "Computers", 749.99, 1299.99, "https://www.bestbuy.com/product/samsung-49-odyssey-oled-g9-g91sd-dual-qhd-144hz-0-03ms-g-sync-compatible-curved-gaming-monitor-silver/J3ZYG245VW/sku/6685411"),
  offer("kitchenaid-mixer", "KitchenAid 5.5-quart bowl-lift stand mixer", "Best Buy", "Kitchen", 299.99, 499.99, "https://www.bestbuy.com/product/kitchenaid-5-5-quart-bowl-lift-stand-mixer-empire-red/J3KHVGJX9H/sku/12718631"),
  offer("airpods-4-anc", "Apple AirPods 4 with active noise cancellation", "Best Buy", "Audio", 157, 198.76, "https://www.bestbuy.com/product/apple-airpods-4-with-active-noise-cancellation-white/JJGCQ832YX", "Best Buy shows about 21% below its stated comparison price; price-history low not established.", "FAIR"),
  offer("sonos-era-100-pair", "Sonos Era 100 SL speakers, two-pack", "Best Buy", "Audio", 289, 379, "https://www.bestbuy.com/product/sonos-era-100-sl-wifi-and-bluetooth-wireless-all-in-one-speaker-pair-white/J39H378SKW/sku/6691914", "Best Buy lists the pair at $289 versus a $379 comparison value (24% off).", "FAIR"),
  offer("hp-omnibook-5", "HP OmniBook 5 14-inch OLED laptop", "Best Buy", "Computers", 449.99, 799.99, "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110", "Best Buy's doorbuster lists $449.99, a $350 reduction from its $799.99 comparison value.", "STRONG"),
  offer("sony-xm5", "Sony WH-1000XM5 noise-canceling headphones", "Best Buy", "Audio", 169.99, 398, "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727", "Best Buy's doorbuster lists $169.99 and a $398 comparable value.", "STRONG", { checked: "2026-11-28T13:14:14Z" }),
];

export const compareGroups = [
  { title: "Apple AirPods Pro 3", ids: ["airpods-pro-bestbuy", "airpods-pro-walmart"] },
];

// The Walmart offer is included as an additional retailer row for the same product.
deals.push(offer("airpods-pro-walmart", "Apple AirPods Pro 3", "Walmart", "Audio", 149, 249, "https://www.walmart.com/ip/AirPods-Pro-3/17835006350", "Matches the $149 low reported by Tom's Guide; Walmart's product page lists the same new model at $149.", "NEW LOW", { checked: "2026-11-28T13:00:45Z", source: "Walmart — Apple AirPods Pro 3 product listing", sourceUrl: "https://www.walmart.com/ip/AirPods-Pro-3/17835006350", historySource: "Tom's Guide — AirPods Pro 3 Black Friday price", historyUrl: "https://www.tomsguide.com/audio/airpods/apples-airpods-pro-3-just-dropped-to-their-lowest-ever-price-for-black-friday-grab-them-while-you-can" }));
