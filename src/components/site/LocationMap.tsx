import { Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site-data";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  compact?: boolean;
};

export function LocationMap({
  eyebrow = "Find Us",
  title,
  description = "Visit the campus, locate us on Google Maps, and plan your visit with a single tap.",
  compact = false,
}: Props) {
  return (
    <section
      aria-labelledby="location-map-heading"
      className={compact ? "container-tight py-0" : "container-tight py-24"}
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-2">
              {eyebrow}
            </div>
            <h2 id="location-map-heading" className="font-serif text-3xl md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm md:text-base text-brand-muted max-w-xl leading-relaxed">
              {description}
            </p>
          </div>
          <a
            href={SITE.mapDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors self-start md:self-auto"
          >
            <Navigation className="size-4" /> Get Directions
          </a>
        </div>
        <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-brand-primary/10 shadow-lg bg-brand-surface">
          <iframe
            src={SITE.mapEmbed}
            title={`${SITE.name} — Indore location map`}
            loading="lazy"
            className="size-full"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Reveal>
    </section>
  );
}
