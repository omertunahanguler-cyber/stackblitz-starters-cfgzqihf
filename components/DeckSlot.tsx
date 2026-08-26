'use client';

import { Plus } from 'lucide-react';

export type SlotType = 'evolution' | 'champion' | 'normal' | 'flex';

const typeStyles: Record<
  SlotType,
  { ring: string; glow: string; badge: string; badgeText: string; icon: string }
> = {
  evolution: {
    ring: 'ring-cyan-400/60 hover:ring-cyan-300',
    glow: 'shadow-[0_0_18px_-4px_rgba(34,211,238,0.5)] hover:shadow-[0_0_26px_-2px_rgba(34,211,238,0.7)]',
    badge: 'bg-cyan-400/20 border-cyan-400/40',
    badgeText: 'text-cyan-300',
    icon: '⚡',
  },
  champion: {
    ring: 'ring-violet-500/60 hover:ring-violet-400',
    glow: 'shadow-[0_0_18px_-4px_rgba(139,92,246,0.5)] hover:shadow-[0_0_26px_-2px_rgba(139,92,246,0.7)]',
    badge: 'bg-violet-500/20 border-violet-500/40',
    badgeText: 'text-violet-300',
    icon: '👑',
  },
  normal: {
    ring: 'ring-blue-500/40 hover:ring-blue-400',
    glow: 'shadow-[0_0_14px_-6px_rgba(59,130,246,0.4)] hover:shadow-[0_0_20px_-3px_rgba(59,130,246,0.6)]',
    badge: 'bg-blue-500/15 border-blue-500/30',
    badgeText: 'text-blue-300',
    icon: '🃏',
  },
  flex: {
    ring: 'ring-amber-500/50 hover:ring-amber-400',
    glow: 'shadow-[0_0_14px_-6px_rgba(245,158,11,0.4)] hover:shadow-[0_0_20px_-3px_rgba(245,158,11,0.6)]',
    badge: 'bg-amber-500/15 border-amber-500/30',
    badgeText: 'text-amber-300',
    icon: '✦',
  },
};

export default function DeckSlot({
  type,
  label,
}: {
  type: SlotType;
  label: string;
}) {
  const s = typeStyles[type];

  return (
    <button
      type="button"
      className={`group relative aspect-[3/4] w-full rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-3 ring-1 ${s.ring} ${s.glow} transition-all duration-200 focus:outline-none focus-visible:ring-2`}
    >
      <span
        className={`absolute left-1/2 top-2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${s.badge} ${s.badgeText}`}
      >
        <span>{s.icon}</span>
        {label}
      </span>

      <div className="flex h-full flex-col items-center justify-center gap-3 pt-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/30 transition-colors group-hover:text-white/60">
          <Plus className="h-6 w-6" />
        </div>
        <span className="text-xs font-medium text-white/40 transition-colors group-hover:text-white/70">
          Kart Seç
        </span>
      </div>
    </button>
  );
}
