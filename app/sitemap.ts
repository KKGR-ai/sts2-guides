import type { MetadataRoute } from "next";
import { characters, bosses } from "@/lib/gameData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sts2guides.com";

  const staticPages = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/beginners-guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/characters`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/cards`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/relics`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/bosses`, changeFrequency: "weekly", priority: 0.8 },
  ] as const;

  const characterPages = characters.map((c) => ({
    url: `${baseUrl}/characters/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...characterPages];
}
