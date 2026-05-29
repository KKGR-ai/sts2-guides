'use client';

import { useT } from '@/lib/i18n/LocaleContext';

type AdSlotProps = {
  className?: string;
};

export default function AdSlot({ className }: AdSlotProps) {
  const t = useT();

  return (
    <div className={`bg-[#161b22] border border-dashed border-[#30363d] rounded-lg flex flex-col items-center justify-center text-gray-500 text-sm ${className ?? ''}`}>
      <span className="text-xs uppercase tracking-wider">{t.common.ad}</span>
      <span className="text-[#30363d] text-xs mt-1">{t.common.adSub}</span>
    </div>
  );
}
