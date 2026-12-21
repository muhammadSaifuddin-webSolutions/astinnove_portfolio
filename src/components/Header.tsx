"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-1.5 pt-3">
      <div className="mx-auto grid h-[68px] w-[min(1360px,100%)] grid-cols-[1fr_auto] items-center gap-4 rounded-full border border-[#e0b494] bg-[#f0c7ab]/95 px-4 shadow-[0_10px_30px_rgba(74,38,22,0.1)] backdrop-blur-md md:px-5 lg:grid-cols-[1fr_auto_1fr]">
        <Logo />
        <nav className="hidden items-center justify-center gap-6 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[0.92rem] font-medium transition-colors ${
                  active ? "text-accent" : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center justify-end gap-3 lg:flex">
          <Link href="/contact" className="btn btn-primary px-5 py-2.5">
            Start a Project
          </Link>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-[#e4c0a6] text-ink lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>
      {open && (
        <nav className="mx-auto mt-2 w-[min(1360px,100%)] rounded-3xl border border-[#e0b494] bg-[#f0c7ab] px-4 py-4 shadow-lg lg:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-3 py-3 text-[0.98rem] ${
                    pathname === item.href ? "bg-accent/15 text-accent" : "text-ink/70"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/research" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-ink/70">
                Research & R&D
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full">
                Start a Project
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
