import type { Metadata } from "next";
import CharactersPageClient from "../components/CharactersPageClient";

export const metadata: Metadata = {
  title: "Character Guides & Builds",
  description:
    "Complete guides for all 5 Slay the Spire 2 characters: Ironclad, Silent, Defect, Necrobinder, and Regent. Learn the best builds, archetypes, and strategies for each character.",
};

export default function CharactersPage() {
  return <CharactersPageClient />;
}
