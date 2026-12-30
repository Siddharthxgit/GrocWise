import Link from "next/link";
import Navbar from "@/components/Navbar";
import { deliveryTimes, trending, brands } from "@/lib/landing";

export default function Home() {
  const live = deliveryTimes.filter((d) => d.eta !== "N/A").length;
  return (
    <div className="min-h-screen bg-[#0c1210] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-16">
        <section className="py-12 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Compare smarter. Save on every basket.</h1>
          <form action="/compare" className="mx-auto mt-8 max-w-2xl">
            <input name="q" type="search" aria-label="Search products"
              placeholder="Search to compare prices, availability"
              className="w-full rounded-xl border border-white/20 bg-[#17201b] px-5 py-4 text-lg placeholder:text-white/50" />
          </form>
        </section>

        <section>
          <h2 className="text-lg font-bold">Delivering on {live} platforms</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {deliveryTimes.map((d) => (
              <li key={d.name} className="rounded-xl bg-[#17201b] px-3 py-2 text-center text-sm">
                <span className="block font-bold" style={{ color: d.color }}>{d.name}</span>
                <span className={d.eta === "N/A" ? "text-white/50" : ""}>{d.eta}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-white/60">Sample delivery times for demonstration.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold">Trending items</h2>
          <ul className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {trending.map(([name, emoji]) => (
              <li key={name} className="shrink-0">
                <Link href={`/compare?q=${encodeURIComponent(name)}`} className="block w-24 text-center">
                  <span className="flex h-24 items-center justify-center rounded-2xl bg-[#17201b] text-5xl">{emoji}</span>
                  <span className="mt-1 block text-sm">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Popular brands</h2>
          <ul className="mt-3 flex gap-4 overflow-x-auto pb-2">
            {brands.map((b) => (
              <li key={b} className="shrink-0">
                <Link href={`/compare?q=${encodeURIComponent(b)}`} className="block w-24 text-center">
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl font-extrabold text-[#123c2b]">{b[0]}</span>
                  <span className="mt-1 block text-sm">{b}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
