import { deals } from "./data.js";
import { filterDeals, uniqueValues } from "./finder.js";
import { renderCard, emptyMessage, escape } from "./cards.js";
import { renderCompare } from "./compare.js";

const app = document.getElementById("app");
const route = () => location.hash || "#/";
const hashQuery = () => {
  const query = route().split("?").slice(1).join("?");
  return new URLSearchParams(query);
};

function offerBoard() {
  const params = hashQuery();
  const chosen = {
    query: params.get("q") || "",
    category: params.get("category") || "",
    store: params.get("store") || "",
    minimum: params.get("min") || "0",
    sort: params.get("sort") || "best",
  };
  const shown = filterDeals(deals, chosen);
  const categories = uniqueValues(deals, "category");
  const stores = uniqueValues(deals, "store");
  const cards = shown.length ? shown.map(renderCard).join("") : emptyMessage();
  const filters = `<section class="filter-panel" aria-label="Find and sort deals">
    <label class="search-box"><span class="visually-hidden">Search products</span><span class="search-icon" aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Search the price board" value="${escape(chosen.query)}"></label>
    <label class="select-control"><span>CATEGORY</span><select id="category"><option value="">Every category</option>${categories.map((c) => `<option value="${escape(c)}"${chosen.category === c ? " selected" : ""}>${escape(c)}</option>`).join("")}</select></label>
    <label class="select-control"><span>STORE</span><select id="store"><option value="">All stores</option>${stores.map((s) => `<option value="${escape(s)}"${chosen.store === s ? " selected" : ""}>${escape(s)}</option>`).join("")}</select></label>
    <label class="select-control filter-min"><span>MINIMUM OFF</span><select id="minimum"><option value="0"${chosen.minimum === "0" ? " selected" : ""}>Any saving</option><option value="20"${chosen.minimum === "20" ? " selected" : ""}>20% or more</option><option value="35"${chosen.minimum === "35" ? " selected" : ""}>35% or more</option><option value="50"${chosen.minimum === "50" ? " selected" : ""}>50% or more</option></select></label>
    <label class="select-control sort-control"><span>SORT BY</span><select id="sort"><option value="best"${chosen.sort === "best" ? " selected" : ""}>Best deal score</option><option value="price"${chosen.sort === "price" ? " selected" : ""}>Price: low to high</option><option value="newest"${chosen.sort === "newest" ? " selected" : ""}>Most recent check</option></select></label>
  </section>`;

  return `<section class="hero">
    <div class="hero-copy"><p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span> November 28, 2026 <span class="hero-date-divider">/</span> weekend price notes</p>
      <h1>Spend less.<br><span>See the receipt.</span></h1>
      <p class="hero-deck">A second look at the season's sharpest prices. Every pick comes with a source, a timestamp and an honest verdict.</p>
      <a class="hero-link" href="#board">Browse the price board <span aria-hidden="true">↓</span></a>
    </div>
    <div class="hero-sticker" aria-label="Price checked today"><span class="sticker-spark" aria-hidden="true">✳</span><span class="sticker-top">THE GOOD</span><strong>PRICE<br>CHECK</strong><span class="sticker-bottom">NOV 28 · USA</span></div>
    <div class="hero-stats"><div><strong>${deals.length}</strong><span>REAL PRICE CHECKS</span></div><div><strong>${stores.length}</strong><span>RETAILERS</span></div><div><strong>01</strong><span>USEFUL COMPARE</span></div></div>
  </section>
  <section id="board" class="board-wrap">
    <div class="board-heading"><div><p class="eyebrow">Black Friday Deal Finder</p><h2>The price board<span class="heading-period">.</span></h2></div><a class="compare-banner" href="#/compare"><span class="compare-icon" aria-hidden="true">↔</span><span><strong>Compare before you buy</strong><small>AirPods Pro 3 · 2 stores</small></span><span class="compare-arrow" aria-hidden="true">↗</span></a></div>
    ${filters}
    <div class="results-line"><span role="status" aria-live="polite" aria-atomic="true"><strong id="result-count">${shown.length}</strong> <span>of ${deals.length} price checks</span></span><span class="live-label"><i aria-hidden="true"></i> PRICE SOURCE IN EVERY CARD</span></div>
    <div class="deal-grid" id="deal-grid">${cards}</div>
  </section>
  <section class="editor-note"><span class="note-mark" aria-hidden="true">✓</span><div><p><strong>A note on the strikethrough prices.</strong> The “was” figure is the publisher or store comparison price. Prices exclude tax and any shipping. A discount label alone doesn't prove the item's price history, so this board keeps its evidence attached.</p><details class="verdict-key"><summary>How the verdicts and scores work</summary><p><strong>NEW LOW</strong> matches or beats the lowest price evidenced in the linked history note; it is not a guarantee of an all-time low. <strong>STRONG</strong> is at least 35% off a stated retailer or publisher reference price. <strong>FAIR</strong> is a smaller advertised reduction. <strong>INFLATED</strong> flags a reference price that looks unusually high; treat the percentage with caution.</p><p>Best deal score = the rounded discount × a verdict weight: NEW LOW 1.35, STRONG 1.12, FAIR 0.82, INFLATED 0.28. The board is a fixed November 28 snapshot. Publisher checks do not establish checkout availability, every size or color, or a historical usual selling price.</p></details></div></section>`;
}

function draw() {
  window.__shotReady = false;
  const onCompare = route().slice(1).split("?")[0] === "/compare";
  document.title = onCompare ? "Compare AirPods Pro 3 | Good Friday" : "Good Friday — Black Friday Deal Finder";
  app.innerHTML = onCompare ? renderCompare() : offerBoard();
  if (!onCompare) {
    app.querySelector(".hero-link").addEventListener("click", (event) => {
      event.preventDefault();
      app.querySelector("#board").scrollIntoView({ block: "start" });
    });
    const sync = () => {
      const query = new URLSearchParams();
      const values = { q: app.querySelector("#search").value, category: app.querySelector("#category").value, store: app.querySelector("#store").value, min: app.querySelector("#minimum").value, sort: app.querySelector("#sort").value };
      Object.entries(values).forEach(([key, value]) => { if (value && !(key === "min" && value === "0")) query.set(key, value); });
      const nextHash = `#/${query.size ? `?${query}` : ""}`;
      if (nextHash !== route()) history.replaceState(null, "", nextHash);
      const shown = filterDeals(deals, { query: values.q, category: values.category, store: values.store, minimum: values.min, sort: values.sort });
      app.querySelector("#result-count").textContent = shown.length;
      app.querySelector("#deal-grid").innerHTML = shown.length ? shown.map(renderCard).join("") : emptyMessage();
    };
    app.querySelectorAll("#category, #store, #minimum, #sort").forEach((control) => control.addEventListener("change", sync));
    app.querySelector("#search").addEventListener("input", sync);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", draw);
draw();
