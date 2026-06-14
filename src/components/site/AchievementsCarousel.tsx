import { Trophy } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TESTIMONIALS } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function AchievementsCarousel() {
  return (
    <section className="container-tight py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <Reveal>
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">Student Achievements</div>
          <h2 className="font-serif text-4xl md:text-5xl max-w-xl leading-tight">
            Their stories, our <i className="text-brand-accent">pride.</i>
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {TESTIMONIALS.map((t) => (
              <CarouselItem key={t.name} className="pl-4 sm:basis-1/2 lg:basis-1/3">
                <article className="h-full bg-background rounded-2xl border border-brand-primary/10 overflow-hidden hover:border-brand-accent/40 hover:-translate-y-1 transition-all group">
                  <div className="relative aspect-[4/5] bg-gradient-to-br from-brand-primary to-brand-primary/80 grid place-items-center overflow-hidden">
                    <div className="font-serif text-7xl text-white/20">{t.initials}</div>
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      <Trophy className="size-3" /> {t.rank}
                    </div>
                    <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-brand-primary text-[10px] font-bold uppercase tracking-widest">
                      {t.exam}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="font-serif text-xl">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mt-1">{t.achievement}</div>
                    <p className="text-sm text-brand-muted mt-4 leading-relaxed italic">"{t.quote}"</p>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4" />
          <CarouselNext className="hidden sm:flex -right-4" />
        </Carousel>
      </Reveal>
    </section>
  );
}
