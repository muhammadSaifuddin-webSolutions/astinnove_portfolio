import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="AstInnov home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo-mark.svg" alt="" width={28} height={28} className="h-7 w-7" />
      <span className={`text-[1.05rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        AstInnov
      </span>
    </Link>
  );
}
