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
        title="About AstInnov"
        text="An emerging technology and innovation company advancing Computing, IT, Artificial Intelligence and R&D."
      />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Applied Sciences & Technological Innovations</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Transforming Ideas into Intelligent Solutions</h2>
            <p className="mt-5 leading-8 text-muted">
              <strong className="text-ink">AstInnov</strong> stands for <strong className="text-ink">Applied Sciences and Technological Innovations</strong>. We are an emerging technology and innovation company dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development (R&D). We bring together research, technology, and practical innovation to develop intelligent solutions that address real-world challenges and create meaningful impact.
            </p>
            <p className="mt-4 leading-8 text-muted">
              Our work spans AI-powered systems, software and application development, intelligent automation, computer vision, machine learning, data-driven technologies, robotics, and emerging areas of computing. We undertake research initiatives, technology development, innovative projects, and customized solutions for academia, industry, businesses, and government organizations.
            </p>
          </div>
          <div className="rounded-2xl bg-ink p-8 text-white">
            <p className="text-sm uppercase tracking-[0.16em] text-white/50">Identity</p>
            <p className="mt-4 font-serif text-3xl leading-snug">Applied sciences, put to work through technology.</p>
            <p className="mt-5 text-sm leading-7 text-white/70">
              The company name is a statement of method: investigate carefully, then build what can be used.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] gap-5 md:grid-cols-2">
          <article className="card p-8">
            <div className="icon-wrap"><IconTarget /></div>
            <h3 className="font-serif text-2xl">Our Mission</h3>
            <p className="mt-3 leading-8 text-muted">
              To bridge the gap between academic research and practical implementation by developing intelligent solutions that address real-world challenges, and by translating research outcomes into useful products, services, and solutions.
            </p>
          </article>
          <article className="card p-8">
            <div className="icon-wrap"><IconBulb /></div>
            <h3 className="font-serif text-2xl">Our Vision</h3>
            <p className="mt-3 leading-8 text-muted">
              To contribute to a smarter, more connected, and technology-driven future through research, development, and innovation.
            </p>
          </article>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-[min(1120px,92%)]">
          <div className="mb-12 text-center">
            <p className="eyebrow">Our Values</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">What Drives Us</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="card">
                <div className="icon-wrap"><value.icon /></div>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Our Approach</p>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">From research to real solutions</h2>
            <p className="mt-5 leading-8 text-muted">
              We believe that meaningful technological progress comes through collaboration. By building strong connections with universities, research institutions, industry partners, and public and private sector organizations, we aim to bridge the gap between academic research and practical implementation.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Collaborative research with academia",
                "Practical, deployable technology",
                "Tailored solutions for each partner",
                "Commitment to long-term impact",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-8">
            <p className="text-sm uppercase tracking-[0.16em] text-teal">Working relationship</p>
            <p className="mt-4 font-serif text-3xl leading-snug">Academia and industry, connected through delivery.</p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
