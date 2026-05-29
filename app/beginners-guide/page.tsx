import type { Metadata } from "next";
import BeginnersGuideClient from "../components/BeginnersGuideClient";

export const metadata: Metadata = {
  title: "Beginner's Guide — How to Play Slay the Spire 2",
  description:
    "New to Slay the Spire 2? Complete beginner's guide covering character selection, card evaluation, path routing, and how to beat Act 1.",
};

export default function BeginnersGuidePage() {
  return <BeginnersGuideClient />;
}
