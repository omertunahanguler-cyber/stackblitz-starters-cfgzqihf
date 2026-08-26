'use client';

import { useState } from 'react';
import { Sparkles, Crown, Layers, Shuffle } from 'lucide-react';
import DeckSlot, { SlotType } from './DeckSlot';

type Slot = {
  id: number;
  type: SlotType;
};

const initialSlots: Slot[] = [
  { id: 0, type: 'evolution' },
  { id: 1, type: 'champion' },
  { id: 2, type: 'normal' },
  { id: 3, type: 'normal' },
  { id: 4, type: 'normal' },
  { id: 5, type: 'normal' },
  { id: 6, type: 'normal' },
  { id: 7, type: 'flex' },
];

const typeLabels: Record<SlotType, string> = {
  evolution: 'Evrim',
  champion: 'Şampiyon',
  normal: 'Kart',
  flex: 'Flex',
};

export default function DeckBuilder() {
  const [slots] = useState<Slot[]>(initialSlots);
  const filledCount = 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-sm font-medium text-yellow-400">
          <Sparkles className="h-4 w-4" />
          Kişisel Deste Kurucu
        </div>
        <h1 className="bg-gradient-to-r from-blue-400 via-indigo-300 to-yellow-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
          Clash Royale Deste Kurma Alanı
        </h1>
        <p className="mt-3 text-sm text-white/50">
          8 slotluk desteni oluştur — 1 Evrim, 1 Şampiyon, 5 kart ve 1 flex slotu.
        </p>
      </header>

      <section
        aria-label="Deste kurma alanı"
        className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/70">
            <Layers className="h-5 w-5 text-indigo-400" />
            <span className="text-sm font-medium">Deste ({filledCount} / 8)</span>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Temizle
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {slots.map((slot) => (
            <DeckSlot key={slot.id} type={slot.type} label={typeLabels[slot.type]} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
          <LegendDot colorClass="bg-cyan-400" label="Evrim" />
          <LegendDot colorClass="bg-violet-500" label="Şampiyon" />
          <LegendDot colorClass="bg-blue-500" label="Kart" />
          <LegendDot colorClass="bg-amber-500" label="Flex" />
        </div>
      </section>

      <footer className="mt-6 text-center text-xs text-white/30">
        Kişisel proje — kayıt/giriş yoktur.
      </footer>
    </div>
  );
}

function LegendDot({ colorClass, label }: { colorClass: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-white/60">
      <span className={`h-2.5 w-2.5 rounded-full ${colorClass}`} />
      {label}
    </span>
  );
}
