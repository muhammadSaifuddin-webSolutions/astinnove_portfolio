import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-bg pb-8 pt-6">
      <div className="wrap">
        <div className="grid gap-10 rounded-[2rem] border border-black/5 bg-white px-4 py-12 md:grid-cols-2 lg:grid-cols-4 md:px-6">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              <strong className="font-medium text-ink">Applied Sciences & Technological Innovations.</strong>{" "}
              Transforming ideas into intelligent solutions through research, development and innovation.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-muted">Company</h4>
            <ul className="space-y-2.5 text-sm text-ink/70">
              <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
              <li><Link href="/research" className="hover:text-accent">Research & R&D</Link></li>
              <li><Link href="/works" className="hover:text-accent">Works</Link></li>
              <li><Link href="/pricing" className="hover:text-accent">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-muted">Services</h4>
            <ul className="space-y-2.5 text-sm text-ink/70">
              <li><Link href="/services#ai" className="hover:text-accent">AI Systems</Link></li>
              <li><Link href="/services#software" className="hover:text-accent">Software Development</Link></li>
              <li><Link href="/services#automation" className="hover:text-accent">Intelligent Automation</Link></li>
              <li><Link href="/services#vision" className="hover:text-accent">Computer Vision</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-muted">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm text-ink/70">
              <li><a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></li>
              <li><a href={site.phoneHref} className="hover:text-accent">{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-accent">WhatsApp</a></li>
              <li><Link href="/contact" className="hover:text-accent">{site.location}</Link></li>
            </ul>
          </div>
        </div>
        <div className="giant-word mt-8">ASTINNOV</div>
        <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm text-muted">
          <span>© 2026 AstInnov. All rights reserved.</span>
          <span>Research · Development · Innovation</span>
        </div>
      </div>
    </footer>
  );
}
