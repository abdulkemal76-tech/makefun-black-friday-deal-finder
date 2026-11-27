// render.js — turns deals into HTML: cards, the price-trick radar and the
// summary strip. No network calls; everything renders from the local data.

import { CHECKED_STAMP, DEALS } from "./deals.js";
import { discountPct, formatPrice, moneySaved, verdictFor } from "./verdict.js";

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function dealCard(deal) {
  const v = verdictFor(deal);
  const pct = discountPct(deal);
  const saved = moneySaved(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="cat">' + esc(deal.category) + '</span>' +
    '<span class="badge ' + v.cls + '">' + v.label + '</span></div>' +
    '<h3>' + esc(deal.name) + '</h3>' +
    '<p class="store">' + esc(deal.store) + '</p>' +
    '<p class="prices"><span class="sale">' + formatPrice(deal.sale) + '</span>' +
    '<span class="usual"><s>' + formatPrice(deal.usual) + '</s></span></p>' +
    '<p class="save-line"><strong>' + pct + '% off</strong> &middot; save ' + formatPrice(saved) + '</p>' +
    '<p class="evidence">' + esc(deal.evidence) + '</p>' +
    '<p class="meta">Checked ' + CHECKED_STAMP + '<br>Source: ' + esc(deal.source) + '</p>' +
    '<a class="buy" href="' + deal.link + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' &rarr;</a>' +
    "</article>"
  );
}

export function renderDeals(list, el) {
  el.innerHTML = list.length
    ? list.map(dealCard).join("")
    : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount bar.</p>';
}

export function renderRadar(el) {
  const tricks = DEALS.filter((d) => d.trick);
  el.innerHTML = tricks
    .map((d) => {
      const pct = discountPct(d);
      return (
        '<div class="radar-row"><span class="radar-pct">' + pct + '% "off"</span>' +
        '<div><strong>' + esc(d.name) + '</strong> &middot; ' + esc(d.store) + ' &middot; ' +
        formatPrice(d.sale) + ' (listed as ' + formatPrice(d.usual) + ')<br>' +
        '<span class="radar-why">' + esc(d.evidence) + '</span></div></div>'
      );
    })
    .join("");
}

export function renderStats(el) {
  const totalSaved = DEALS.reduce((s, d) => s + moneySaved(d), 0);
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const real = DEALS.filter((d) => verdictFor(d).cls === "real").length;
  const tricks = DEALS.filter((d) => d.trick).length;
  el.innerHTML =
    '<div class="stat"><strong>' + DEALS.length + '</strong><span>deals checked</span></div>' +
    '<div class="stat"><strong>' + stores + '</strong><span>stores</span></div>' +
    '<div class="stat"><strong>' + formatPrice(totalSaved) + '</strong><span>total savings if you bought them all</span></div>' +
    '<div class="stat"><strong>' + real + '</strong><span>real deals</span></div>' +
    '<div class="stat"><strong>' + tricks + '</strong><span>price tricks caught</span></div>';
}
