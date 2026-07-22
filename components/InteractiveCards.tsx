"use client";

import { motion } from "@/lib/motion";
import { Maximize2, Shield, Sparkles } from "lucide-react";
import { useState } from "react";

export function InteractiveCards({
  title,
  subtitle,
  items,
  variant
}: {
  title: string;
  subtitle: string;
  items: string[];
  variant: "gallery" | "tech" | "villain" | "ally" | "power";
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="scroll-section px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="reveal font-tech text-xs uppercase tracking-[.38em] text-white/55">{subtitle}</p>
        <h2 className="reveal mt-4 font-display text-5xl uppercase md:text-7xl">{title}</h2>
        <div className={`mt-12 grid gap-4 ${variant === "gallery" ? "md:grid-cols-6" : "md:grid-cols-3"}`}>
          {items.map((item, index) => (
            <motion.button
              key={item}
              onClick={() => setActive(item)}
              whileHover={{ y: -8, rotateY: variant === "villain" ? 10 : 0, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className={`glass group relative min-h-56 overflow-hidden rounded-lg p-5 text-left ${variant === "gallery" ? "md:col-span-2 even:md:col-span-3" : ""}`}
            >
              <div className="absolute inset-0 opacity-70">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--accent),transparent_18%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,.16),transparent_24%)] opacity-30" />
                <div className="hologram-line absolute left-0 top-1/2 h-px w-full" />
              </div>
              <div className="relative z-10 flex h-full flex-col justify-between">
                {variant === "power" ? <Sparkles className="text-[var(--accent)]" /> : <Shield className="text-[var(--accent)]" />}
                <div>
                  <span className="font-tech text-xs uppercase tracking-[.22em] text-white/50">
                    {variant} / {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold">{item}</h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {active ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-black/70 px-5 backdrop-blur-lg"
          onClick={() => setActive(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            className="glass max-w-xl rounded-lg p-8"
          >
            <Maximize2 className="text-[var(--accent)]" />
            <h3 className="mt-6 font-display text-5xl uppercase">{active}</h3>
            <p className="mt-4 leading-8 text-white/68">
              Interactive dossier expanded with cinematic depth, reflective glass, and a focused motion cue.
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </section>
  );
}
