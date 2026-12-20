"use client";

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
              active ? "border-transparent bg-dark text-white shadow-xl" : "border-black/5 bg-white text-ink"
            }`}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpen(index)}
              aria-expanded={active}
            >
              <span className="text-xl font-semibold tracking-tight md:text-2xl">{service.title}</span>
              <span className={`text-sm ${active ? "text-white/40" : "text-muted"}`}>0{index + 1}</span>
            </button>
            {active ? (
              <div className="px-6 pb-6">
                <p className="max-w-xl text-sm leading-7 text-white/65">{service.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
