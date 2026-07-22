"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "@/lib/motion";
import { useEffect, useRef } from "react";

function Counter({ label, value }: { label: string; value: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest: number) => Math.floor(latest).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, value, { duration: 2.1, ease: "easeOut" });
    return controls.stop;
  }, [inView, motionValue, value]);

  return (
    <div ref={ref} className="glass rounded-lg p-7">
      <motion.p className="font-tech text-4xl text-[var(--accent)] md:text-5xl">{rounded}</motion.p>
      <p className="mt-4 text-sm uppercase tracking-[.18em] text-white/55">{label}</p>
    </div>
  );
}

export function CounterGrid({ values }: { values: Array<[string, number]> }) {
  return (
    <section className="scroll-section px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="reveal font-display text-5xl uppercase md:text-7xl">Achievements</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {values.map(([label, value]) => (
            <Counter key={label} label={label} value={value} />
          ))}
        </div>
      </div>
    </section>
  );
}
