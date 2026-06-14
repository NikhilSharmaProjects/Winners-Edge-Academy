import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { LocationMap } from "@/components/site/LocationMap";
import { SocialIcons } from "@/components/site/SocialIcons";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${SITE.name} | Coaching Institute in Indore` },
      {
        name: "description",
        content: `Visit Winners Edge Academy in Indore (Scheme No. 114). Call ${SITE.phoneDisplayPrimary} or send an enquiry — our counsellors respond within 24 hours.`,
      },
      { name: "keywords", content: SITE.keywords },
      { property: "og:title", content: `Contact — ${SITE.name}` },
      {
        property: "og:description",
        content: `Visit our Indore campus, call ${SITE.phoneDisplayPrimary} or send a quick enquiry.`,
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE.name,
          url: "/contact",
          telephone: [`+91${SITE.phonePrimary}`, `+91${SITE.phoneSecondary}`],
          email: SITE.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${SITE.addressLine1}, ${SITE.addressLine2}`,
            addressLocality: SITE.city,
            addressRegion: SITE.region,
            postalCode: SITE.postalCode,
            addressCountry: SITE.country,
          },
          openingHours: "Mo-Sa 09:00-19:00",
          hasMap: SITE.mapEmbed,
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let's start a <i className="text-brand-accent">conversation.</i>
          </>
        }
        subtitle="Visit our Indore campus, call us directly, or send a quick enquiry — our counsellors respond within 24 hours."
        crumbs={[{ to: "/", label: "Home" }, { label: "Contact" }]}
      />

      <section className="container-tight py-20 grid lg:grid-cols-[1fr_1fr] gap-12">
        <div className="space-y-5">
          <Reveal>
            <ContactRow icon={MapPin} label="Visit" value={SITE.address} />
          </Reveal>
          <Reveal delay={0.05}>
            <ContactRow
              icon={Phone}
              label="Call"
              value={`${SITE.phoneDisplayPrimary} · ${SITE.phoneDisplaySecondary}`}
              href={`tel:+91${SITE.phonePrimary}`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactRow
              icon={Mail}
              label="Email"
              value={SITE.email}
              href={`mailto:${SITE.email}`}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <ContactRow
              icon={MessageCircle}
              label="WhatsApp"
              value="Chat instantly with admissions"
              href={`https://wa.me/${SITE.whatsapp}`}
            />
          </Reveal>
          <Reveal delay={0.2}>
            <div className="p-6 rounded-2xl border border-brand-primary/10 bg-background">
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-3">
                Follow Us
              </div>
              <SocialIcons />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="bg-brand-primary text-white rounded-2xl p-6 md:p-10 lg:sticky lg:top-24">
            <h2 className="font-serif text-3xl mb-2">Book free counselling</h2>
            <p className="text-white/60 text-sm mb-8">
              Submissions are sent securely to {SITE.email}. We respond within 24 hours.
            </p>
            <EnquiryForm variant="dark" showMessage />
          </div>
        </Reveal>
      </section>

      <LocationMap
        title="Our Indore campus."
        description="Visit Winners Edge Academy in Scheme No. 114 and get directions before you arrive."
        compact
      />
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 p-6 rounded-2xl border border-brand-primary/10 hover:border-brand-accent/40 transition-colors bg-background">
      <div className="size-12 rounded-xl bg-brand-accent/10 grid place-items-center text-brand-accent shrink-0">
        <Icon className="size-5" />
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">
          {label}
        </div>
        <div className="mt-1 font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    content
  );
}
