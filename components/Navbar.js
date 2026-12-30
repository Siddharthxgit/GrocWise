"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "/favourites", label: "Favourites", icon: "♡" },
  { href: "/compare#basket", label: "Basket", icon: "🧺" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

export default function Navbar() {
  const [pin, setPin] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try { setPin(localStorage.getItem("pincode") || ""); } catch {}
  }, []);

  function save(e) {
    e.preventDefault();
    const v = new FormData(e.currentTarget).get("pin").toString().trim();
    if (!/^\d{6}$/.test(v)) return;
    setPin(v);
    setEditing(false);
    try { localStorage.setItem("pincode", v); } catch {}
  }

  return (
    <nav className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#0c1210] px-4 py-3 text-white">
      <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
        <Logo /> GrocMatch
      </Link>

      {editing ? (
        <form onSubmit={save} className="flex gap-2">
          <input name="pin" inputMode="numeric" maxLength={6} defaultValue={pin} autoFocus
            aria-label="6-digit pincode" placeholder="Pincode"
            className="w-28 rounded-lg border border-white/30 bg-transparent px-3 py-1.5 text-sm" />
          <button className="rounded-lg bg-[#ffd23f] px-3 text-sm font-bold text-black">Save</button>
        </form>
      ) : (
        <button onClick={() => setEditing(true)}
          className="rounded-lg border border-white/20 px-3 py-1.5 text-sm">
          📍 {pin ? `Pincode ${pin}` : "Set your pincode"} ▾
        </button>
      )}

      <div className="ml-auto flex gap-1 sm:gap-4">
        {links.map((l) => (
          <Link key={l.label} href={l.href} className="flex items-center gap-1 rounded-lg px-2 py-1.5 hover:bg-white/10">
            <span aria-hidden>{l.icon}</span>
            <span className="hidden sm:inline">{l.label}</span>
            <span className="sr-only sm:hidden">{l.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
