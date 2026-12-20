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
          { value: "4", label: "Delivery Steps" },
          { value: "R&D", label: "Led Approach" },
        ]}
        cards={[
          { title: "AI & Software", text: "Intelligent systems, web, mobile and enterprise applications." },
          { title: "Vision & Data", text: "Computer vision, machine learning and data-driven products." },
          { title: "Automation & Robotics", text: "Smart workflows, robotics and emerging computing." },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <article key={service.id} id={service.id} className="card scroll-mt-28">
                <div className="icon-wrap"><Icon /></div>
                <h2 className="text-lg font-semibold text-white">{service.title}</h2>
                <p className="mt-2 text-sm leading-7 text-white/55">{service.detail}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/55">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 py-20">
        <div className="mx-auto w-[min(1180px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">How We Work</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">Our Process</h2>
            <p className="mt-4 text-white/55">A structured, research-led approach from idea to deployment.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <article key={step.title} className="card">
                <p className="font-serif text-3xl text-lime">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/55">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
