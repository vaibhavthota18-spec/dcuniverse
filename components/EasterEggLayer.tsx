"use client";

import { AnimatePresence, motion } from "@/lib/motion";
import { useEffect, useState } from "react";

const konami = "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba";

export function EasterEggLayer() {
  const [typed, setTyped] = useState("");
  const [signal, setSignal] = useState(false);
  const [krypton, setKrypton] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      setTyped((previous) => {
        const next = (previous + key).slice(-70);
        if (next.includes("batman")) {
          setSignal(true);
          window.setTimeout(() => setSignal(false), 3200);
        }
        if (next.includes("krypton")) {
          setKrypton(true);
          window.setTimeout(() => setKrypton(false), 3600);
        }
        if (next.includes(konami)) setDark(true);
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <AnimatePresence>
        {signal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-yellow-300/10"
          >
            <div className="bat-signal !relative !right-auto !top-auto" />
          </motion.div>
        ) : null}
        {krypton ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[60] bg-blue-400/15 backdrop-saturate-200"
          />
        ) : null}
      </AnimatePresence>
      {dark ? <div className="pointer-events-none fixed inset-0 z-[55] bg-black/30 mix-blend-multiply" /> : null}
    </>
  );
}
