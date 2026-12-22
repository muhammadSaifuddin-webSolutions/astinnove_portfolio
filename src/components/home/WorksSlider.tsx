"use client";

import { useState } from "react";
import { works } from "@/lib/site";

export function WorksSlider() {
  const [index, setIndex] = useState(0);
  const work = works[index];

  function prev() {
    setIndex((value) => (value === 0 ? works.length - 1 : value - 1));
  }

  function next() {
    setIndex((value) => (value === works.length - 1 ? 0 : value + 1));
  }

  return (
    <div className="space-y-4">
      <article className="overflow-hidden rounded-[1.8rem] border border-black/10 bg-card shadow-[0_12px_40px_rgba(20,20,22,0.08)]">
        <div className="relative min-h-[280px] md:min-h-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={work.image} alt={work.title} className="absolute inset-0 h-full w-full object-cover" />
          <button
            type="button"
            onClick={prev}
            className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink"
            aria-label="Previous project"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink"
            aria-label="Next project"
          >
            ›
          </button>
          <span className="absolute bottom-4 right-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold">
            View Project ↗
          </span>
        </div>
        <div className="grid gap-6 px-6 py-6 md:grid-cols-[1.1fr_1fr_0.7fr] md:items-end">
          <h3 className="text-3xl font-semibold tracking-tight">{work.title}</h3>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted">Description</p>
            <p className="mt-2 text-sm leading-6 text-ink/70">{work.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Deliverables</p>
              <p className="mt-1 text-sm">{work.deliverables}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">Industry</p>
              <p className="mt-1 text-sm">{work.industry}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
