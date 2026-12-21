import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/home/FaqList";
import { ServiceAccordion } from "@/components/home/ServiceAccordion";
import { TestimonialSlider } from "@/components/home/TestimonialSlider";
import { IconBriefcase, IconBuilding, IconCap, IconCheck, IconLandmark } from "@/components/Icons";
import { awards, pricingPlans, processSteps, sectors, site, team } from "@/lib/site";

const sectorIcons = {
  Academia: IconCap,
  Industry: IconBuilding,
  Businesses: IconBriefcase,
  Government: IconLandmark,
} as const;

const features = [
  { title: "Outcome over Output", text: "We measure what matters: accuracy, latency, safety, and cost — then ship every sprint against those numbers." },
  { title: "Eval-First Reliability", text: "From day one, we run offline/online evals, safety tests, and tracing. You see how models perform — and why." },
  { title: "Secure by Design", text: "PII handling, least-privilege access, and audit trails built in. Enterprise-ready from the start." },
  { title: "Design-Led AI Experiences", text: "We craft prompts, interfaces, and guardrails that feel intuitive — so adoption rises and support tickets fall." },
];

const reasons = [
  { title: "Agent-Powered Workflows", text: "We design, build, and evaluate modern AI stacks — LLMs, vector search, and retrieval agents that execute and report with guardrails." },
  { title: "Human-Centered AI UX", text: "We turn ambiguous AI into production features your users trust — clear handoff to humans, and measurable outcomes." },
  { title: "Eval-First Quality", text: "We measure what matters: accuracy, latency, safety, and cost from day one. Our evals and dashboards keep models reliable and budgets predictable." },
  { title: "Secure by Design", text: "PII handling, least-privilege access, audit trails, and compliance workflows — AI that's safe, auditable, and enterprise-ready." },
  { title: "Private Knowledge RAG", text: "Accurate, retrieval-augmented generation — freshness, citations, and explainability built in." },
  { title: "Seamless Integrations", text: "Ship into your stack: Slack/Teams, CRMs, data warehouses with permissions and SLAs to turn insights into action — fast." },
];

