import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${SITE.name}` },
      { name: "description", content: `Discover the philosophy, history and mentorship-first culture behind ${SITE.name}.` },
      { property: "og:title", content: `About — ${SITE.name}` },
      { property: "og:description", content: `Discover the philosophy, history and mentorship-first culture behind ${SITE.name}.` },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={<>Engineered for <i className="text-brand-accent">academic ambition.</i></>}
        subtitle="Winners Edge Academy is an Indore-based institute built around diagnostics, mentorship and conceptual depth for serious JEE, NEET and school exam aspirants."
        crumbs={[{ to: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="container-tight py-20 grid lg:grid-cols-[1fr_1.4fr] gap-16">
        <Reveal>
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">Our <i className="text-brand-accent">philosophy.</i></h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-brand-muted leading-relaxed">
          <p>We built Winners Edge on a simple conviction: ambitious students need clear teaching, close mentorship and a plan that turns effort into measurable progress.</p>
          <p>Every program is built on three pillars — diagnostic precision that finds your real weak spots, faculty depth that explains the why before the how, and human mentorship that keeps you accountable through the long preparation arc.</p>
          <p>The goal is not slogans or inflated claims. It is consistent improvement, better ranks, and students who understand what they are doing.</p>
        </Reveal>
      </section>

      <section className="bg-brand-surface py-20">
        <div className="container-tight grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-primary/5 ring-1 ring-brand-primary/5 rounded-2xl overflow-hidden">
          {[
            { v: "12,000+", l: "Students mentored" },
            { v: "600+", l: "JEE selections" },
            { v: "500+", l: "NEET selections" },
            { v: "25+", l: "Years of experience" },
          ].map((s) => (
            <div key={s.l} className="bg-background p-8 text-center">
              <div className="font-serif text-4xl text-brand-primary">{s.v}</div>
              <div className="text-[10px] uppercase tracking-widest text-brand-muted font-bold mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-tight py-20">
        <Reveal>
          <h2 className="font-serif text-3xl md:text-4xl mb-12">Three commitments we make to every student.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: "01", t: "Personal accountability", b: "Every student gets a named mentor who tracks weekly progress, calls home and intervenes early." },
            { n: "02", t: "Honest diagnostics", b: "We tell you what's working and what isn't — even when it's uncomfortable. Real data, real conversations." },
            { n: "03", t: "Sustainable rhythm", b: "Two years is a marathon. We protect your sleep, mindset and energy — not just your syllabus." },
          ].map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div className="p-8 rounded-2xl border border-brand-primary/5 bg-background h-full">
                <div className="text-brand-accent font-mono text-sm mb-6">{p.n}</div>
                <h3 className="font-serif text-xl mb-3">{p.t}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{p.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-tight pb-24">
        <Reveal>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 bg-brand-primary text-primary-foreground font-bold rounded-xl hover:bg-brand-accent transition-colors"
          >
            Visit our campus <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
