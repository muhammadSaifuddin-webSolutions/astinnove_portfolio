import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto w-[min(1120px,92%)]">
        <div className="rounded-2xl bg-ink px-8 py-14 text-center text-white md:px-16">
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Have an idea worth building?</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70">
            Whether it&apos;s a research collaboration, an AI-powered product or a custom solution, let&apos;s turn your idea into intelligent reality.
          </p>
          <Link href="/contact" className="btn btn-light mt-8">
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
