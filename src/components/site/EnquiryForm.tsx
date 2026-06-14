import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { COURSES, SITE } from "@/lib/site-data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter student's name").max(80),
  parentName: z.string().trim().max(80).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid mobile number")
    .max(20)
    .regex(/^[+\d\s\-()]+$/, "Only digits and + - ( ) allowed"),
  email: z.string().trim().email("Enter a valid email").max(120),
  course: z.string().min(1),
  message: z.string().trim().max(800).optional().or(z.literal("")),
  // honeypot
  website: z.string().max(0).optional().or(z.literal("")),
});

interface Props {
  variant?: "light" | "dark";
  defaultCourse?: string;
  showMessage?: boolean;
}

export function EnquiryForm({ variant = "light", defaultCourse, showMessage = true }: Props) {
  const [submitting, setSubmitting] = useState(false);

  const inputBase =
    "w-full px-4 py-3 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent/40 focus:border-brand-accent";
  const inputCls =
    variant === "light"
      ? `${inputBase} bg-brand-surface border border-brand-primary/10 text-brand-primary`
      : `${inputBase} bg-white/5 border border-white/10 text-white placeholder:text-white/40`;
  const labelCls =
    variant === "light"
      ? "text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2"
      : "text-[10px] font-bold uppercase tracking-widest text-white/50 block mb-2";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    if (parsed.data.website) return; // honeypot tripped

    const courseTitle = COURSES.find((c) => c.slug === parsed.data.course)?.title ?? parsed.data.course;
    const payload = {
      _subject: `New Enquiry — ${parsed.data.name} (${courseTitle})`,
      _template: "table",
      _captcha: "false",
      "Student Name": parsed.data.name,
      "Parent Name": parsed.data.parentName || "—",
      "Mobile": parsed.data.phone,
      "Email": parsed.data.email,
      "Course Interest": courseTitle,
      "Message": parsed.data.message || "—",
      "Submitted From": typeof window !== "undefined" ? window.location.href : "",
    };

    setSubmitting(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SITE.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Submit failed (${res.status})`);
      form.reset();
      toast.success("Thank you! Our counsellor will reach out within 24 hours.");
    } catch (err) {
      console.error(err);
      toast.error("Couldn't send right now. Please call us at " + SITE.phoneDisplayPrimary);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ef-name" className={labelCls}>Student Name *</label>
          <input id="ef-name" name="name" type="text" required maxLength={80} placeholder="Aiden Sharma" className={inputCls} />
        </div>
        <div>
          <label htmlFor="ef-parent" className={labelCls}>Parent Name</label>
          <input id="ef-parent" name="parentName" type="text" maxLength={80} placeholder="Optional" className={inputCls} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ef-phone" className={labelCls}>Mobile *</label>
          <input id="ef-phone" name="phone" type="tel" required maxLength={20} placeholder="+91 98765 43210" className={inputCls} />
        </div>
        <div>
          <label htmlFor="ef-email" className={labelCls}>Email *</label>
          <input id="ef-email" name="email" type="email" required maxLength={120} placeholder="you@example.com" className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="ef-course" className={labelCls}>Course Interested In *</label>
        <select id="ef-course" name="course" defaultValue={defaultCourse ?? COURSES[0].slug} className={inputCls}>
          {COURSES.map((c) => (
            <option key={c.slug} value={c.slug} className="text-brand-primary">{c.title}</option>
          ))}
        </select>
      </div>
      {showMessage && (
        <div>
          <label htmlFor="ef-message" className={labelCls}>Message</label>
          <textarea id="ef-message" name="message" rows={4} maxLength={800} placeholder="Share your goals or questions" className={`${inputCls} resize-none`} />
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-brand-accent text-white py-4 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-brand-accent/90 transition-colors disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Book Free Counselling"}
      </button>
      <p className={variant === "dark" ? "text-[11px] text-white/40 text-center" : "text-[11px] text-brand-muted text-center"}>
        We respect your privacy. Your details are sent securely to {SITE.email}.
      </p>
    </form>
  );
}
