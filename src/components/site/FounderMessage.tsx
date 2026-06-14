import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { FOUNDER } from "@/lib/site-data";

export function FounderMessage() {
  return (
    <section className="bg-brand-surface py-24">
      <div className="container-tight grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-brand-primary ring-1 ring-brand-primary/10">
              <img
                src="/image.png"
                alt={`${FOUNDER.name}, ${FOUNDER.designation} of Winners Edge Academy`}
                className="size-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-brand-accent text-white px-5 py-4 rounded-2xl shadow-xl max-w-[200px]">
              <div className="font-serif text-2xl leading-none">25+ yrs</div>
              <div className="text-[10px] uppercase tracking-widest font-bold mt-1">
                Mentoring Excellence
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
              Message From The Founder
            </div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
              "Every student deserves a <i className="text-brand-accent">mentor</i>, not just a
              teacher."
            </h2>
            <Quote className="size-7 text-brand-accent/40 mb-4" />
            <p className="text-brand-muted leading-relaxed text-lg">{FOUNDER.message}</p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-background border border-brand-primary/5">
                <div className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-2">
                  Our Mission
                </div>
                <p className="text-sm text-brand-muted leading-relaxed">{FOUNDER.mission}</p>
              </div>
              <div className="p-5 rounded-xl bg-background border border-brand-primary/5">
                <div className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-2">
                  Our Vision
                </div>
                <p className="text-sm text-brand-muted leading-relaxed">{FOUNDER.vision}</p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-brand-primary/10">
              <div>
                <div className="font-serif text-xl">{FOUNDER.name}</div>
                <div className="text-xs uppercase tracking-widest font-bold text-brand-accent">
                  {FOUNDER.designation}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
