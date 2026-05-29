'use client';

import Link from "next/link";
import { useT } from "@/lib/i18n/LocaleContext";
import { characters, cards } from "@/lib/gameData";
import type { Character } from "@/lib/gameData";
import AdSlot from "./AdSlot";

export default function CharacterDetailClient({ slug }: { slug: string }) {
  const t = useT();
  const char = characters.find((c) => c.slug === slug);
  if (!char) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-white text-xl">Character not found</p>
      </div>
    );
  }

  const charCards = cards.filter((c) => c.character === char.name);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/characters" className="hover:text-[#f0883e] transition-colors">
          {t.common.breadcrumb.characters}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">{char.name}</span>
      </nav>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {char.name} Guide
          </h1>
          <span
            className={`px-2 py-1 rounded text-xs font-bold ${
              char.difficulty === "Easy"
                ? "bg-[#3fb950]/20 text-[#3fb950]"
                : char.difficulty === "Hard"
                ? "bg-[#f85149]/20 text-[#f85149]"
                : "bg-[#d29922]/20 text-[#d29922]"
            }`}
          >
            {char.difficulty}
          </span>
        </div>
        <p className="text-[#f0883e] text-lg font-medium">{char.title}</p>
      </div>

      <p className="text-gray-300 text-lg leading-relaxed mb-8">{char.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{t.characters.startingRelic}</p>
          <p className="text-white font-semibold">{char.startingRelic}</p>
        </div>
        <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{t.characters.startingDeck}</p>
          <p className="text-white font-semibold">{char.startingDeck.join(", ")}</p>
        </div>
      </div>

      <AdSlot className="h-24 mb-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-5">
          <h2 className="text-[#3fb950] font-bold text-lg mb-3">{t.common.strengths}</h2>
          <ul className="space-y-2">
            {char.strengths.map((s, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <span className="text-[#3fb950] shrink-0">+</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-5">
          <h2 className="text-[#f85149] font-bold text-lg mb-3">{t.common.weaknesses}</h2>
          <ul className="space-y-2">
            {char.weaknesses.map((w, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <span className="text-[#f85149] shrink-0">-</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6 mb-10">
        <h2 className="text-white font-bold text-lg mb-4">{t.common.proTips}</h2>
        <ol className="space-y-3">
          {char.tips.map((tip, i) => (
            <li key={i} className="text-gray-300 text-sm flex gap-3">
              <span className="text-[#f0883e] font-bold shrink-0">{i + 1}.</span>
              {tip}
            </li>
          ))}
        </ol>
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">{t.common.bestBuilds}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {char.archetypes.map((a) => (
          <div key={a.name} className="bg-[#161b22] border border-[#21262d] rounded-lg p-5">
            <h3 className="text-white font-semibold mb-2">{a.name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{a.description}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">{t.characters.keyCards} ({charCards.length})</h2>
      <div className="overflow-x-auto mb-10">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t.cards.tableHeaders.card}</th>
              <th>{t.cards.tableHeaders.type}</th>
              <th>{t.cards.tableHeaders.cost}</th>
              <th>{t.cards.tableHeaders.tier}</th>
              <th>{t.cards.tableHeaders.notes}</th>
            </tr>
          </thead>
          <tbody>
            {charCards.map((card) => (
              <tr key={card.name}>
                <td className="text-white font-medium">{card.name}</td>
                <td>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      card.type === "Attack"
                        ? "bg-[#f85149]/20 text-[#f85149]"
                        : card.type === "Skill"
                        ? "bg-[#3fb950]/20 text-[#3fb950]"
                        : "bg-[#a371f7]/20 text-[#a371f7]"
                    }`}
                  >
                    {t.common.typeLabels[card.type]}
                  </span>
                </td>
                <td>{card.cost}</td>
                <td>
                  <span className={`tier-${card.tier} px-2 py-0.5 rounded text-xs font-bold`}>
                    {card.tier}
                  </span>
                </td>
                <td className="max-w-xs">{card.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
        <h2 className="text-white font-bold mb-3">{t.characters.continueReading}</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/cards" className="px-4 py-2 bg-[#0d1117] border border-[#21262d] rounded text-sm text-gray-300 hover:text-white hover:border-[#f0883e]/40 transition-all">
            {t.characters.fullCardTierList}
          </Link>
          <Link href="/relics" className="px-4 py-2 bg-[#0d1117] border border-[#21262d] rounded text-sm text-gray-300 hover:text-white hover:border-[#f0883e]/40 transition-all">
            {t.characters.relicGuide}
          </Link>
          <Link href="/bosses" className="px-4 py-2 bg-[#0d1117] border border-[#21262d] rounded text-sm text-gray-300 hover:text-white hover:border-[#f0883e]/40 transition-all">
            {t.characters.bossStrategies}
          </Link>
        </div>
      </div>
    </div>
  );
}
