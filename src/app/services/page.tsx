import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { serviceIcons } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { processSteps, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI systems, software development, intelligent automation, computer vision, machine learning and robotics.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumb="Services"
        title="Our"
        highlight="Services"
        text="Intelligent technology solutions built on research, designed for real-world impact."
        primaryHref="/contact"
        primaryLabel="Start a Project"
        secondaryHref="/research"
        secondaryLabel="See Our Research"
        leftStats={[
          { value: "6", label: "Practice Areas" },
          { value: "AI", label: "Powered Systems" },
        ]}
        rightStats={[
          { value: "3", label: "Delivery Steps" },
          { value: "R&D", label: "Led Approach" },
        ]}
        cards={[
          { title: "AI & Software", text: "Intelligent systems, web, mobile and enterprise applications." },
          { title: "Vision & Data", text: "Computer vision, machine learning and data-driven products." },
          { title: "Automation & Robotics", text: "Smart workflows, robotics and emerging computing." },
        ]}
      />

      <section className="wrap grid gap-5 py-20 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = serviceIcons[service.id];
          return (
            <article key={service.id} id={service.id} className="card scroll-mt-28">
              <div className="icon-wrap"><Icon /></div>
              <h2 className="text-lg font-semibold">{service.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{service.detail}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      <section className="wrap py-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="badge mx-auto">How We Work</p>
          <h2 className="section-title">Our Process</h2>
          <p className="mt-4 text-muted">A structured, research-led approach from idea to deployment.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {processSteps.map((step) => (
            <article key={step.title} className="card">
              <p className="text-3xl font-semibold text-accent">{step.number}</p>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
