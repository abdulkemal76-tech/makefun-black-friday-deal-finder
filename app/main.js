// main.js — boots the finder: fills the filter dropdowns, renders the stats,
// the radar and the deal grid, and re-renders live as the shopper types,
// filters or re-sorts.

import { CHECKED_STAMP, DEALS } from "./deals.js";
import { applyFilters, sortDeals, uniqueValues } from "./filters.js";
import { renderDeals, renderRadar, renderStats } from "./render.js";

const state = { query: "", category: "all", store: "all", minDiscount: "any", verdict: "all", sort: "saved" };

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("min-discount");
const verdictEl = document.getElementById("verdict");
const sortEl = document.getElementById("sort");

function fillOptions(el, values, allLabel) {
  values.forEach((v) => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v;
    el.appendChild(o);
  });
  el.firstChild.textContent = allLabel;
}

fillOptions(categoryEl, uniqueValues(DEALS, "category"), "All categories");
fillOptions(storeEl, uniqueValues(DEALS, "store"), "All stores");

renderStats(document.getElementById("stats"));
renderRadar(document.getElementById("radar-list"));
document.getElementById("checked-stamp").textContent = "All prices re-checked " + CHECKED_STAMP + ".";

function refresh() {
  const filtered = applyFilters(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  renderDeals(sorted, grid);
  countEl.textContent =
    "Showing " + sorted.length + " of " + DEALS.length + " deals" +
    (state.sort === "saved" ? " — best money saved first" : "");
}

searchEl.addEventListener("input", () => { state.query = searchEl.value; refresh(); });
categoryEl.addEventListener("change", () => { state.category = categoryEl.value; refresh(); });
storeEl.addEventListener("change", () => { state.store = storeEl.value; refresh(); });
discountEl.addEventListener("change", () => { state.minDiscount = discountEl.value; refresh(); });
verdictEl.addEventListener("change", () => { state.verdict = verdictEl.value; refresh(); });
sortEl.addEventListener("change", () => { state.sort = sortEl.value; refresh(); });

refresh();
