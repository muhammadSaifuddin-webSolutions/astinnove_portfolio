import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import {
  IconBriefcase,
  IconBuilding,
  IconCap,
  IconLandmark,
  serviceIcons,
} from "@/components/Icons";
import { sectors, services } from "@/lib/site";

const sectorIcons = [IconCap, IconBuilding, IconBriefcase, IconLandmark];

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid w-[min(1120px,92%)] items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
          <div>
            <p className="eyebrow">Applied Sciences & Technological Innovations</p>
            <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-ink md:text-6xl">
              Transforming Ideas into Intelligent Solutions
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              We are an emerging technology and innovation company bringing together research, technology and practical innovation to build intelligent solutions for real-world challenges.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">Explore Our Work</Link>
              <Link href="/contact" className="btn btn-secondary">Partner With Us</Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
              <div>
                <dt className="font-serif text-2xl text-ink">AI</dt>
                <dd className="mt-1 text-sm text-muted">Powered Systems</dd>
              </div>
              <div>
                <dt className="font-serif text-2xl text-ink">R&D</dt>
                <dd className="mt-1 text-sm text-muted">Research Driven</dd>
              </div>
              <div>
                <dt className="font-serif text-2xl text-ink">4+</dt>
                <dd className="mt-1 text-sm text-muted">Sectors Served</dd>
              </div>
            </dl>
          </div>
          <aside className="rounded-2xl border border-line bg-paper p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">Practice areas</p>
            <ul className="mt-5 space-y-4">
              {[
                ["Computing & IT", "Reliable systems for organisations that need durable technology."],
                ["Artificial Intelligence", "Applied models that support decisions, products and operations."],
                ["Research & Development", "Work that moves from investigation to usable outcomes."],
              ].map(([title, text]) => (
                <li key={title} className="border-t border-line pt-4 first:border-0 first:pt-0">
                  <h2 className="font-semibold text-ink">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] items-start gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Where research meets real-world impact</h2>
            <p className="mt-5 text-base leading-8 text-muted">
              We are dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development. Our focus is not only on developing new technologies but on translating research outcomes into useful products, services, and solutions.
            </p>
            <ul className="mt-6 space-y-3 text-ink">
              {["Research-driven technology development", "Customized solutions for every sector", "Bridging academia and industry"].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-secondary mt-8">Learn More About Us</Link>
          </div>
          <div className="rounded-2xl bg-ink p-8 text-white">
            <p className="text-sm uppercase tracking-[0.16em] text-white/50">From idea to outcome</p>
            <p className="mt-4 font-serif text-3xl leading-snug">Ideas, examined carefully, then built into working solutions.</p>
            <p className="mt-5 text-sm leading-7 text-white/70">
              AstInnov works at the point where academic research and practical delivery meet, so partners receive technology that can be used, measured and improved.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto w-[min(1120px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">What We Do</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Our Areas of Expertise</h2>
            <p className="mt-4 text-muted">From AI-powered systems to robotics, our work spans the full spectrum of modern and emerging computing.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcons[service.id];
              return (
                <article key={service.id} className="card">
                  <div className="icon-wrap"><Icon /></div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{service.summary}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-[min(1120px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Who We Serve</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Solutions for Every Sector</h2>
            <p className="mt-4 text-muted">We undertake research initiatives, technology development, innovative projects and customized solutions for:</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector, i) => {
              const Icon = sectorIcons[i];
              return (
                <article key={sector.title} className="card text-center">
                  <div className="icon-wrap mx-auto"><Icon /></div>
                  <h3 className="text-lg font-semibold">{sector.title}</h3>
                  <p className="mt-2 text-sm text-muted">{sector.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] items-center gap-12 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-paper p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-teal">Partnership model</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-ink">Collaborate with a team that treats research as a working method.</p>
          </div>
          <div>
            <p className="eyebrow">Our Belief</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Progress through collaboration</h2>
            <p className="mt-5 text-base leading-8 text-muted">
              We believe meaningful technological progress comes through collaboration. By building strong connections with universities, research institutions, industry partners, and public and private sector organizations, we bridge the gap between academic research and practical implementation.
            </p>
            <Link href="/research#collaborate" className="btn btn-primary mt-8">Collaborate With Us</Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
