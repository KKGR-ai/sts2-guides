import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "STS2 Guides — Slay the Spire 2 Wiki, Tier Lists & Strategy",
    template: "%s | STS2 Guides",
  },
  description:
    "The best Slay the Spire 2 guide site. Character builds, card tier lists, relic rankings, boss strategies, and beginner guides. Updated for STS2 Early Access 2026.",
  keywords: [
    "Slay the Spire 2",
    "STS2",
    "guide",
    "tier list",
    "cards",
    "relics",
    "boss strategies",
    "character builds",
    "Ironclad",
    "Silent",
    "Defect",
    "Necrobinder",
    "Regent",
    "walkthrough",
    "wiki",
  ],
  openGraph: {
    title: "STS2 Guides — Slay the Spire 2 Wiki & Strategy",
    description:
      "Character builds, card tier lists, relic rankings, boss strategies, and beginner guides for Slay the Spire 2.",
    type: "website",
    siteName: "STS2 Guides",
  },
  twitter: {
    card: "summary_large_image",
    title: "STS2 Guides — Slay the Spire 2 Wiki & Strategy",
    description:
      "Character builds, card tier lists, relic rankings, boss strategies, and beginner guides for Slay the Spire 2.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d1117] text-gray-100">
        <LocaleProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
