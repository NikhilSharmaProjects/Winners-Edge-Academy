import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { SOCIALS } from "@/lib/site-data";

const ITEMS = [
  { key: "youtube", Icon: Youtube, ...SOCIALS.youtube },
  { key: "facebook", Icon: Facebook, ...SOCIALS.facebook },
  { key: "instagram", Icon: Instagram, ...SOCIALS.instagram },
  { key: "twitter", Icon: Twitter, ...SOCIALS.twitter },
] as const;

interface Props {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}

export function SocialIcons({ variant = "dark", size = "md", className = "" }: Props) {
  const base =
    variant === "dark"
      ? "text-foreground/70 hover:text-brand-accent hover:bg-brand-surface"
      : "text-white/70 hover:text-brand-accent hover:bg-white/10";
  const dim = size === "sm" ? "size-8" : "size-9";
  const icon = size === "sm" ? "size-4" : "size-[18px]";

  return (
    <ul className={`flex items-center gap-1.5 ${className}`}>
      {ITEMS.map((s) => {
        const isComing = "comingSoon" in s && s.comingSoon;
        const label = isComing ? `${s.label} — Coming Soon` : `${s.label}: ${s.handle}`;
        return (
          <li key={s.key}>
            <a
              href={s.url}
              target={isComing ? undefined : "_blank"}
              rel={isComing ? undefined : "noopener noreferrer"}
              aria-label={label}
              title={label}
              onClick={(e) => {
                if (isComing) e.preventDefault();
              }}
              className={`relative grid place-items-center rounded-full transition-colors ${dim} ${base} ${
                isComing ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              <s.Icon className={icon} aria-hidden />
              {isComing && (
                <span className="absolute -top-1 -right-1 size-2 rounded-full bg-brand-accent ring-2 ring-background" />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
