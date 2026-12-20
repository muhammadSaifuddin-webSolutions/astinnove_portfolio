import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import {
  IconBot,
  IconBrain,
  IconBuilding,
  IconCap,
  IconChart,
  IconChip,
  IconEye,
  IconFlask,
  IconGear,
  IconLandmark,
  IconTarget,
} from "@/components/Icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Research & R&D",
  description: "AstInnov research initiatives, innovation projects and collaborations with academia, industry and government.",
};

const activities = [
  { title: "Research Initiatives", text: "Applied and fundamental research in AI, computing and emerging technologies.", icon: IconFlask },
  { title: "Technology Development", text: "Building new technologies, prototypes and proof-of-concepts.", icon: IconChip },
  { title: "Innovative Projects", text: "Bold, interdisciplinary projects that explore new possibilities.", icon: IconBrain },
  { title: "Customized Solutions", text: "Tailored solutions designed around each partner's needs.", icon: IconTarget },
];

const domains = [
  { title: "Artificial Intelligence", text: "Deep learning, NLP, generative AI and intelligent reasoning systems.", icon: IconBrain },
  { title: "Computer Vision", text: "Visual recognition, scene understanding and video intelligence.", icon: IconEye },
  { title: "Machine Learning & Data Science", text: "Predictive analytics, big data and data-driven decision systems.", icon: IconChart },
  { title: "Robotics", text: "Autonomous systems, robot perception and human-robot interaction.", icon: IconBot },
  { title: "Intelligent Automation", text: "Smart systems that automate complex, knowledge-based tasks.", icon: IconGear },
  { title: "Emerging Computing", text: "Edge computing, IoT and next-generation computing paradigms.", icon: IconChip },
];

const partners = [
  { title: "Universities", icon: IconCap },
  { title: "Research Institutes", icon: IconFlask },
  { title: "Industry Partners", icon: IconBuilding },
  { title: "Public Sector", icon: IconLandmark },
];

export default function ResearchPage() {
  return (
    <main>
      <PageHero
        crumb="Research & R&D"
        title="Research &"
        highlight="Development"
        text="Advancing knowledge and translating research outcomes into practical products, services and solutions."
        primaryHref="/contact"
        primaryLabel="Propose a Collaboration"
        secondaryHref="/about"
        secondaryLabel="About AstInnov"
        leftStats={[
          { value: "R&D", label: "Research Driven" },
          { value: "AI", label: "Focus Domain" },
        ]}
        rightStats={[
          { value: "6", label: "Research Domains" },
          { value: "4", label: "Partner Types" },
        ]}
        cards={[
          { title: "Research Initiatives", text: "Applied and fundamental work in AI, computing and emerging technologies." },
          { title: "Technology Development", text: "Prototypes and proof-of-concepts that move ideas into usable systems." },
          { title: "Collaborations", text: "Joint work with universities, industry, institutes and the public sector." },
        ]}
      />

      <section className="wrap py-20">
        <div className="mb-12 text-center">
          <p className="badge mx-auto">What We Undertake</p>
          <h2 className="section-title">Research & Innovation Activities</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((item) => (
            <article key={item.title} className="card">
              <div className="icon-wrap"><item.icon /></div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <div className="mb-12 text-center">
          <p className="badge mx-auto">Focus Areas</p>
          <h2 className="section-title">Our Research Domains</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((item) => (
            <article key={item.title} className="card">
              <div className="icon-wrap"><item.icon /></div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="collaborate" className="wrap grid scroll-mt-28 gap-12 py-20 lg:grid-cols-2">
        <div>
          <p className="badge">Collaborations</p>
          <h2 className="section-title text-[2.6rem]">Bridging research and practice</h2>
          <p className="mt-5 leading-8 text-muted">
            We believe meaningful technological progress comes through collaboration. We build strong connections with universities, research institutions, industry partners, and public and private sector organizations.
          </p>
          <ul className="mt-6 space-y-3 text-ink/75">
            {[
              "Joint research projects & publications",
              "Industry–academia partnerships",
              "Student internships & research supervision",
              "Technology transfer & commercialization",
              "Government & public-sector innovation programs",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary mt-8">Propose a Collaboration</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {partners.map((partner) => (
            <article key={partner.title} className="card text-center">
              <div className="icon-wrap mx-auto"><partner.icon /></div>
              <h3 className="font-semibold">{partner.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
