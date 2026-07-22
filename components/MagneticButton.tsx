"use client";

import { ReactNode, useRef } from "react";

export function MagneticButton({ label, icon }: { label: string; icon?: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        event.currentTarget.style.transform = `translate(${x * 0.12}px, ${y * 0.16}px)`;
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.transform = "translate(0, 0)";
      }}
      className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-tech text-xs uppercase tracking-[.24em] text-black shadow-solar transition duration-300 hover:bg-[var(--accent)]"
    >
      {label}
      {icon}
    </button>
  );
}
