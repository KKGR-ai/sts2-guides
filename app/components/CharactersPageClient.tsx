'use client';

import Link from "next/link";
import { useT } from "@/lib/i18n/LocaleContext";
import { characters } from "@/lib/gameData";
import AdSlot from "./AdSlot";

export default function CharactersPageClient() {
  const t = useT();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          {t.characters.title}
        </h1>
        <p className="text-lg text-gray-400 max-w-3xl">{t.characters.subtitle}</p>
      </div>

      <AdSlot className="h-24 mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {characters.map((char) => (
          <Link
            key={char.slug}
            href={`/characters/${char.slug}`}
            className="bg-[#161b22] border border-[#21262d] rounded-lg p-6 hover:border-[#f0883e]/40 hover:bg-[#1a1f28] transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-xl font-bold text-white group-hover:text-[#f0883e] transition-colors mb-1">
                  {char.name}
                </h2>
                <p className="text-sm text-[#f0883e] font-medium">{char.title}</p>
              </div>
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

            <p className="text-gray-400 text-sm leading-relaxed mb-4">{char.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs text-gray-500 bg-[#0d1117] px-2 py-1 rounded">
                {t.characters.startingRelic}: {char.startingRelic}
              </span>
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t.characters.topArchetypes}</p>
              <div className="flex flex-wrap gap-1.5">
                {char.archetypes.slice(0, 3).map((a) => (
                  <span key={a.name} className="px-2 py-0.5 bg-[#0d1117] rounded text-xs text-gray-400">
                    {a.name}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-[#161b22] border border-[#21262d] rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-4">{t.characters.whichTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#0d1117] rounded-lg border border-[#21262d]">
            <h3 className="text-[#3fb950] font-semibold mb-2">{t.characters.beginner}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.characters.beginnerDesc}</p>
          </div>
          <div className="p-4 bg-[#0d1117] rounded-lg border border-[#21262d]">
            <h3 className="text-[#d29922] font-semibold mb-2">{t.characters.intermediate}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.characters.intermediateDesc}</p>
          </div>
          <div className="p-4 bg-[#0d1117] rounded-lg border border-[#21262d]">
            <h3 className="text-[#f85149] font-semibold mb-2">{t.characters.advanced}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.characters.advancedDesc}</p>
          </div>
        </div>
      </div>

      <AdSlot className="h-24 mt-10" />
    </div>
  );
}
