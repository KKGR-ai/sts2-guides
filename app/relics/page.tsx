import type { Metadata } from "next";
import RelicsPageClient from "../components/RelicsPageClient";

export const metadata: Metadata = {
  title: "Relic Guide & Tier List — Best Relics Ranked",
  description:
    "Complete Slay the Spire 2 relic tier list. Every relic ranked from S to C. Includes all new STS2 relics.",
};

export default function RelicsPage() {
  return <RelicsPageClient />;
}
