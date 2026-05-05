import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DomainShield – Search Domains Privately",
  description: "Anonymous domain search that prevents registrars from seeing and squatting on domains you're researching."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fec59ea4-e630-4b8e-aa6d-3f1339afceaf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
