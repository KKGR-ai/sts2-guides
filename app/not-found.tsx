'use client';

import Link from "next/link";
import { useT } from "@/lib/i18n/LocaleContext";

export default function NotFound() {
  const t = useT();

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <span className="text-7xl font-extrabold text-[#21262d] mb-4">404</span>
      <h1 className="text-2xl font-bold text-white mb-3">{t.common.notFound}</h1>
      <p className="text-gray-400 mb-8 max-w-md">{t.common.notFoundDesc}</p>
      <div className="flex gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 bg-[#f0883e] text-[#0d1117] font-semibold rounded-lg hover:bg-[#f0995a] transition-colors"
        >
          {t.common.backHome}
        </Link>
        <Link
          href="/beginners-guide"
          className="px-5 py-2.5 bg-[#21262d] text-white font-semibold rounded-lg hover:bg-[#30363d] transition-colors"
        >
          {t.nav.beginnersGuide}
        </Link>
      </div>
    </div>
  );
}
