"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string; category?: string | null };

export function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={`${item.question}-${index}`} className="overflow-hidden rounded-xl border border-brand-border bg-white">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
            >
              <span className="font-semibold text-brand-heading">{item.question}</span>
              <ChevronDown className={cn("h-5 w-5 shrink-0 text-brand-primary transition", open && "rotate-180")} />
            </button>
            {open ? <div className="border-t border-brand-border px-5 py-4 text-sm leading-6 text-brand-secondary">{item.answer}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
