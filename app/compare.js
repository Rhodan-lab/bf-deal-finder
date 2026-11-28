import { compareGroups, deals } from "./data.js";
import { discount } from "./finder.js";
import { escape, money, checkedTime } from "./cards.js";

const verdictText = (d) => `<span class="verdict-tag">${escape(d.verdict)}</span><small>${escape(d.evidence)}</small>`;

export function renderCompare() {
  const group = compareGroups[0];
  const matches = group.ids.map((id) => deals.find((deal) => deal.id === id)).filter(Boolean);
  const bestPrice = Math.min(...matches.map((deal) => deal.price));
  return `<section class="compare-page">
    <a class="back-link" href="#/">← Back to all price checks</a>
    <p class="eyebrow">A fair side-by-side</p>
    <h1>One product. <span>Two tills.</span></h1>
    <p class="compare-intro">Same model, same sale day: see both store prices and each source before you choose.</p>
    <div class="compare-product-head"><span class="category-mark"><span aria-hidden="true">♫</span> AUDIO</span><h2>${escape(group.title)}</h2></div>
    <div class="compare-row" role="list" aria-label="${escape(group.title)} compared across stores">
      ${matches.map((deal) => `<article class="compare-offer${deal.price === bestPrice ? " compare-winner" : ""}" role="listitem">
        <div class="compare-offer-top"><span class="store-chip store-${deal.store === "Walmart" ? "walmart" : "bestbuy"}">${escape(deal.store)}</span>${deal.price === bestPrice ? '<span class="best-price">LOWEST CHECK</span>' : ""}</div>
        <div class="compare-price">${money.format(deal.price)}</div>
        <p class="compare-was">Was <s>${money.format(deal.was)}</s><span> · ${discount(deal)}% off</span></p>
        <div class="compare-verdict">${verdictText(deal)}</div>
        <p class="compare-check">Checked ${escape(checkedTime(deal.checked))}</p>
        <div class="compare-actions"><a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">View at ${escape(deal.store)} ↗</a><a class="compare-source" href="${escape(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open price source ↗</a>${deal.historyUrl ? `<a class="compare-source" href="${escape(deal.historyUrl)}" target="_blank" rel="noopener noreferrer">History note ↗</a>` : ""}</div>
      </article>`).join("")}
    </div>
    <aside class="compare-note"><strong>A 99¢ gap, with two sources.</strong><span>Advertised prices and retailer availability may change. Check the product page before you buy.</span></aside>
  </section>`;
}
