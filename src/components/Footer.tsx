import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-midnight">
      <div className="mx-auto w-[min(1180px,92%)] py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
              <strong className="font-medium text-white">Applied Sciences & Technological Innovations.</strong>{" "}
              Transforming ideas into intelligent solutions through research, development and innovation in Computing, IT and Artificial Intelligence.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Company</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-lime">About Us</Link></li>
              <li><Link href="/research" className="hover:text-lime">Research & R&D</Link></li>
              <li><Link href="/research#collaborate" className="hover:text-lime">Collaborations</Link></li>
              <li><Link href="/contact" className="hover:text-lime">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Services</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/services#ai" className="hover:text-lime">AI Systems</Link></li>
              <li><Link href="/services#software" className="hover:text-lime">Software Development</Link></li>
              <li><Link href="/services#automation" className="hover:text-lime">Intelligent Automation</Link></li>
              <li><Link href="/services#vision" className="hover:text-lime">Computer Vision</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/40">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href={`mailto:${site.email}`} className="hover:text-lime">{site.email}</a></li>
              <li><a href={site.phoneHref} className="hover:text-lime">{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-lime">WhatsApp</a></li>
              <li><Link href="/contact" className="hover:text-lime">{site.location}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/40">
          <span>© 2026 AstInnov. All rights reserved.</span>
          <span>Research · Development · Innovation</span>
        </div>
      </div>
    </footer>
  );
}
