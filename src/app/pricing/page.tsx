import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqList } from "@/components/home/FaqList";
import { PageHero } from "@/components/PageHero";
import { pricingPlans } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "AstInnov starter and enterprise engagement options for AI and technology projects.",
};

export default function PricingPage() {
  return (
    <main>
      <PageHero
        crumb="Pricing"
        title="Pricing"
        highlight="Plans"
        text="Clear engagement options for startups and organizations, scoped around the work rather than a one-size package."
        primaryHref="/contact"
        primaryLabel="Get Started"
        secondaryHref="/services"
        secondaryLabel="View Services"
      />
      <section className="wrap grid gap-5 py-16 lg:grid-cols-2">
        {pricingPlans.map((plan) => (
          <article
            key={plan.name}
            className={`rounded-[1.8rem] p-8 ${plan.featured ? "bg-dark text-white" : "border border-black/10 bg-card text-ink shadow-sm"}`}
          >
            <p className={`text-sm ${plan.featured ? "text-white/50" : "text-muted"}`}>{plan.audience}</p>
            <h2 className="mt-2 text-3xl font-semibold">{plan.name}</h2>
            <p className="mt-4 text-5xl font-semibold tracking-tight">{plan.price}</p>
            <p className={`text-sm ${plan.featured ? "text-white/45" : "text-muted"}`}>{plan.period}</p>
            <p className={`mt-6 text-sm leading-7 ${plan.featured ? "text-white/60" : "text-muted"}`}>{plan.detail}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {plan.includes.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
            <Link href="/contact" className={`btn mt-8 ${plan.featured ? "btn-light" : "btn-primary"}`}>
              Get Started
            </Link>
          </article>
        ))}
      </section>
      <section className="wrap pb-16">
        <div className="mb-10 text-center">
          <p className="badge mx-auto">FAQs</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="mx-auto max-w-3xl">
          <FaqList />
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
