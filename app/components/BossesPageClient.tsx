'use client';

import { useT } from "@/lib/i18n/LocaleContext";
import { bosses } from "@/lib/gameData";
import AdSlot from "./AdSlot";

export default function BossesPageClient() {
  const t = useT();
  const acts = [1, 2, 3] as const;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{t.bosses.title}</h1>
        <p className="text-lg text-gray-400 max-w-3xl">{t.bosses.subtitle}</p>
      </div>

      <AdSlot className="h-24 mb-10" />

      {acts.map((act) => {
        const actBosses = bosses.filter((b) => b.act === act);
        return (
          <div key={act} className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-[#21262d]">Act {act}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {actBosses.map((boss) => (
                <div key={boss.slug} id={boss.slug} className="bg-[#161b22] border border-[#21262d] rounded-lg p-6 scroll-mt-20">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{boss.name}</h3>
                    <span className="text-sm text-gray-500">HP: {boss.hp}</span>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t.bosses.attacks}</p>
                    <ul className="space-y-1">
                      {boss.attacks.map((atk, i) => (
                        <li key={i} className="text-gray-300 text-sm">{atk}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t.bosses.strategy}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{boss.strategy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t.bosses.proTips}</p>
                    <ol className="space-y-1.5">
                      {boss.tips.map((tip, i) => (
                        <li key={i} className="text-gray-400 text-sm flex gap-2">
                          <span className="text-[#f0883e] font-bold shrink-0">{i + 1}.</span>
                          {tip}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
        <h2 className="text-white font-bold text-lg mb-3">{t.bosses.generalTitle}</h2>
        <ul className="space-y-2 text-gray-400 text-sm">
          {t.bosses.generalTips.map((tip: string, i: number) => (
            <li key={i}>
              <strong className="text-white">{tip.split(".")[0]}.</strong>
              {tip.slice(tip.indexOf(".") + 1)}
            </li>
          ))}
        </ul>
      </div>

      <AdSlot className="h-24 mt-10" />
    </div>
  );
}
