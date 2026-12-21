"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/site";

export function ServiceAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {services.map((service, index) => {
        const active = open === index;
        return (
          <article
            key={service.id}
            className={`overflow-hidden rounded-[1.6rem] border transition ${
              active ? "border-transparent bg-accent text-[#101820] shadow-xl" : "border-[#e4c0a6] bg-card text-ink"
            }`}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpen(index)}
              aria-expanded={active}
            >
              <span className="text-xl font-semibold tracking-tight md:text-2xl">{service.title}</span>
              <span className={`text-sm ${active ? "text-[#101820]/50" : "text-muted"}`}>0{index + 1}</span>
            </button>
            {active ? (
              <div className="px-6 pb-6">
                <p className="max-w-xl text-sm leading-7 text-[#101820]/75">{service.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span key={item} className="rounded-full border border-[#101820]/10 bg-[#fff4ea]/70 px-3 py-1.5 text-xs text-[#101820]/80">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
      <Link
        href="/services"
        className="mt-2 inline-flex items-center gap-2 px-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
      >
        View all services
        <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-accent text-btn-ink">→</span>
      </Link>
    </div>
  );
}
