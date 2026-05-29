import type { Metadata } from "next";
import BossesPageClient from "../components/BossesPageClient";

export const metadata: Metadata = {
  title: "Boss Strategies — How to Beat Every Boss",
  description:
    "Detailed strategies for every Slay the Spire 2 boss. Attack patterns, HP thresholds, and counter strategies.",
};

export default function BossesPage() {
  return <BossesPageClient />;
}
