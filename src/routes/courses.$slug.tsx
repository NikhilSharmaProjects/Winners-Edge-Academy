import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Layers } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { COURSES, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = COURSES.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.course;
    if (!c) return { meta: [{ title: `Course — ${SITE.name}` }] };
    return {
      meta: [
        { title: `${c.title} — ${SITE.name}` },
        { name: "description", content: c.description },
        { name: "keywords", content: c.keywords.join(", ") },
        { property: "og:title", content: `${c.title} — ${SITE.name}` },
        { property: "og:description", content: c.description },
        { property: "og:url", content: `/courses/${c.slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `/courses/${c.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: c.title,
            description: c.description,
            keywords: c.keywords,
            provider: {
              "@type": "EducationalOrganization",
              name: SITE.name,
              sameAs: "/",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: c.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-tight py-32 text-center">
      <h1 className="font-serif text-4xl mb-4">Course not found</h1>
      <Link to="/courses" className="text-brand-accent font-bold uppercase text-xs tracking-widest">
        ← Back to courses
      </Link>
    </div>
  ),
  component: CourseDetail,
});

function CourseDetail() {
  const { course } = Route.useLoaderData();
  return (
    <>
      <PageHeader
        eyebrow={course.badge}
        title={course.title}
        subtitle={course.description}
        crumbs={[
          { to: "/", label: "Home" },
          { to: "/courses", label: "Courses" },
          { label: course.title },
        ]}
      />
      <section className="container-tight py-16 grid lg:grid-cols-[2fr_1fr] gap-16">
        <div className="space-y-16">
          <Reveal>
            <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-widest text-brand-muted pb-8 border-b border-brand-primary/10">
              <span className="flex items-center gap-2">
                <Clock className="size-4 text-brand-accent" />
                {course.duration}
              </span>
              <span className="flex items-center gap-2">
                <Layers className="size-4 text-brand-accent" />
                {course.mode}
              </span>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-serif text-3xl mb-8">Program highlights</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {course.highlights.map((h: string) => (
                <li key={h} className="flex gap-3 items-start p-5 bg-brand-surface rounded-xl">
                  <Check className="size-5 text-brand-accent shrink-0 mt-0.5" />
                  <span className="text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="font-serif text-3xl mb-8">Curriculum modules</h2>
            <div className="space-y-4">
              {course.modules.map((m: { title: string; detail: string }, i: number) => (
                <div
                  key={m.title}
                  className="p-6 border border-brand-primary/10 rounded-xl flex gap-6"
                >
                  <div className="font-mono text-brand-accent text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">{m.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-brand-accent font-bold uppercase text-xs tracking-widest"
            >
              <ArrowRight className="size-3 rotate-180" /> All courses
            </Link>
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-24 self-start">
          <div className="bg-brand-primary text-white p-8 rounded-2xl">
            <h3 className="font-serif text-2xl mb-2">Enquire about this program</h3>
            <p className="text-white/60 text-sm mb-6">
              Get a personalised call from our counsellor within 24 hours.
            </p>
            <div className="flex flex-col gap-3 mb-6">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-brand-primary px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-colors"
              >
                {course.ctaLabel}
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hello Winners Edge Academy, I am interested in ${course.title}. Please share details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white/90 hover:bg-white/10 transition-colors"
              >
                WhatsApp us
              </a>
            </div>
            <EnquiryForm variant="dark" defaultCourse={course.slug} />
          </div>
        </aside>
      </section>
    </>
  );
}
