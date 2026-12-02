"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type TestimonialItem = {
  id: string;
  clientName: string;
  company?: string | null;
  rating: number;
  content: string;
};

export function TestimonialSlider({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;
  const current = items[index % items.length];

  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="rounded-3xl border border-brand-border bg-white p-8 shadow-sm sm:p-10">
        <div className="flex items-center gap-1 text-brand-primary">
          {Array.from({ length: 5 }).map((_, starIndex) => (
            <Star key={starIndex} className={cn("h-4 w-4", starIndex < current.rating ? "fill-current" : "text-brand-border")} />
          ))}
        </div>
        <blockquote className="mt-5 text-lg leading-8 text-brand-text sm:text-xl">“{current.content}”</blockquote>
        <div className="mt-6">
          <p className="font-semibold text-brand-heading">{current.clientName}</p>
          {current.company ? <p className="text-sm text-brand-secondary">{current.company}</p> : null}
        </div>
      </div>
      {items.length > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" onClick={() => setIndex((value) => (value - 1 + items.length) % items.length)} className="rounded-full border border-brand-border p-2 text-brand-heading hover:bg-brand-alt" aria-label="Previous testimonial">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((item, dotIndex) => (
              <button key={item.id} type="button" onClick={() => setIndex(dotIndex)} className={cn("h-2.5 w-2.5 rounded-full", dotIndex === index % items.length ? "bg-brand-primary" : "bg-brand-border")} aria-label={`Go to testimonial ${dotIndex + 1}`} />
            ))}
          </div>
          <button type="button" onClick={() => setIndex((value) => (value + 1) % items.length)} className="rounded-full border border-brand-border p-2 text-brand-heading hover:bg-brand-alt" aria-label="Next testimonial">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
