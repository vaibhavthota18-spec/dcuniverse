"use client";

import { ArrowUp, Circle, Clapperboard, Radio } from "lucide-react";

export function Footer({ onTop }: { onTop: () => void }) {
  return (
    <footer className="border-t border-white/10 px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display text-3xl uppercase text-[var(--accent)]">Batman</span>
          <span className="h-px w-10 bg-white/25" />
          <span className="font-display text-3xl uppercase">Superman</span>
          <span className="h-px w-10 bg-white/25" />
          <span className="font-tech text-xs uppercase tracking-[.24em] text-white/55">Justice League</span>
        </div>
        <div className="flex items-center gap-3">
          {[Circle, Radio, Clapperboard].map((Icon, index) => (
            <button key={index} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/15" aria-label="Social link">
              <Icon size={17} />
            </button>
          ))}
          <button
            onClick={onTop}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-black transition hover:bg-[var(--accent)]"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
