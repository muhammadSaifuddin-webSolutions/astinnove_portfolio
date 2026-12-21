import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="py-16">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2rem] px-4 py-16 text-center md:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/ui/contact-abstract.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#f3d8c4]/45" />
          <div className="relative">
            <h2 className="section-title">Have an idea worth building?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/65">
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
