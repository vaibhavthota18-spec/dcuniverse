"use client";

import { motion } from "@/lib/motion";
import { AudioLines } from "lucide-react";
import { AmbientScene } from "./AmbientScene";

export function HeroWorld({
  hero,
  title,
  eyebrow,
  body
}: {
  hero: "batman" | "superman";
  title: string;
  eyebrow: string;
  body: string;
}) {
  return (
    <section className="scroll-section relative min-h-screen overflow-hidden px-5 py-24">
      <AmbientScene mode={hero} />
      <div className={hero === "batman" ? "city" : ""} />
      <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl items-end">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl pb-10"
        >
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-xl">
            <AudioLines size={16} className="text-[var(--accent)]" />
            <span className="font-tech text-xs uppercase tracking-[.24em] text-white/70">{eyebrow}</span>
          </div>
          <h2 className="font-display text-5xl uppercase leading-none md:text-8xl">{title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">{body}</p>
        </motion.div>
      </div>
    </section>
  );
}
