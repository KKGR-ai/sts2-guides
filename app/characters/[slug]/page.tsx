import type { Metadata } from "next";
import { characters } from "@/lib/gameData";
import { notFound } from "next/navigation";
import CharacterDetailClient from "@/app/components/CharacterDetailClient";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const char = characters.find((c) => c.slug === slug);
  if (!char) return { title: "Not Found" };

  return {
    title: `${char.name} Guide — Best Builds & Strategies`,
    description: char.description,
    openGraph: {
      title: `${char.name} Guide — STS2 Best Builds`,
      description: char.description.slice(0, 160) + "...",
    },
  };
}

export default async function CharacterPage({ params }: Props) {
  const { slug } = await params;
  const char = characters.find((c) => c.slug === slug);
  if (!char) notFound();
  return <CharacterDetailClient slug={slug} />;
}
