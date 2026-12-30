import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = { title: "Favourites | GrocMatch" };

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-3xl font-extrabold">Favourites</h1>
        <p className="mt-2">This section is coming soon.</p>
        <Link href="/" className="mt-4 inline-block underline">Back to home</Link>
      </main>
    </>
  );
}
