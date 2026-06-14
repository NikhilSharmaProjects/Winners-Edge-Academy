import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { BLOG_POSTS, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: `Blog — ${SITE.name}` },
      { name: "description", content: "Strategy, study plans, mental-prep guides and curriculum deep-dives for JEE and NEET aspirants." },
      { property: "og:title", content: `Blog — ${SITE.name}` },
      { property: "og:description", content: "Strategy, study plans, mental-prep guides and curriculum deep-dives for JEE and NEET aspirants." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={<>Strategy, science and <i className="text-brand-accent">stories.</i></>}
        subtitle="Practical guides and frameworks from our faculty and mentors — the kind of advice we wish every aspirant heard early."
        crumbs={[{ to: "/", label: "Home" }, { label: "Blog" }]}
      />
      <section className="container-tight py-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group block h-full rounded-2xl overflow-hidden border border-brand-primary/5 bg-background hover:border-brand-accent/30 hover:-translate-y-1 transition-all"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-brand-primary via-brand-primary to-brand-accent relative">
                <div className="absolute inset-0 grid place-items-center font-serif text-white/20 text-7xl select-none">
                  {p.title.split(" ")[0]}
                </div>
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest rounded-full">{p.category}</div>
              </div>
              <div className="p-6">
                <div className="text-xs text-brand-muted mb-2">{new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {p.readTime}</div>
                <h2 className="font-serif text-xl leading-snug mb-3 group-hover:text-brand-accent transition-colors">{p.title}</h2>
                <p className="text-sm text-brand-muted leading-relaxed">{p.excerpt}</p>
                <div className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-accent flex items-center gap-1.5">
                  Read article <ArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
