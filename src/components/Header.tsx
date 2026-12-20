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
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-[min(1120px,92%)] items-center justify-between">
        <Logo />
        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-ink md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
        </button>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            if (item.href === "/contact") {
              return (
                <Link key={item.href} href={item.href} className="btn btn-primary">
                  Contact Us
                </Link>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[0.95rem] font-medium transition-colors ${active ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper px-[4%] py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-3 text-[0.98rem] ${pathname === item.href ? "bg-white text-ink" : "text-muted"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
