import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata = {
  title: "GrocMatch: Compare smarter. Save on every basket.",
  description: "Compare grocery prices across Blinkit, Zepto, Instamart and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={font.className}>{children}</body>
    </html>
  );
}
