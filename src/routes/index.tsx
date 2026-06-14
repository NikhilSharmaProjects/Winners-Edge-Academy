import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  Target,
  Users,
  BookOpen,
  Trophy,
  Sparkles,
  Plus,
  Minus,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/founder-portrait.png.asset.json";
import { SITE, COURSES, RESULTS, FAQS, FOUNDER } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { FounderMessage } from "@/components/site/FounderMessage";
import { AchievementsCarousel } from "@/components/site/AchievementsCarousel";
import { LocationMap } from "@/components/site/LocationMap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${SITE.name} — ${SITE.tagline}` },
      { name: "description", content: SITE.description },
      { name: "keywords", content: SITE.keywords },
      { property: "og:title", content: `${SITE.name} — ${SITE.tagline}` },
      { property: "og:description", content: SITE.description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhyChoose />
      <CoursesOverview />
      <ResultsSection />
      {/* Faculty details will be provided by the client later. This section is intentionally disabled for now. */}
      {/* <FacultyPreview /> */}
      <AchievementsCarousel />
      <FounderMessage />
      <FaqSection />
      <ContactCta />
      <LocationMap
        title="Our Indore campus."
        description="Find Winners Edge Academy on Google Maps and get directions before you visit."
      />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "20%"]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="container-tight grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center py-20 lg:py-32">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[11px] font-bold uppercase tracking-widest"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent" />
            </span>
            Admissions Open{" "}
            {new Date().getMonth() >= 2 ? new Date().getFullYear() : new Date().getFullYear() - 1}–
            {String(
              ((new Date().getMonth() >= 2
                ? new Date().getFullYear()
                : new Date().getFullYear() - 1) +
                1) %
                100,
            ).padStart(2, "0")}{" "}
          </motion.div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.95] text-balance max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="block font-black tracking-tight text-brand-accent"
            >
              WINNERS
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="block font-semibold text-brand-primary"
            >
              EDGE
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="block font-semibold text-brand-muted"
            >
              ACADEMY
            </motion.span>
          </h1>

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-brand-muted max-w-xl leading-relaxed">
              Mentorship Leads To Success. Trusted coaching in Indore for JEE, NEET, school programs
              and competitive exams, built around academic excellence and student outcomes.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-7 py-4 bg-brand-primary text-primary-foreground font-bold rounded-xl hover:bg-brand-accent transition-all"
            >
              Enquire Now
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-7 py-4 border border-brand-primary/15 font-bold rounded-xl hover:bg-brand-surface transition-colors"
            >
              View Course Guide
            </Link>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-3">
            {[
              {
                icon: ShieldCheck,
                title: "Trusted mentorship",
                body: "Founder-led guidance with a clear academic roadmap.",
              },
              {
                icon: GraduationCap,
                title: "Academic excellence",
                body: "Focused preparation for board and competitive exams.",
              },
              {
                icon: UsersRound,
                title: "Student success",
                body: "Personal attention designed to convert effort into outcomes.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={0.35 + index * 0.06}>
                <div className="rounded-2xl border border-brand-primary/10 bg-white/70 backdrop-blur px-4 py-4 h-full">
                  <item.icon className="size-5 text-brand-accent mb-3" />
                  <div className="text-sm font-serif text-brand-primary mb-1">{item.title}</div>
                  <p className="text-xs text-brand-muted leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-surface to-brand-surface/50 ring-1 ring-brand-primary/10">
            <motion.img
              src="/founder.png"
              alt={`${FOUNDER.name}, Founder of ${SITE.name}`}
              width={1024}
              height={1280}
              style={{ y }}
              className="size-full object-cover object-top scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">
                Founder & Director
              </div>
              <div className="font-serif text-lg mt-0.5 text-brand-primary">{FOUNDER.name}</div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute -bottom-18 -left-6 bg-white p-5 rounded-2xl shadow-2xl border border-brand-primary/5 flex items-center gap-4"
          >
            <div className="font-serif text-4xl font-bold text-brand-accent">98%</div>
            <div className="text-[11px] font-bold uppercase leading-tight text-brand-muted">
              Success Rate
              <br />
              Since 2018
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="absolute -top-4 -right-4 bg-brand-primary text-white p-4 rounded-2xl shadow-xl hidden md:flex items-center gap-3"
          >
            <Trophy className="size-5 text-brand-accent" />
            <div className="text-xs font-bold leading-tight">
              Founder-led
              <br />
              Mentorship
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const stats = [
    { v: 12000, l: "Students Mentored", suffix: "+", icon: UsersRound },
    { v: 600, l: "JEE Selections", suffix: "+", icon: Trophy },
    { v: 500, l: "NEET Selections", suffix: "+", icon: GraduationCap },
    { v: 25, l: "Years of Experience", suffix: "+", icon: ShieldCheck },
  ];
  return (
    <section
      aria-label="Key statistics"
      className="border-y border-brand-primary/5 bg-brand-surface"
    >
      <div className="container-tight grid grid-cols-2 lg:grid-cols-4 gap-4 py-10">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.08} className="text-center lg:text-left">
            <div className="rounded-2xl bg-white border border-brand-primary/5 px-5 py-6 shadow-sm h-full">
              <s.icon className="size-5 text-brand-accent mx-auto lg:mx-0 mb-3" />
              <AnimatedCounter value={s.v} suffix={s.suffix} />
              <div className="text-[10px] mt-1 uppercase tracking-widest text-brand-muted font-bold">
                {s.l}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1200;

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="font-serif text-3xl md:text-4xl text-brand-primary leading-none">
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </div>
  );
}

function WhyChoose() {
  const items = [
    {
      icon: Target,
      title: "Adaptive diagnostics",
      body: "Weekly micro-tests pinpoint exactly where to invest your next 7 days.",
    },
    {
      icon: Users,
      title: "12:1 mentor ratio",
      body: "Small batches and a personal academic mentor who knows your name and trajectory.",
    },
    {
      icon: BookOpen,
      title: "Research-led faculty",
      body: "Subject experts with IIT/AIIMS pedigree and decades of competitive-exam coaching.",
    },
    {
      icon: GraduationCap,
      title: "Conceptual fluency",
      body: "We teach you to think, not memorise — building skills that compound for life.",
    },
    {
      icon: Trophy,
      title: "Record of results",
      body: "98% selection rate, 480+ IIT selections and 140+ Top-100 ranks since 2018.",
    },
    {
      icon: Sparkles,
      title: "Wellness & rhythm",
      body: "Mindset workshops, sleep coaching and parent reviews keep momentum sustainable.",
    },
  ];
  return (
    <section className="container-tight py-24">
      <div className="grid lg:grid-cols-[1fr_2fr] gap-12">
        <Reveal>
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
            Why Winners Edge
          </div>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-balance">
            A departure from the <i className="text-brand-accent">traditional</i> coaching model.
          </h2>
          <p className="mt-6 text-brand-muted leading-relaxed max-w-md">
            We believe true academic success isn't memorisation — it's structural understanding
            paired with mental resilience.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-px bg-brand-primary/5 ring-1 ring-brand-primary/5 rounded-2xl overflow-hidden">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <div className="bg-background p-8 h-full hover:bg-brand-surface transition-colors">
                <div className="mb-6 text-brand-accent text-xs font-mono">
                  [ {String(i + 1).padStart(2, "0")} ]
                </div>
                <it.icon className="size-6 text-brand-primary mb-4" />
                <h3 className="text-lg font-serif mb-2">{it.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursesOverview() {
  return (
    <section className="bg-brand-surface py-24">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
              Programs
            </div>
            <h2 className="font-serif text-4xl md:text-5xl max-w-xl leading-tight">
              Select your <i className="text-brand-accent">path</i>.
            </h2>
          </Reveal>
          <Link
            to="/courses"
            className="text-brand-accent font-bold uppercase text-xs tracking-widest border-b-2 border-brand-accent/20 pb-1 hover:border-brand-accent transition-all"
          >
            View all courses →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link
                to="/courses/$slug"
                params={{ slug: c.slug }}
                className="group block bg-background rounded-2xl p-8 h-full border border-brand-primary/5 hover:border-brand-accent/40 hover:-translate-y-1 transition-all"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-6">
                  {c.badge}
                </div>
                <h3 className="text-xl font-serif mb-3">{c.title}</h3>
                <p className="text-sm text-brand-muted mb-8 leading-relaxed">{c.tagline}</p>
                <div className="pt-4 border-t border-brand-primary/10 flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                  <span>{c.duration}</span>
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform text-brand-accent" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultsSection() {
  return (
    <section className="container-tight py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <Reveal>
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
            Wall of Excellence
          </div>
          <h2 className="font-serif text-4xl md:text-5xl max-w-xl leading-tight">
            Legacy of <i className="text-brand-accent">results.</i>
          </h2>
        </Reveal>
        <Link
          to="/results"
          className="text-brand-accent font-bold uppercase text-xs tracking-widest border-b-2 border-brand-accent/20 pb-1 hover:border-brand-accent transition-all"
        >
          All achievements →
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RESULTS.slice(0, 8).map((r, i) => (
          <Reveal key={r.name} delay={i * 0.05}>
            <div className="bg-brand-primary text-white rounded-2xl p-6 h-full flex flex-col justify-between gap-6 hover:bg-brand-accent transition-colors">
              <div className="text-xs font-mono uppercase tracking-widest text-brand-accent group-hover:text-white">
                {r.rank}
              </div>
              <div>
                <div className="font-serif text-xl">{r.name}</div>
                <div className="text-xs mt-1 text-white/60">{r.exam}</div>
                <div className="text-xs mt-3 text-white/80">{r.placed}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FacultyPreview() {
  return (
    <section className="bg-brand-primary text-white py-24">
      <div className="container-tight">
        <div className="grid md:grid-cols-2 gap-12 items-end mb-14">
          <Reveal>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
              Faculty
            </div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Mentored by <i className="text-brand-accent">visionaries.</i>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-white/70 max-w-md">
              Our instructors come from IITs, AIIMS and leading research institutions — chosen as
              much for empathy as expertise.
            </p>
          </Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FACULTY.slice(0, 6).map((f, i) => (
            <Reveal key={f.name} delay={i * 0.06}>
              <div className="bg-white/5 rounded-2xl p-6 flex items-center gap-4 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="size-14 rounded-full bg-brand-accent text-white grid place-items-center font-serif text-lg shrink-0">
                  {f.initials}
                </div>
                <div>
                  <div className="font-serif text-lg">{f.name}</div>
                  <div className="text-xs text-brand-accent uppercase tracking-widest font-bold mt-1">
                    {f.subject}
                  </div>
                  <div className="text-xs text-white/60 mt-1">{f.credential}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Achievements carousel + founder message render in place of the old Testimonials block.

function FaqSection() {
  return (
    <section className="bg-brand-surface py-24">
      <div className="container-tight grid lg:grid-cols-[1fr_1.5fr] gap-12">
        <Reveal>
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
            FAQs
          </div>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Questions, <i className="text-brand-accent">answered.</i>
          </h2>
          <p className="mt-6 text-brand-muted max-w-sm">
            Can't find what you're looking for? Our admissions team is one call away.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-brand-primary/10"
              >
                <AccordionTrigger className="text-left font-serif text-lg hover:no-underline py-5 [&>svg]:hidden group">
                  <span className="flex-1 pr-4">{f.q}</span>
                  <span className="size-8 shrink-0 rounded-full border border-brand-primary/10 grid place-items-center group-data-[state=open]:bg-brand-accent group-data-[state=open]:text-white group-data-[state=open]:border-brand-accent transition-colors">
                    <Plus className="size-4 group-data-[state=open]:hidden" />
                    <Minus className="size-4 hidden group-data-[state=open]:block" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-brand-muted leading-relaxed pb-5 pr-12">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="container-tight py-24">
      <div className="bg-brand-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-white grid lg:grid-cols-2 gap-12 lg:gap-16 overflow-hidden relative">
        <div className="absolute -top-20 -right-20 size-80 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">
            Get Started
          </div>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
            Begin your <i className="text-brand-accent">edge</i> today.
          </h2>
          <p className="text-white/70 mb-10 max-w-md">
            Schedule a free counselling session with our academic experts and discover the roadmap
            to your dream career.
          </p>
          <ul className="space-y-4 text-white/80 text-sm">
            {[
              "Initial diagnostic assessment",
              "Personalised strategy roadmap",
              "Curriculum enrolment & onboarding",
            ].map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                <span className="size-8 rounded-full bg-white/10 grid place-items-center text-xs font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative z-10 bg-white text-brand-primary rounded-2xl p-6 md:p-8">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
