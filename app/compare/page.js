import Navbar from "@/components/Navbar";
import Store from "@/components/Store";

export const metadata = { title: "Compare prices | GrocMatch" };

export default function Compare() {
  return (
    <>
      <Navbar />
      <p className="mx-auto max-w-6xl px-4 pt-4 text-sm text-[#5d6b63]">
        Sample prices for demonstration, not live listings.
      </p>
      <Store />
    </>
  );
}
