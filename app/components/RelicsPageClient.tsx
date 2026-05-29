'use client';

import { useT } from "@/lib/i18n/LocaleContext";
import { relics } from "@/lib/gameData";
import AdSlot from "./AdSlot";

export default function RelicsPageClient() {
  const t = useT();
  const tiers = ["S", "A", "B", "C"] as const;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{t.relics.title}</h1>
        <p className="text-lg text-gray-400 max-w-3xl">{t.relics.subtitle}</p>
      </div>

      <AdSlot className="h-24 mb-10" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {tiers.map((tier) => {
          const count = relics.filter((r) => r.tier === tier).length;
          return (
            <div key={tier} className="bg-[#161b22] border border-[#21262d] rounded-lg p-4 text-center">
              <span className={`tier-${tier} inline-block px-3 py-1 rounded text-sm font-bold mb-2`}>{tier} Tier</span>
              <p className="text-2xl font-bold text-white">{count}</p>
              <p className="text-xs text-gray-500">relics</p>
            </div>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t.relics.tableHeaders.relic}</th>
              <th>{t.relics.tableHeaders.rarity}</th>
              <th>{t.relics.tableHeaders.character}</th>
              <th>{t.relics.tableHeaders.tier}</th>
              <th>{t.relics.tableHeaders.effect}</th>
              <th>{t.relics.tableHeaders.notes}</th>
            </tr>
          </thead>
          <tbody>
            {relics
              .sort((a, b) => {
                const tierOrder: Record<string, number> = { S: 0, A: 1, B: 2, C: 3 };
                return tierOrder[a.tier] - tierOrder[b.tier];
              })
              .map((relic) => (
                <tr key={relic.name}>
                  <td className="text-white font-medium">{relic.name}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      relic.rarity === "Starter" ? "bg-[#a371f7]/20 text-[#a371f7]" :
                      relic.rarity === "Boss" ? "bg-[#d29922]/20 text-[#d29922]" :
                      relic.rarity === "Rare" ? "bg-[#f0883e]/20 text-[#f0883e]" :
                      relic.rarity === "Uncommon" ? "bg-[#3fb950]/20 text-[#3fb950]" :
                      "bg-[#8b949e]/20 text-[#8b949e]"
                    }`}>{relic.rarity}</span>
                  </td>
                  <td className="text-gray-300">{relic.character ?? "Any"}</td>
                  <td><span className={`tier-${relic.tier} px-2 py-0.5 rounded text-xs font-bold`}>{relic.tier}</span></td>
                  <td className="text-gray-400 max-w-xs">{relic.description}</td>
                  <td className="text-gray-400 text-sm max-w-xs">{relic.notes}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <AdSlot className="h-24 mt-10" />
    </div>
  );
}
