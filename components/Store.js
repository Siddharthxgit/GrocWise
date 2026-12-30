"use client";
import { useEffect, useState } from "react";

const rupees = (n) => `₹${n}`;

function unitPrice({ qty, unit }, price) {
  if (unit === "g" || unit === "ml")
    return `${rupees(Math.round((price / qty) * 1000))} per ${unit === "g" ? "kg" : "L"}`;
  return `${rupees(Math.round(price / qty))} per ${unit === "pieces" ? "piece" : unit}`;
}

export default function Store() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("q") ?? ""
  );
  const [category, setCategory] = useState("All");
  const [basket, setBasket] = useState({});

  useEffect(() => {
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="p-6">Prices did not load. Refresh the page to try again.</p>;
  if (!data) return <p className="p-6">Loading prices…</p>;

  const { platforms, products } = data;
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const shown = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const items = products.filter((p) => basket[p.id]);
  const totals = platforms.map((pf, i) => {
    const available = items.filter((p) => p.prices[i] !== null);
    return {
      ...pf,
      missing: items.length - available.length,
      total: available.reduce((sum, p) => sum + p.prices[i] * basket[p.id], 0),
    };
  });
  const complete = totals.filter((t) => t.missing === 0).map((t) => t.total);
  const best = complete.length ? Math.min(...complete) : null;
  const mixed = items.reduce(
    (sum, p) => sum + Math.min(...p.prices.filter((x) => x !== null)) * basket[p.id], 0);

  const change = (id, by) =>
    setBasket((b) => ({ ...b, [id]: Math.max(0, (b[id] || 0) + by) }));

  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-4 lg:grid-cols-[1fr_20rem]">
      <section>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
          placeholder="Search milk, atta, shampoo…"
          className="w-full rounded-lg border-2 border-[#123c2b] bg-white px-4 py-3 text-lg"
        />
        <div className="my-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}
              className="rounded-full border border-[#123c2b] px-3 py-1 text-sm aria-pressed:bg-[#123c2b] aria-pressed:text-white">
              {c}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p>No products match. Try a shorter name or choose All.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map((p) => {
            const known = p.prices.filter((x) => x !== null);
            const low = Math.min(...known);
            const high = Math.max(...known);
            return (
              <article key={p.id} className="rounded-xl border border-[#d5ddd3] bg-white p-4">
                <h2 className="text-lg font-bold">{p.name}, {p.qty} {p.unit}</h2>
                <p className="text-sm text-[#5d6b63]">Lowest: {unitPrice(p, low)}</p>
                <ul className="my-3 space-y-1">
                  {platforms.map((pf, i) => {
                    const price = p.prices[i];
                    return (
                      <li key={pf.id} className={`relative flex justify-between rounded px-2 py-1 text-sm ${price === low ? "bg-[#ffd23f] font-bold" : ""}`}>
                        <a href={pf.url + encodeURIComponent(p.name)} target="_blank" rel="noreferrer" className="underline">
                          {pf.name}
                        </a>
                        <span>{price === null ? "Unavailable" : rupees(price)}</span>
                        {price !== null && price !== low && (
                          <span aria-hidden className="absolute bottom-0 left-2 h-0.5 bg-[#123c2b]/30" style={{ width: `${(price / high) * 90}%` }} />
                        )}
                      </li>
                    );
                  })}
                </ul>
                <button onClick={() => change(p.id, 1)} className="w-full rounded-lg bg-[#123c2b] py-2 font-semibold text-white">
                  Add to basket
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <aside id="basket" className="h-fit rounded-xl bg-[#123c2b] p-4 text-white lg:sticky lg:top-4">
        <h2 className="text-xl font-bold">Your basket</h2>
        {items.length === 0 ? (
          <p className="mt-2 text-sm">Add products to see which app costs least for all of them.</p>
        ) : (
          <>
            {items.map((p) => (
              <div key={p.id} className="mt-2 flex items-center justify-between gap-2 text-sm">
                <span>{p.name}, {p.qty} {p.unit}</span>
                <span className="flex items-center gap-2">
                  <button aria-label={`Remove one ${p.name}`} onClick={() => change(p.id, -1)} className="h-7 w-7 rounded border">−</button>
                  {basket[p.id]}
                  <button aria-label={`Add one ${p.name}`} onClick={() => change(p.id, 1)} className="h-7 w-7 rounded border">+</button>
                </span>
              </div>
            ))}
            <ul className="mt-4 space-y-1 border-t border-white/30 pt-3">
              {totals.map((t) => (
                <li key={t.id} className={`flex justify-between rounded px-2 py-1 ${t.missing === 0 && t.total === best ? "bg-[#ffd23f] font-bold text-[#17211c]" : ""}`}>
                  <span>{t.name}</span>
                  <span>{t.missing ? `${t.missing} unavailable` : rupees(t.total)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm">Buying each item where it is cheapest: {rupees(mixed)}. Delivery and other fees are not included.</p>
          </>
        )}
      </aside>
    </div>
  );
}
