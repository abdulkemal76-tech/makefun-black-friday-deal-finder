// verdict.js — the truth check. Every verdict is computed from the deal's own
// numbers, never typed in by hand.
//   REAL DEAL      — a deep cut (30% or more), or a mid cut that still saves
//                    $100 or more in real money.
//   TUNGGU DULU    — a small cut (under 15%, or a mid cut saving under $100):
//                    worth waiting for Cyber Monday or a better store.
//   HARGA NAIK DULU — the deal's own evidence says its "usual price" is a list
//                    price the item rarely sells at, so the headline discount
//                    overstates the real saving.

export function moneySaved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function verdictFor(deal) {
  const saved = moneySaved(deal);
  const pct = discountPct(deal);
  if (deal.trick) {
    return {
      label: "HARGA NAIK DULU",
      cls: "trick",
      note: "Usual price looks inflated — the headline discount is bigger than the real saving.",
    };
  }
  if (pct >= 30 || (pct >= 15 && saved >= 100)) {
    return {
      label: "REAL DEAL",
      cls: "real",
      note: pct >= 30
        ? "Deep cut: " + pct + "% off list, $" + saved.toFixed(2) + " kept in your pocket."
        : "Solid cut: " + pct + "% off and $" + saved.toFixed(2) + " saved in real money.",
    };
  }
  return {
    label: "TUNGGU DULU",
    cls: "wait",
    note: "Only " + pct + "% off — a small cut. Wait for Cyber Monday or compare stores first.",
  };
}

export function formatPrice(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
