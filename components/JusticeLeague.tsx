"use client";

import { motion } from "@/lib/motion";

const stats = [
  ["Intelligence", 98, 86],
  ["Leadership", 94, 92],
  ["Combat", 96, 88],
  ["Technology", 99, 62],
  ["Strength", 42, 100],
  ["Speed", 35, 99]
] as const;

export function JusticeLeague() {
  const points = stats
    .map(([, batman, superman], index) => {
      const angle = (Math.PI * 2 * index) / stats.length - Math.PI / 2;
      const b = 42 + (batman / 100) * 95;
      const s = 42 + (superman / 100) * 95;
      return {
        b: `${150 + Math.cos(angle) * b},${150 + Math.sin(angle) * b}`,
        s: `${150 + Math.cos(angle) * s},${150 + Math.sin(angle) * s}`,
        label: `${150 + Math.cos(angle) * 128},${150 + Math.sin(angle) * 128}`
      };
    });

  return (
    <section className="scroll-section px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <p className="reveal font-tech text-xs uppercase tracking-[.38em] text-white/55">Justice League comparison</p>
          <h2 className="reveal mt-4 font-display text-5xl uppercase md:text-7xl">World's Finest</h2>
          <div className="mt-10 space-y-5">
            {stats.map(([label, batman, superman]) => (
              <div key={label} className="glass rounded-lg p-5">
                <div className="flex justify-between font-tech text-xs uppercase tracking-[.2em] text-white/55">
                  <span>{label}</span>
                  <span>Batman / Superman</span>
                </div>
                <div className="mt-4 grid gap-2">
                  <Bar value={batman} color="#f5c542" />
                  <Bar value={superman} color="#c8162e" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass grid place-items-center rounded-lg p-5">
          <svg viewBox="0 0 300 300" className="h-full min-h-80 w-full">
            {[42, 75, 105, 137].map((r) => (
              <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="rgba(255,255,255,.12)" />
            ))}
            {points.map((point, index) => {
              const [x, y] = point.label.split(",");
              return (
                <text key={stats[index][0]} x={x} y={y} textAnchor="middle" fill="rgba(255,255,255,.58)" fontSize="8">
                  {stats[index][0]}
                </text>
              );
            })}
            <motion.polygon
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.55, scale: 1 }}
              points={points.map((p) => p.b).join(" ")}
              fill="#f5c542"
              stroke="#f5c542"
              strokeWidth="2"
            />
            <motion.polygon
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.45, scale: 1 }}
              transition={{ delay: 0.15 }}
              points={points.map((p) => p.s).join(" ")}
              fill="#c8162e"
              stroke="#f8fbff"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}
