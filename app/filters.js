// filters.js — search, filter and sort for the deal list.
// Pure functions: given the deals and a state object, return the deals to show.

import { discountPct, moneySaved, verdictFor } from "./verdict.js";

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.minDiscount === "30" && discountPct(d) < 30) return false;
    if (state.minDiscount === "50" && discountPct(d) < 50) return false;
    if (state.verdict === "real" && verdictFor(d).cls !== "real") return false;
    if (state.verdict === "trick" && !d.trick) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "saved") list.sort((a, b) => moneySaved(b) - moneySaved(a));
  else if (sort === "pct") list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === "price-asc") list.sort((a, b) => a.sale - b.sale);
  else if (sort === "price-desc") list.sort((a, b) => b.sale - a.sale);
  return list;
}
