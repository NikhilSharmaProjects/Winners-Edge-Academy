import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { TESTIMONIALS, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: `Testimonials — ${SITE.name}` },
      { name: "description", content: "Real stories from Winners Edge alumni who cracked JEE, NEET and NTSE with top ranks." },
      { property: "og:title", content: `Testimonials — ${SITE.name}` },
      { property: "og:description", content: "Real stories from Winners Edge alumni who cracked JEE, NEET and NTSE with top ranks." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Voices"
        title={<>What our <i className="text-brand-accent">alumni</i> say.</>}
        subtitle="Each rank tells a story. Here are a few of them — unfiltered, in their own words."
        crumbs={[{ to: "/", label: "Home" }, { label: "Testimonials" }]}
      />
      <section className="container-tight py-20 grid md:grid-cols-2 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <figure className="p-8 md:p-10 rounded-2xl bg-brand-surface border border-brand-primary/5 h-full">
              <Quote className="size-8 text-brand-accent mb-6" />
              <blockquote className="font-serif text-xl md:text-2xl leading-relaxed italic text-brand-primary">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-brand-primary/10 flex items-center gap-4">
                <div className="size-12 rounded-full bg-brand-primary text-white grid place-items-center font-serif">{t.initials}</div>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-xs uppercase tracking-widest text-brand-accent font-bold">{t.achievement}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </section>
    </>
  );
}
