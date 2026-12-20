import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto w-[min(1180px,92%)]">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-card px-8 py-16 text-center md:px-16">
          <div className="hero-glow top-1/2" />
          <div className="relative">
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              Have an idea <span className="italic text-lime">worth building?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/60">
              Whether it&apos;s a research collaboration, an AI-powered product or a custom solution, let&apos;s turn your idea into intelligent reality.
            </p>
            <Link href="/contact" className="btn btn-primary mt-8">
              Start a Conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
