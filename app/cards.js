import { discount, dealScore } from "./finder.js";

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const checkedTime = (value) => `${value.slice(0, 10)} · ${value.slice(11, 16)} UTC`;

const glyphs = {
  Audio: "♫", TVs: "▧", Computers: "⌘", Gaming: "✳", Kitchen: "◒", Home: "⌂", Apparel: "◌",
  Kids: "✳", Holiday: "✹", Fitness: "↗", Mobile: "◈", Outdoor: "☼",
};

export function renderCard(deal) {
  const pct = discount(deal);
  return `<article class="deal-card">
    <div class="card-head">
      <span class="category-mark"><span aria-hidden="true">${glyphs[deal.category] || "✳"}</span> ${escape(deal.category)}</span>
      <span class="discount-pill">−${pct}%</span>
    </div>
    <div class="card-product">
      <span class="store-chip store-${deal.store === "Walmart" ? "walmart" : "bestbuy"}">${escape(deal.store)}</span>
      <h3>${escape(deal.title)}</h3>
    </div>
    <div class="price-row">
      <strong>${money.format(deal.price)}</strong>
      <span>was <s>${money.format(deal.was)}</s></span>
    </div>
    <div class="verdict verdict-${deal.verdict.toLowerCase().replace(" ", "-")}">
      <span class="verdict-tag">${escape(deal.verdict)}</span>
      <p>${escape(deal.evidence)}</p>
    </div>
    <div class="card-bottom">
      <time class="checked-at" datetime="${escape(deal.checked)}" title="${escape(deal.checked)}">Checked ${escape(checkedTime(deal.checked))}</time>
      <a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">View at ${escape(deal.store)} <span aria-hidden="true">↗</span></a>
    </div>
    <a class="source-link" href="${escape(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Price source: ${escape(deal.source)} ↗</a>${deal.historyUrl ? `
    <a class="history-source" href="${escape(deal.historyUrl)}" target="_blank" rel="noopener noreferrer">Price-history note: ${escape(deal.historySource)} ↗</a>` : ""}
    <span class="score-token" aria-label="Deal score ${Math.round(dealScore(deal))}">Deal score ${Math.round(dealScore(deal))}</span>
  </article>`;
}

export function emptyMessage() {
  return `<div class="empty-state"><span aria-hidden="true">⌕</span><h3>No price checks found</h3><p>Try a wider search or loosen one of the filters.</p></div>`;
}

export { escape, money, checkedTime };
