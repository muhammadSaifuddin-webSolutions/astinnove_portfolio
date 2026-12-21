"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { IconBriefcase, IconBuilding, IconCap, IconLandmark } from "@/components/Icons";
import { sectors } from "@/lib/site";

const sectorIcons = {
  Academia: IconCap,
  Industry: IconBuilding,
  Businesses: IconBriefcase,
  Government: IconLandmark,
} as const;

export function SectorMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(4);

  useLayoutEffect(() => {
    const update = () => {
      const viewportWidth = viewportRef.current?.offsetWidth ?? 0;
      const sequenceWidth = sequenceRef.current?.offsetWidth ?? 0;
      if (!viewportWidth || !sequenceWidth) return;

      const groupWidth = sequenceWidth / copies;
      const needed = Math.max(2, Math.ceil(viewportWidth / groupWidth) + 1);
      if (needed !== copies) setCopies(needed);
    };

    update();
    const observer = new ResizeObserver(update);
    if (viewportRef.current) observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [copies]);

  const sequence = Array.from({ length: copies }, () => sectors).flat();

  return (
    <div ref={viewportRef} className="overflow-hidden">
      <div className="sector-marquee">
        {[0, 1].map((sequenceIndex) => (
          <div
            key={sequenceIndex}
            ref={sequenceIndex === 0 ? sequenceRef : undefined}
            className="sector-marquee-sequence"
            aria-hidden={sequenceIndex === 1}
          >
            {sequence.map((sector, i) => {
              const Icon = sectorIcons[sector.title];
              return (
                <article
                  key={`${sequenceIndex}-${sector.title}-${i}`}
                  className="card flex w-[250px] shrink-0 flex-col items-center px-6 py-8 text-center md:w-[280px]"
                >
                  <div className="icon-wrap">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-semibold">{sector.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{sector.text}</p>
                </article>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
