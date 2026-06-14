import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { BLOG_POSTS, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: `Blog — ${SITE.name}` }] };
    return {
      meta: [
        { title: `${p.title} — ${SITE.name}` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:url", content: `/blog/${p.slug}` },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: p.date },
      ],
      links: [{ rel: "canonical", href: `/blog/${p.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.excerpt,
            datePublished: p.date,
            author: { "@type": "Organization", name: SITE.name },
            publisher: { "@type": "Organization", name: SITE.name },
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-tight py-32 text-center">
      <h1 className="font-serif text-4xl mb-4">Article not found</h1>
      <Link to="/blog" className="text-brand-accent font-bold uppercase text-xs tracking-widest">← Back to blog</Link>
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  return (
    <>
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        crumbs={[{ to: "/", label: "Home" }, { to: "/blog", label: "Blog" }, { label: post.title }]}
      />
      <article className="container-tight py-16 max-w-3xl">
        <Reveal>
          <div className="text-sm text-brand-muted mb-10 pb-6 border-b border-brand-primary/10">
            {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime}
          </div>
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed text-brand-primary/90">
          {post.body.map((para: string, i: number) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>{para}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Link to="/blog" className="mt-16 inline-flex items-center gap-2 text-brand-accent font-bold uppercase text-xs tracking-widest">
            <ArrowLeft className="size-3" /> Back to blog
          </Link>
        </Reveal>
      </article>
    </>
  );
}