export default function HomePage() {
  return (
    <main className="pb-10">
      <section className="px-1.5 pt-4">
        <div className="hero-shell wrap flex min-h-[420px] flex-col justify-end overflow-hidden px-4 py-12 md:px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/ui/hero-abstract.jpg" alt="" className="hero-bg" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f3d8c4]/90 via-[#f3d8c4]/40 to-[#f3d8c4]/10" />
          <div className="relative max-w-3xl">
            <p className="badge">✦ Research-Driven Agency</p>
            <h1 className="section-title">
              Transforming Ideas into
              <span className="block">Intelligent Solutions</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/65">
              From discovery to deployment, we bring research, technology and practical innovation together to build intelligent solutions for real-world challenges.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">Explore Services</Link>
              <Link href="/pricing" className="btn btn-secondary">View Pricing Plans</Link>
            </div>
          </div>
          <a href="#about" className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-2xl bg-card px-5 py-2 text-xs font-medium text-ink/70">
            Scroll for more ↓
          </a>
        </div>
      </section>

      <section id="about" className="wrap py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="badge">Who We Are</p>
            <h2 className="section-title max-w-xl">
              Where research meets
              <span className="block text-accent">real-world impact</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted md:text-base md:leading-8">
              We are dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development. Our focus is not only on developing new technologies but on translating research outcomes into useful products, services, and solutions.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Research-driven technology development",
                "Customized solutions for every sector",
                "Bridging academia and industry",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-ink md:text-base">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-secondary mt-8">Learn More About Us</Link>
          </div>
          <article className="card relative flex min-h-[380px] items-center justify-center overflow-hidden p-8 md:min-h-[460px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,114,34,0.16),transparent_62%)]" />
            <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
              <span className="absolute h-[78%] w-[78%] rounded-full border border-accent/10" />
              <span className="absolute h-[62%] w-[62%] rounded-full border border-accent/10" />
              <span className="absolute h-[46%] w-[46%] rounded-full border border-accent/10" />
            </div>
            <div className="relative grid h-[240px] w-[240px] place-items-center md:h-[300px] md:w-[300px]">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full drop-shadow-[0_0_18px_rgba(242,114,34,0.35)]" aria-hidden>
                <defs>
                  <linearGradient id="ideasImpactRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f27222" />
                    <stop offset="55%" stopColor="#f58a45" />
                    <stop offset="100%" stopColor="#f0c7ab" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="78" fill="none" stroke="rgba(242,114,34,0.12)" strokeWidth="22" />
                <circle cx="100" cy="100" r="78" fill="none" stroke="url(#ideasImpactRing)" strokeWidth="16" strokeLinecap="round" />
              </svg>
              <p className="relative text-center text-3xl font-semibold leading-tight md:text-4xl">
                Ideas
                <span className="mt-1 block text-accent">→ Impact</span>
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="overflow-hidden py-20">
        <div className="wrap mb-12 text-center">
          <p className="badge mx-auto">Who We Serve</p>
          <h2 className="section-title">Solutions for Every Sector</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
            We undertake research initiatives, technology development, innovative projects and customized solutions for:
          </p>
        </div>
        <div className="marquee marquee-cards px-2">
          {[...sectors, ...sectors].map((sector, i) => {
            const Icon = sectorIcons[sector.title];
            return (
              <article key={`${sector.title}-${i}`} className="card flex w-[250px] shrink-0 flex-col items-center px-6 py-8 text-center md:w-[280px]">
                <div className="icon-wrap">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold">{sector.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{sector.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="services" className="wrap grid gap-10 py-20 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="badge">• Services</p>
          <h2 className="section-title">End-to-End AI Services</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted">
            We turn ambiguous AI ideas into production features your users trust — combining strategy, design, engineering, and rigorous evaluation.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/ui/globe.jpg"
            alt="Dotted globe representing worldwide AI and technology services"
            className="mt-8 h-[260px] w-full max-w-md rounded-[1.6rem] object-cover md:h-[320px]"
          />
        </div>
        <ServiceAccordion />
      </section>

      <section id="process" className="wrap py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="badge">• Process</p>
            <h2 className="section-title">From Idea<br />to Production</h2>
          </div>
          <div className="flex gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-card">‹</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-btn-ink">›</span>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {processSteps.map((step) => (
            <article key={step.title} className="card min-h-[280px]">
              <div className="icon-wrap">{step.icon === "search" ? "⌕" : step.icon === "bolt" ? "⚡" : "➤"}</div>
              <h3 className="text-2xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{step.text}</p>
              <div className="mt-8 flex items-center justify-between text-xs text-muted">
                <span>{step.meta}</span>
                <span>{step.number}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <div className="mb-10 text-center">
          <p className="badge mx-auto">• Features</p>
          <h2 className="section-title">All Features in One</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {features.map((feature) => (
            <article key={feature.title} className="card min-h-[220px]">
              <h3 className="text-2xl font-semibold">{feature.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-20">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-4">
            {reasons.slice(0, 3).map((item) => (
              <article key={item.title} className="card">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-[1.6rem] bg-accent text-center text-sm font-semibold text-[#101820] shadow-[0_20px_40px_rgba(242,114,34,0.28)]">
            AstInnov
          </div>
          <div className="space-y-4">
            {reasons.slice(3).map((item) => (
              <article key={item.title} className="card">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="badge mx-auto">• Tools</p>
          <h2 className="section-title">We work with<br />powerful AI tools</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
            We design, build, and evaluate modern AI stacks — LLMs, vector databases, retrieval pipelines, and automation frameworks.
          </p>
        </div>
      </section>

      <section className="px-1.5 py-10">
        <div className="wrap overflow-hidden rounded-[2rem] bg-dark px-4 py-12 text-white md:px-6">
          <div className="text-center">
            <p className="badge border-white/10 bg-white/5">• Team Members</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">The Squad Shipping<br />Your AI</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article key={member.role} className={`overflow-hidden rounded-[1.5rem] bg-white/5 ${"featured" in member && member.featured ? "lg:row-span-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.image} alt="" className={`w-full object-cover ${"featured" in member && member.featured ? "h-72" : "h-44"}`} />
                <div className="p-4">
                  <h3 className="font-semibold">{member.role}</h3>
                  <p className="mt-1 text-sm text-white/55">{member.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-1.5 py-10">
        <div className="wrap overflow-hidden rounded-[2rem] bg-dark px-4 py-12 text-white md:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="badge border-white/10 bg-white/5">• Awards</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Human-centered AI, built for production</h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-white/60">
                We design and ship production AI that people trust. Clear UX, measurable quality, and decisions your stakeholders can stand behind.
              </p>
              <p className="mt-8 text-7xl font-semibold tracking-tight">6.0</p>
              <p className="text-accent">PRACTICE AREAS</p>
            </div>
          </div>
          <div className="mt-10 space-y-3">
            {awards.map((award) => (
              <div key={award.year} className="grid gap-3 rounded-2xl bg-white/5 px-5 py-4 md:grid-cols-3">
                <span>{award.org}</span>
                <span>{award.title}</span>
                <span className="md:text-right">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-10">
        <TestimonialSlider />
      </section>

      <section id="pricing" className="wrap py-20">
        <div className="grid gap-5 lg:grid-cols-2">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-[1.8rem] p-8 ${plan.featured ? "bg-dark text-white" : "bg-card text-ink shadow-sm"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm ${plan.featured ? "text-white/50" : "text-muted"}`}>{plan.name}</p>
                  <p className="mt-3 text-5xl font-semibold tracking-tight">{plan.price}</p>
                  <p className={`text-sm ${plan.featured ? "text-white/45" : "text-muted"}`}>{plan.period}</p>
                </div>
                <Link href="/contact" className={`btn ${plan.featured ? "btn-light" : "btn-primary"}`}>
                  Get Started
                </Link>
              </div>
              <p className={`mt-6 text-sm ${plan.featured ? "text-white/60" : "text-muted"}`}>{plan.detail}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {plan.includes.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-16 text-center">
          <p className="badge mx-auto">• FAQs</p>
          <h2 className="section-title">Frequently Asked<br />Questions</h2>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqList />
        </div>
      </section>

      <section id="contact" className="px-1.5 py-10">
        <div className="wrap relative overflow-hidden rounded-[2rem] px-4 py-12 md:px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/ui/contact-abstract.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#f3d8c4]/35" />
          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="badge">• Contact</p>
              <h2 className="section-title">Let&apos;s Build<br />Intelligent Things</h2>
              <div className="mt-10 space-y-3">
                <a href={`mailto:${site.email}`} className="card flex items-center gap-3">{site.email}</a>
                <a href={site.phoneHref} className="card flex items-center gap-3">{site.phone}</a>
              </div>
            </div>
            <ContactForm compact />
          </div>
        </div>
      </section>
    </main>
  );
}
