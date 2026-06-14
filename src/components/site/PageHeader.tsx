import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface Crumb { to?: string; label: string }

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  crumbs?: Crumb[];
}

export function PageHeader({ eyebrow, title, subtitle, crumbs }: Props) {
  return (
    <section className="border-b border-brand-primary/5 bg-gradient-to-b from-brand-surface to-background">
      <div className="container-tight py-16 md:py-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-muted">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.to ? (
                    <Link to={c.to} className="hover:text-brand-accent">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-brand-primary font-medium">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="size-3" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          {eyebrow && (
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
              {eyebrow}
            </div>
          )}
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] max-w-3xl text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg text-brand-muted max-w-2xl leading-relaxed">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
