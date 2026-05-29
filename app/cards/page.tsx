import type { Metadata } from "next";
import CardsPageClient from "../components/CardsPageClient";

export const metadata: Metadata = {
  title: "Card Tier List — Best Cards Ranked S to C",
  description:
    "Complete Slay the Spire 2 card tier list. Every card ranked from S-tier (must-pick) to C-tier (skip). Updated for STS2 Early Access.",
};

export default function CardsPage() {
  return <CardsPageClient />;
}
