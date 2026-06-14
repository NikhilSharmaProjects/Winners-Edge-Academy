import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/faculty")({
  head: () => ({
    meta: [
      { title: `Faculty — ${SITE.name}` },
      { name: "description", content: `${SITE.name} is currently hiring faculty. Faculty profiles will be added once the client shares official details.` },
      { property: "og:title", content: `Faculty — ${SITE.name}` },
      { property: "og:description", content: `${SITE.name} is currently hiring faculty.` },
      { property: "og:url", content: "/faculty" },
    ],
    links: [{ rel: "canonical", href: "/faculty" }],
  }),
  component: FacultyPage,
});

function FacultyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Faculty"
        title={<>Faculty hiring in <i className="text-brand-accent">progress.</i></>}
        subtitle="Faculty details will be provided by the client later. This section is intentionally disabled to avoid showing placeholder profiles or stock information."
        crumbs={[{ to: "/", label: "Home" }, { label: "Faculty" }]}
      />

      <section className="container-tight pt-16 pb-12">
        <Reveal>
          <div className="rounded-3xl border border-brand-primary/5 bg-brand-surface p-8 md:p-12">
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-3">Notice</div>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">Faculty information will be published after hiring is finalized.</h2>
              <p className="text-brand-muted leading-relaxed">
                To keep the website accurate, we are not displaying placeholder teachers, fake profiles, or stock faculty imagery. The section will be re-enabled once the client provides the official faculty list and photographs.
              </p>
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-accent">
                  Contact admissions
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
