import Store from "@/components/Store";

export default function Home() {
  return (
    <main>
      <header className="bg-[#123c2b] px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xl font-bold text-[#ffd23f]">ClickCompare</p>
          <h1 className="mt-2 max-w-xl text-4xl font-extrabold">Check five apps before you order</h1>
          <p className="mt-2">These are sample prices for demonstration, not live listings.</p>
        </div>
      </header>
      <Store />
    </main>
  );
}
