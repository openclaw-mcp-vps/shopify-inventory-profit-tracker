import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Profit Tracker — Real Margins Per Product",
  description: "Track true profit margins per Shopify product including shipping, fees, returns, and storage costs. Built for store owners with 50+ products."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7d781228-8cd7-4c4c-93d9-68e1bd054234"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
