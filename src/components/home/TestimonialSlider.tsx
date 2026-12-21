"use client";

import { useState } from "react";
import { testimonials } from "@/lib/site";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-dark text-white lg:grid-cols-[1.1fr_0.9fr]">
      <div className="p-8 md:p-12">
        <p className="badge border-white/10 bg-white/5">Testimonials</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">What Our Clients Say</h2>
        <div className="mt-8 text-accent">★★★★★</div>
        <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">{item.quote}</p>
        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-white/50">{item.role}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              onClick={() => setIndex((value) => (value === 0 ? testimonials.length - 1 : value - 1))}
              aria-label="Previous testimonial"
            >
              ‹
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full bg-accent text-[#101820]"
              onClick={() => setIndex((value) => (value === testimonials.length - 1 ? 0 : value + 1))}
              aria-label="Next testimonial"
            >
              ›
            </button>
            <span className="ml-2 text-sm text-white/45">0{index + 1} / 0{testimonials.length}</span>
          </div>
        </div>
      </div>
      <div className="relative min-h-[320px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}
