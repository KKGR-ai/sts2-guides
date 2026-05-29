'use client';

import Link from "next/link";
import { useT } from "@/lib/i18n/LocaleContext";
import { characters } from "@/lib/gameData";
import ArticleCard from "./ArticleCard";
import AdSlot from "./AdSlot";

export default function HomePageClient() {
  const t = useT();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#161b22] to-[#0d1117] border-b border-[#21262d]">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            {t.home.heroTitle}{" "}
            <span className="text-[#f0883e]">{t.home.heroSubtitle}</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            {t.home.heroDesc}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/beginners-guide"
              className="px-6 py-3 bg-[#f0883e] text-[#0d1117] font-bold rounded-lg hover:bg-[#f0995a] transition-colors"
            >
              {t.home.startHere}
            </Link>
            <Link
              href="/characters"
              className="px-6 py-3 bg-[#21262d] text-white font-semibold rounded-lg hover:bg-[#30363d] transition-colors"
            >
              {t.home.characterBuilds}
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <span>{t.home.stats.characters}</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>{t.home.stats.cards}</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>{t.home.stats.relics}</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>{t.home.stats.bosses}</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>{t.home.stats.updated}</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <AdSlot className="h-24 sm:h-[90px]" />
      </div>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-white mb-6">
          {t.home.characterGuidesTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((char) => (
            <ArticleCard
              key={char.slug}
              href={`/characters/${char.slug}`}
              title={`${char.name} Guide`}
              description={char.description.slice(0, 120) + "..."}
              tag={`${t.common.difficulty}: ${char.difficulty}`}
              tagColor={
                char.difficulty === "Easy"
                  ? "bg-[#3fb950]/15 text-[#3fb950]"
                  : char.difficulty === "Hard"
                  ? "bg-[#f85149]/15 text-[#f85149]"
                  : "bg-[#d29922]/15 text-[#d29922]"
              }
            />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mb-6">
          {t.home.essentialGuidesTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ArticleCard href="/beginners-guide" title={t.home.beginnerCard.title} description={t.home.beginnerCard.desc} tag={t.home.beginnerCard.tag} tagColor="bg-[#3fb950]/15 text-[#3fb950]" />
          <ArticleCard href="/cards" title={t.home.cardsCard.title} description={t.home.cardsCard.desc} tag={t.home.cardsCard.tag} />
          <ArticleCard href="/relics" title={t.home.relicsCard.title} description={t.home.relicsCard.desc} tag={t.home.relicsCard.tag} />
          <ArticleCard href="/bosses" title={t.home.bossesCard.title} description={t.home.bossesCard.desc} tag={t.home.bossesCard.tag} tagColor="bg-[#f85149]/15 text-[#f85149]" />
          <ArticleCard href="/characters" title={t.home.comparisonCard.title} description={t.home.comparisonCard.desc} tag={t.home.comparisonCard.tag} tagColor="bg-[#a371f7]/15 text-[#a371f7]" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <AdSlot className="h-24 sm:h-[90px]" />
      </div>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-white mb-6">{t.home.whatsNewTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { tag: "4-Player Co-op", tagColor: "bg-[#a371f7]/15 text-[#a371f7]", ...t.home.multiplayer },
            { tag: "2 New Characters", tagColor: "bg-[#3fb950]/15 text-[#3fb950]", ...t.home.newChars },
            { tag: "New Mechanics", tagColor: "bg-[#d29922]/15 text-[#d29922]", ...t.home.newMechanics },
            { tag: "Early Access", tagColor: "bg-[#f0883e]/15 text-[#f0883e]", ...t.home.newCards },
          ].map((item) => (
            <div key={item.title} className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
              <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-3 ${item.tagColor}`}>
                {item.tag}
              </span>
              <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
