import Link from "next/link";

export function PageHero({
  crumb,
  title,
  text,
}: {
  crumb: string;
  title: string;
  text: string;
}) {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto w-[min(1120px,92%)] py-16 md:py-20">
        <p className="mb-4 text-sm text-muted">
          <Link href="/" className="text-teal hover:underline">Home</Link>
          <span className="mx-2">/</span>
          {crumb}
        </p>
        <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{text}</p>
      </div>
    </section>
  );
}
