import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import {
  IconBriefcase,
  IconBuilding,
  IconCap,
  IconLandmark,
  serviceIcons,
} from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { sectors, services } from "@/lib/site";

const sectorIcons = [IconCap, IconBuilding, IconBriefcase, IconLandmark];

export default function HomePage() {
  return (
    <main>
      <PageHero
        eyebrow="Applied Sciences & Technological Innovations"
        title="Transforming ideas into"
        highlight="intelligent solutions."
        highlightBlock
        text="We bring together research, technology and practical innovation to build intelligent solutions for real-world challenges."
        primaryHref="/services"
        primaryLabel="Explore Our Work"
        secondaryHref="/contact"
        secondaryLabel="Partner With Us"
        leftStats={[
          { value: "AI", label: "Powered Systems" },
          { value: "R&D", label: "Research Driven" },
        ]}
        rightStats={[
          { value: "4+", label: "Sectors Served" },
          { value: "6", label: "Practice Areas" },
        ]}
        imageSrc="/assets/heroes/home.jpg"
        imageAlt="AstInnov research workspace with a neural network display"
        cards={[
          { title: "Computing & IT", text: "Reliable systems for organisations that need durable technology." },
          { title: "Artificial Intelligence", text: "Applied models that support decisions, products and operations." },
          { title: "Research & Development", text: "Work that moves from investigation to usable outcomes." },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] items-start gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              Where research meets <span className="italic text-lime">real-world impact</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-white/60">
              We are dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development. Our focus is not only on developing new technologies but on translating research outcomes into useful products, services, and solutions.
            </p>
            <ul className="mt-6 space-y-3 text-white/105">
              {["Research-driven technology development", "Customized solutions for every sector", "Bridging academia and industry"].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-secondary mt-8">Learn More About Us</Link>
          </div>
          <div className="card p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-lime">From idea to outcome</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-white">Ideas, examined carefully, then built into working solutions.</p>
            <p className="mt-5 text-sm leading-7 text-white/55">
              AstInnov works at the point where academic research and practical delivery meet, so partners receive technology that can be used, measured and improved.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-20">
        <div className="mx-auto w-[min(1180px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">What We Do</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">Our Areas of Expertise</h2>
            <p className="mt-4 text-white/55">From AI-powered systems to robotics, our work spans the full spectrum of modern and emerging computing.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcons[service.id];
              return (
                <article key={service.id} className="card">
                  <div className="icon-wrap"><Icon /></div>
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/55">{service.summary}</p>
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
        <div className="mx-auto w-[min(1180px,92%)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Who We Serve</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">Solutions for Every Sector</h2>
            <p className="mt-4 text-white/55">We undertake research initiatives, technology development, innovative projects and customized solutions for:</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector, i) => {
              const Icon = sectorIcons[i];
              return (
                <article key={sector.title} className="card text-center">
                  <div className="icon-wrap mx-auto"><Icon /></div>
                  <h3 className="text-lg font-semibold text-white">{sector.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{sector.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] items-center gap-12 md:grid-cols-2">
          <div className="card p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-lime">Partnership model</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-white">Collaborate with a team that treats research as a working method.</p>
          </div>
          <div>
            <p className="eyebrow">Our Belief</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              Progress through <span className="italic text-lime">collaboration</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-white/60">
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
