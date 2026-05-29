'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useT } from '@/lib/i18n/LocaleContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useT();

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/beginners-guide', label: t.nav.beginnersGuide },
    { href: '/characters', label: t.nav.characters },
    { href: '/cards', label: t.nav.cards },
    { href: '/relics', label: t.nav.relics },
    { href: '/bosses', label: t.nav.bosses },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0d1117] border-b border-[#21262d]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl font-bold text-[#f0883e]">STS2</span>
          <span className="text-lg font-semibold text-white hidden sm:inline">Guides</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === href
                  ? 'bg-[#f0883e]/15 text-[#f0883e]'
                  : 'text-gray-300 hover:text-white hover:bg-[#21262d]'
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="ml-2">
            <LanguageSwitcher />
          </div>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            className="p-2 text-gray-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#21262d] bg-[#0d1117]">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 text-sm font-medium border-b border-[#21262d] transition-colors ${
                pathname === href
                  ? 'bg-[#f0883e]/15 text-[#f0883e]'
                  : 'text-gray-300 hover:text-white hover:bg-[#21262d]'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
