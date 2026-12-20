import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="AstInnov home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo-mark.svg" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="text-[1.15rem] font-semibold tracking-tight text-white">AstInnov</span>
    </Link>
  );
}
