"use client";

import { motion } from "@/lib/motion";

export function Timeline({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="scroll-section px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="reveal font-tech text-xs uppercase tracking-[.38em] text-white/55">Animated biography</p>
        <h2 className="reveal mt-4 font-display text-5xl uppercase md:text-7xl">{title}</h2>
        <div className="relative mt-14">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--accent)] via-white/25 to-transparent md:left-1/2" />
          {items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.65 }}
              className={`relative mb-7 flex ${index % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}
            >
              <div className="glass ml-12 w-[calc(100%-3rem)] rounded-lg p-6 md:ml-0 md:w-[46%]">
                <span className="font-tech text-xs uppercase tracking-[.24em] text-[var(--accent)]">
                  File {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-2xl font-semibold">{item}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
