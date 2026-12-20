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

      <section className="wrap grid gap-12 py-20 md:grid-cols-2">
        <div>
          <p className="badge">Applied Sciences & Technological Innovations</p>
          <h2 className="section-title text-[2.6rem]">
            Transforming Ideas into Intelligent Solutions
          </h2>
          <p className="mt-5 leading-8 text-muted">
            <strong className="text-ink">AstInnov</strong> stands for <strong className="text-ink">Applied Sciences and Technological Innovations</strong>. We are an emerging technology and innovation company dedicated to advancing the fields of Computing, Information Technology, Artificial Intelligence, and Research & Development (R&D). We bring together research, technology, and practical innovation to develop intelligent solutions that address real-world challenges and create meaningful impact.
          </p>
          <p className="mt-4 leading-8 text-muted">
            Our work spans AI-powered systems, software and application development, intelligent automation, computer vision, machine learning, data-driven technologies, robotics, and emerging areas of computing. We undertake research initiatives, technology development, innovative projects, and customized solutions for academia, industry, businesses, and government organizations.
          </p>
        </div>
        <div className="card p-8">
          <p className="text-sm uppercase tracking-[0.16em] text-accent">Identity</p>
          <p className="mt-4 text-3xl font-semibold leading-snug">Applied sciences, put to work through technology.</p>
          <p className="mt-5 text-sm leading-7 text-muted">
            The company name is a statement of method: investigate carefully, then build what can be used.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-5 py-10 md:grid-cols-2">
        <article className="card p-8">
          <div className="icon-wrap"><IconTarget /></div>
          <h3 className="text-3xl font-semibold">Our Mission</h3>
          <p className="mt-3 leading-8 text-muted">
            To bridge the gap between academic research and practical implementation by developing intelligent solutions that address real-world challenges, and by translating research outcomes into useful products, services, and solutions.
          </p>
        </article>
        <article className="card p-8">
          <div className="icon-wrap"><IconBulb /></div>
          <h3 className="text-3xl font-semibold">Our Vision</h3>
          <p className="mt-3 leading-8 text-muted">
            To contribute to a smarter, more connected, and technology-driven future through research, development, and innovation.
          </p>
        </article>
      </section>

      <section className="wrap py-20">
        <div className="mb-12 text-center">
          <p className="badge mx-auto">Our Values</p>
          <h2 className="section-title">What Drives Us</h2>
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
      </section>

      <CtaBanner />
    </main>
  );
}
