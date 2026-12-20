import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="AstInnov home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo-mark.svg" alt="" width={40} height={40} className="h-10 w-10" />
      <span className="leading-none">
        <span className={`block text-[1.2rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          AstInnov
        </span>
        <span className={`mt-1 hidden text-[0.62rem] font-medium uppercase tracking-[0.16em] sm:block ${light ? "text-white/60" : "text-muted"}`}>
          Applied Sciences
        </span>
      </span>
    </Link>
  );
}
