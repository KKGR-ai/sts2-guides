'use client';

import Link from "next/link";
import { useT } from "@/lib/i18n/LocaleContext";
import { beginnerGuideSections } from "@/lib/gameData";
import AdSlot from "./AdSlot";

export default function BeginnersGuideClient() {
  const t = useT();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 bg-[#3fb950]/15 text-[#3fb950] text-sm font-medium rounded mb-4">
          New Player Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{t.beginner.title}</h1>
        <p className="text-lg text-gray-400 leading-relaxed">{t.beginner.subtitle}</p>
      </div>

      <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-5 mb-10">
        <h2 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">{t.beginner.jumpTo}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {beginnerGuideSections.map((section, i) => (
            <a
              key={i}
              href={`#${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="text-gray-400 text-sm hover:text-[#f0883e] transition-colors"
            >
              {i + 1}. {section.title}
            </a>
          ))}
        </div>
      </div>

      <AdSlot className="h-24 mb-10" />

      <div className="prose">
        {beginnerGuideSections.map((section, i) => (
          <section
            key={i}
            id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className="bg-[#161b22] border border-[#21262d] rounded-lg p-6 mb-6"
          >
            <h2 className="text-[#f0883e]">{section.title}</h2>
            {section.content.split("\n\n").map((paragraph, j) => (
              <p key={j}>{paragraph.trim()}</p>
            ))}
          </section>
        ))}
      </div>

      <AdSlot className="h-24 my-10" />

      <div className="bg-gradient-to-r from-[#f0883e]/10 to-[#161b22] border border-[#f0883e]/20 rounded-lg p-6 mb-10">
        <h2 className="text-white font-bold text-xl mb-3">{t.beginner.whereNext}</h2>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">{t.beginner.whereNextDesc}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/characters" className="px-4 py-2 bg-[#f0883e] text-[#0d1117] font-semibold rounded text-sm hover:bg-[#f0995a] transition-colors">{t.beginner.exploreBuilds}</Link>
          <Link href="/cards" className="px-4 py-2 bg-[#21262d] text-white font-semibold rounded text-sm hover:bg-[#30363d] transition-colors">{t.beginner.studyCards}</Link>
          <Link href="/bosses" className="px-4 py-2 bg-[#21262d] text-white font-semibold rounded text-sm hover:bg-[#30363d] transition-colors">{t.beginner.learnBosses}</Link>
        </div>
      </div>
    </div>
  );
}
