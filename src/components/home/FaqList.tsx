"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

export function FaqList() {
  const [open, setOpen] = useState(1);

  return (
    <div className="space-y-3">
      {faqs.map((item, index) => {
        const active = open === index;
        return (
          <article key={item.q} className="rounded-[1.4rem] border border-[#e4c0a6] bg-card px-5 py-4 shadow-sm">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpen(active ? -1 : index)}
              aria-expanded={active}
            >
              <span className="font-medium">{item.q}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-[#101820]">
                {active ? "–" : "+"}
              </span>
            </button>
            {active ? <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{item.a}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
