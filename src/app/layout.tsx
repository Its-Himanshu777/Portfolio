import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";
import "@/styles/portfolio.scss";

export const metadata: Metadata = {
  title: `${portfolioData.owner.name} — ${portfolioData.owner.designation}`,
  description: portfolioData.owner.aboutDescription,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0d1224] text-white antialiased">{children}</body>
    </html>
  );
}
