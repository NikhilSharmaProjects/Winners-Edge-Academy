import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { SocialIcons } from "./SocialIcons";
import { BrandLogo } from "./BrandLogo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/results", label: "Results" },
  { to: "/faculty", label: "Faculty" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-background/80 backdrop-blur-md transition-shadow ${
        scrolled ? "border-b border-brand-primary/10" : "border-b border-transparent"
      }`}
    >
      <div className="hidden md:block bg-brand-primary text-white/80 text-xs">
        <div className="container-tight flex items-center justify-between py-2">
          <a href={`tel:+91${SITE.phonePrimary}`} className="inline-flex items-center gap-2 hover:text-brand-accent">
            <Phone className="size-3.5" /> {SITE.phoneDisplayPrimary} · {SITE.phoneDisplaySecondary}
          </a>
          <SocialIcons variant="light" size="sm" />
        </div>
      </div>
      <nav
        aria-label="Primary"
        className="container-tight flex items-center justify-between py-4"
      >
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
          <BrandLogo size="md" showWordmark={false} />
          <span className="font-serif font-bold text-xl tracking-tight hidden sm:inline">{SITE.shortName}</span>
        </Link>

        <div className="hidden lg:flex items-center gap-7 text-[13px] font-semibold uppercase tracking-wider">
          {NAV.slice(1, -1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/80 hover:text-brand-accent transition-colors"
              activeProps={{ className: "text-brand-accent" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-brand-primary text-primary-foreground px-5 py-2.5 rounded-full hover:bg-brand-accent transition-colors"
          >
            Enquire Now
          </Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-brand-primary/10 bg-background">
          <div className="container-tight py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider hover:bg-brand-surface"
                activeProps={{ className: "text-brand-accent bg-brand-surface" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="px-3 pt-4 mt-2 border-t border-brand-primary/10 flex items-center justify-between">
              <a href={`tel:+91${SITE.phonePrimary}`} className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                Call {SITE.phoneDisplayPrimary}
              </a>
              <SocialIcons size="sm" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
