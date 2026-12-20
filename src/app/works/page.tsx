import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { WorksSlider } from "@/components/home/WorksSlider";
import { PageHero } from "@/components/PageHero";
import { works } from "@/lib/site";

export const metadata: Metadata = {
  title: "Works",
  description: "Selected AstInnov projects across AI, software, automation and research delivery.",
};

export default function WorksPage() {
  return (
    <main>
      <PageHero
        crumb="Works"
        title="Featured"
        highlight="Works"
        text="A selection of intelligent systems, prototypes and production-minded solutions."
        primaryHref="/contact"
        primaryLabel="Start a Project"
        secondaryHref="/services"
        secondaryLabel="View Services"
      />
      <section className="wrap py-16">
        <WorksSlider />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {works.map((work) => (
            <article key={work.slug} className="card overflow-hidden p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={work.image} alt={work.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h2 className="text-2xl font-semibold">{work.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted">{work.description}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.14em] text-muted">{work.industry}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
