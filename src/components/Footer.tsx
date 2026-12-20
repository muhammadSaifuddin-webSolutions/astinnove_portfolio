import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto w-[min(1120px,92%)] py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              <strong className="font-medium text-white">Applied Sciences & Technological Innovations.</strong>{" "}
              Transforming ideas into intelligent solutions through research, development and innovation in Computing, IT and Artificial Intelligence.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Company</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/research" className="hover:text-white">Research & R&D</Link></li>
              <li><Link href="/research#collaborate" className="hover:text-white">Collaborations</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Services</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/services#ai" className="hover:text-white">AI Systems</Link></li>
              <li><Link href="/services#software" className="hover:text-white">Software Development</Link></li>
              <li><Link href="/services#automation" className="hover:text-white">Intelligent Automation</Link></li>
              <li><Link href="/services#vision" className="hover:text-white">Computer Vision</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
              <li><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li>
              <li><Link href="/contact" className="hover:text-white">{site.location}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50">
          <span>© {new Date().getFullYear()} AstInnov. All rights reserved.</span>
          <span>Research · Development · Innovation</span>
        </div>
      </div>
    </footer>
  );
}
