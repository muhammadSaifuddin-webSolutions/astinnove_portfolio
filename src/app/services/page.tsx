import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { serviceIcons } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI systems, software development, intelligent automation, computer vision, machine learning and robotics.",
};

const steps = [
  { title: "Discover", text: "Understand the challenge, goals and context through research and consultation." },
  { title: "Research & Design", text: "Explore approaches, evaluate technologies and design the right solution." },
  { title: "Develop", text: "Build, train and test iteratively with continuous feedback." },
  { title: "Deploy & Support", text: "Launch, monitor and improve the solution for lasting impact." },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumb="Services"
        title="Our Services"
        text="Intelligent technology solutions built on research, designed for real-world impact."
      />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto w-[min(1120px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">How We Work</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Our Process</h2>
            <p className="mt-4 text-muted">A structured, research-led approach from idea to deployment.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <article key={step.title} className="card">
                <p className="font-serif text-3xl text-teal">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
