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
        title="Get in Touch"
        text="Have a project, research idea or partnership in mind? We'd love to hear from you."
      />
      <section className="py-20">
        <div className="mx-auto grid w-[min(1120px,92%)] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Contact Information</p>
            <h2 className="font-serif text-3xl tracking-tight">Let&apos;s build something intelligent</h2>
            <div className="mt-8 space-y-5">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="icon-wrap mb-0"><item.icon /></div>
                  <div>
                    <h3 className="font-semibold">{item.label}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-muted hover:text-teal"
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted">{item.value}</p>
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
