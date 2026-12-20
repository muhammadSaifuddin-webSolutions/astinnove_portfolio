import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { IconBulb, IconFlask, IconGlobe, IconTarget, IconUsers } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about AstInnov, our mission, vision and values in Computing, AI and R&D.",
};

const values = [
  { title: "Research First", text: "Every solution is grounded in rigorous research and evidence.", icon: IconFlask },
  { title: "Collaboration", text: "Progress comes from strong partnerships across sectors.", icon: IconUsers },
  { title: "Innovation", text: "We explore emerging technologies to create what's next.", icon: IconBulb },
  { title: "Real Impact", text: "We build technology that solves problems and creates value.", icon: IconGlobe },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumb="About"
        title="About"
        highlight="AstInnov"
        text="An emerging technology and innovation company advancing Computing, IT, Artificial Intelligence and R&D."
        primaryHref="/contact"
        primaryLabel="Partner With Us"
        secondaryHref="/services"
        secondaryLabel="Explore Our Work"
        leftStats={[
          { value: "AI", label: "Applied Research" },
          { value: "R&D", label: "Core Practice" },
        ]}
        rightStats={[
          { value: "4+", label: "Sectors Served" },
          { value: "6", label: "Practice Areas" },
        ]}
        cards={[
          { title: "Our Mission", text: "Bridge academic research and practical implementation with intelligent solutions." },
          { title: "Our Vision", text: "Contribute to a smarter, more connected and technology-driven future." },
          { title: "Our Values", text: "Research first, collaboration, innovation and real-world impact." },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Applied Sciences & Technological Innovations</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              Transforming Ideas into <span className="italic text-lime">Intelligent Solutions</span>
            </h2>
            <p className="mt-5 leading-8 text-white/60">
              <strong className="text-white">AstInnov</strong> stands for <strong className="text-white">Applied Sciences and Technological Innovations</strong>. We are an emerging technology and innovation company dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development (R&D). We bring together research, technology, and practical innovation to develop intelligent solutions that address real-world challenges and create meaningful impact.
            </p>
            <p className="mt-4 leading-8 text-white/60">
              Our work spans AI-powered systems, software and application development, intelligent automation, computer vision, machine learning, data-driven technologies, robotics, and emerging areas of computing. We undertake research initiatives, technology development, innovative projects, and customized solutions for academia, industry, businesses, and government organizations.
            </p>
          </div>
          <div className="card p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-lime">Identity</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-white">Applied sciences, put to work through technology.</p>
            <p className="mt-5 text-sm leading-7 text-white/55">
              The company name is a statement of method: investigate carefully, then build what can be used.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 md:grid-cols-2">
          <article className="card p-8">
            <div className="icon-wrap"><IconTarget /></div>
            <h3 className="font-serif text-3xl text-white">Our Mission</h3>
            <p className="mt-3 leading-8 text-white/60">
              To bridge the gap between academic research and practical implementation by developing intelligent solutions that address real-world challenges, and by translating research outcomes into useful products, services, and solutions.
            </p>
          </article>
          <article className="card p-8">
            <div className="icon-wrap"><IconBulb /></div>
            <h3 className="font-serif text-3xl text-white">Our Vision</h3>
            <p className="mt-3 leading-8 text-white/60">
              To contribute to a smarter, more connected, and technology-driven future through research, development, and innovation.
            </p>
          </article>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-[min(1180px,92%)]">
          <div className="mb-12 text-center">
            <p className="eyebrow">Our Values</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">What Drives Us</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="card">
                <div className="icon-wrap"><value.icon /></div>
                <h3 className="text-lg font-semibold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/55">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Our Approach</p>
            <h2 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              From research to <span className="italic text-lime">real solutions</span>
            </h2>
            <p className="mt-5 leading-8 text-white/60">
              We believe that meaningful technological progress comes through collaboration. By building strong connections with universities, research institutions, industry partners, and public and private sector organizations, we aim to bridge the gap between academic research and practical implementation.
            </p>
            <ul className="mt-6 space-y-3 text-white/105">
              {[
                "Collaborative research with academia",
                "Practical, deployable technology",
                "Tailored solutions for each partner",
                "Commitment to long-term impact",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-lime">Working relationship</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-white">Academia and industry, connected through delivery.</p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
