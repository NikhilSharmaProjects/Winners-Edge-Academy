import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { RESULTS, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: `Results & Toppers — ${SITE.name}` },
      { name: "description", content: "Meet the rankers and top scorers mentored at Winners Edge across JEE, NEET and NTSE." },
      { property: "og:title", content: `Results & Toppers — ${SITE.name}` },
      { property: "og:description", content: "Meet the rankers and top scorers mentored at Winners Edge across JEE, NEET and NTSE." },
      { property: "og:url", content: "/results" },
    ],
    links: [{ rel: "canonical", href: "/results" }],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Wall of Excellence"
        title={<>A decade of <i className="text-brand-accent">record-breaking</i> ranks.</>}
        subtitle="From AIIMS to IITs to global olympiads — our students consistently break records in the most competitive exams in the world."
        crumbs={[{ to: "/", label: "Home" }, { label: "Results" }]}
      />
      <section className="container-tight py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESULTS.map((r, i) => (
            <Reveal key={r.name + r.exam} delay={(i % 8) * 0.05}>
              <div className="bg-brand-surface rounded-2xl p-6 h-full hover:bg-brand-primary hover:text-white group transition-colors">
                <div className="text-xs font-mono uppercase tracking-widest text-brand-accent">{r.rank}</div>
                <div className="font-serif text-xl mt-4">{r.name}</div>
                <div className="text-xs text-brand-muted group-hover:text-white/60 mt-1">{r.exam}</div>
                <div className="text-xs mt-4 pt-4 border-t border-brand-primary/10 group-hover:border-white/10">{r.placed}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
