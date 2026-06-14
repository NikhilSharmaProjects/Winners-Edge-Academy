import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { COURSES, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: `Courses — ${SITE.name}` },
      {
        name: "description",
        content:
          "JEE Main, JEE Advanced, NEET, school programs, government exam preparation and skill development courses in Indore.",
      },
      { name: "keywords", content: COURSES.flatMap((course) => course.keywords).join(", ") },
      { property: "og:title", content: `Courses — ${SITE.name}` },
      {
        property: "og:description",
        content:
          "JEE Main, JEE Advanced, NEET, school programs, government exam preparation and skill development courses in Indore.",
      },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: COURSES.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `/courses/${c.slug}`,
            name: c.title,
          })),
        }),
      },
    ],
  }),
  component: CoursesIndex,
});

function CoursesIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title={
          <>
            Programs that match your <i className="text-brand-accent">ambition.</i>
          </>
        }
        subtitle="Choose from our flagship two-year tracks or our final-mile sprints — each one engineered with diagnostics, mentorship and a culture of accountability."
        crumbs={[{ to: "/", label: "Home" }, { label: "Courses" }]}
      />

      <section className="container-tight py-20 grid md:grid-cols-2 gap-6">
        {COURSES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <Link
              to="/courses/$slug"
              params={{ slug: c.slug }}
              className="group block h-full p-8 md:p-10 rounded-3xl border border-brand-primary/5 bg-background hover:border-brand-accent/30 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">
                  {c.badge}
                </span>
                <ArrowRight className="size-5 text-brand-muted group-hover:text-brand-accent group-hover:translate-x-1 transition-all" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl mb-3">{c.title}</h2>
              <p className="text-brand-muted leading-relaxed mb-6">{c.tagline}</p>
              <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-widest text-brand-muted pt-6 border-t border-brand-primary/10">
                <span className="flex items-center gap-2">
                  <Clock className="size-3.5" />
                  {c.duration}
                </span>
                <span className="flex items-center gap-2">
                  <Layers className="size-3.5" />
                  {c.mode}
                </span>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent">
                Explore details{" "}
                <ArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
