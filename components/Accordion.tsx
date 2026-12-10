"use client";

import { useState } from "react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold hover:bg-elevated/50"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {it.q}
                <span aria-hidden className={`text-xl text-primary-light transition ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" hidden={!isOpen} className="px-6 pb-6 leading-relaxed text-ink-2">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
