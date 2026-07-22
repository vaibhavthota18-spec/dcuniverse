"use client";

import { AnimatePresence, motion } from "@/lib/motion";

export function LoadingScreen({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-black"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="mx-auto h-20 w-20 rounded-full border border-white/20 bg-white/5 shadow-solar">
              <div className="h-full w-full animate-ping rounded-full border border-white/30" />
            </div>
            <p className="mt-6 font-tech text-xs uppercase tracking-[.45em] text-white/60">
              Initializing Universe
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
