import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site-data";
import { Mail, Phone, MapPin } from "lucide-react";
import { SocialIcons } from "./SocialIcons";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-primary-foreground mt-24">
      <div className="container-tight py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <BrandLogo size="sm" className="mb-5" />
          <p className="text-white/60 text-sm leading-relaxed">
            Indore's founder-led coaching institute for JEE, NEET and Foundation aspirants — built on small batches, scientific pedagogy and personal mentorship.
          </p>
          <div className="mt-6">
            <SocialIcons variant="light" />
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-white/50 mb-4 font-sans">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li><Link to="/about" className="hover:text-brand-accent">About Us</Link></li>
            <li><Link to="/courses" className="hover:text-brand-accent">Courses</Link></li>
            <li><Link to="/results" className="hover:text-brand-accent">Results</Link></li>
            <li><Link to="/faculty" className="hover:text-brand-accent">Faculty</Link></li>
            <li><Link to="/blog" className="hover:text-brand-accent">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent">Contact</Link></li>
          </ul>
        </nav>

        <address className="not-italic">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-white/50 mb-4 font-sans">
            Reach us
          </h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-3"><MapPin className="size-4 shrink-0 mt-0.5 text-brand-accent" /><span>{SITE.address}</span></li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 mt-0.5 text-brand-accent" />
              <span className="flex flex-col">
                <a href={`tel:+91${SITE.phonePrimary}`} className="hover:text-brand-accent">{SITE.phoneDisplayPrimary}</a>
                <a href={`tel:+91${SITE.phoneSecondary}`} className="hover:text-brand-accent">{SITE.phoneDisplaySecondary}</a>
              </span>
            </li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 mt-0.5 text-brand-accent" /><a href={`mailto:${SITE.email}`} className="hover:text-brand-accent break-all">{SITE.email}</a></li>
          </ul>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-tight py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-6 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-brand-accent">Privacy</a>
            <a href="#" className="hover:text-brand-accent">Terms</a>
            <a href="/sitemap.xml" className="hover:text-brand-accent">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
