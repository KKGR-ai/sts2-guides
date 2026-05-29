'use client';

import { useT } from '@/lib/i18n/LocaleContext';

export default function Footer() {
  const t = useT();

  return (
    <footer className="bg-[#0d1117] border-t border-[#21262d] mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-[#f0883e] font-bold text-lg mb-3">STS2 Guides</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/beginners-guide" className="hover:text-[#f0883e] transition-colors">{t.nav.beginnersGuide}</a></li>
              <li><a href="/characters" className="hover:text-[#f0883e] transition-colors">{t.nav.characters}</a></li>
              <li><a href="/cards" className="hover:text-[#f0883e] transition-colors">{t.nav.cards}</a></li>
              <li><a href="/relics" className="hover:text-[#f0883e] transition-colors">{t.nav.relics}</a></li>
              <li><a href="/bosses" className="hover:text-[#f0883e] transition-colors">{t.nav.bosses}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">{t.footer.disclaimer}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.footer.disclaimerText}
            </p>
          </div>
        </div>
        <div className="border-t border-[#21262d] pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} STS2 Guides. {t.footer.copyright}
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{t.footer.terms}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{t.footer.contact}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
