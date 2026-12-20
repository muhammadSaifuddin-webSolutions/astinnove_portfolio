import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { IconChat, IconGlobe, IconMail, IconPhone, IconPin } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with AstInnov for research collaborations, AI solutions and technology projects.",
};

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: IconMail },
  { label: "Phone", value: site.phone, href: site.phoneHref, icon: IconPhone },
  { label: "WhatsApp", value: "Chat on WhatsApp", href: site.whatsapp, icon: IconChat, external: true },
  { label: "Location", value: site.location, icon: IconPin },
  { label: "Website", value: "www.astinnov.com", href: site.url, icon: IconGlobe, external: true },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumb="Contact"
        title="Get in"
        highlight="Touch"
        text="Have a project, research idea or partnership in mind? We'd love to hear from you."
        primaryHref={`mailto:${site.email}`}
        primaryLabel="Email Us"
        secondaryHref={site.whatsapp}
        secondaryLabel="WhatsApp"
        leftStats={[
          { value: "Mail", label: "Write to Us" },
          { value: "Call", label: "Speak With Us" },
        ]}
        rightStats={[
          { value: "PK", label: site.location },
          { value: "Chat", label: "WhatsApp" },
        ]}
        cards={[
          { title: "Projects", text: "Share a product idea, AI system or custom software requirement." },
          { title: "Research", text: "Propose a collaboration with academia, industry or the public sector." },
          { title: "Partnerships", text: "Talk with the team about a longer-term technology partnership." },
        ]}
        imageSrc="/assets/heroes/contact.jpg"
        imageAlt="Laptop and phone on a desk with lime accent lighting"
      />
      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Contact Information</p>
            <h2 className="font-serif text-4xl tracking-tight text-white">
              Let&apos;s build something <span className="italic text-lime">intelligent</span>
            </h2>
            <div className="mt-8 space-y-5">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="icon-wrap mb-0"><item.icon /></div>
                  <div>
                    <h3 className="font-semibold text-white">{item.label}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-white/55 hover:text-lime"
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-white/55">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
