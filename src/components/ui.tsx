import type { ReactNode } from "react";
import type { Business, Cta } from "@/lib/types";
import { ctaHref } from "@/lib/cta";

export type IconName =
  | "phone" | "whatsapp" | "pin" | "clock" | "star" | "check" | "mail"
  | "instagram" | "facebook" | "youtube" | "close" | "plus";

const PATHS: Record<IconName, ReactNode> = {
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  whatsapp: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  check: <polyline points="20 6 9 17 4 12" />,
  mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 7L2 7" /></>,
  instagram: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  youtube: <><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>,
  close: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  plus: <><path d="M5 12h14" /><path d="M12 5v14" /></>,
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const filled = name === "star";
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id, title, intro, tone = "plain", children,
}: { id: string; title: string; intro?: string; tone?: "plain" | "tint"; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 md:py-24 ${tone === "tint" ? "bg-accent/60" : ""}`}>
      <Container>
        <div className="mb-10 max-w-2xl md:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}

type Variant = "solid" | "outline" | "light" | "ghost";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-brand text-brand-contrast hover:opacity-90",
  outline: "border border-ink/25 text-ink hover:bg-ink/5",
  light: "bg-white text-neutral-900 hover:bg-white/90",
  ghost: "border border-brand-contrast/50 text-brand-contrast hover:bg-brand-contrast/10",
};

export function CtaButton({
  b, cta, variant = "solid", size = "md", className = "",
}: { b: Business; cta: Cta; variant?: Variant; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-base", lg: "h-14 px-8 text-lg" };
  const icon: IconName | null = cta.type === "call" ? "phone" : cta.type === "whatsapp" ? "whatsapp" : null;
  const external = cta.type === "whatsapp";
  return (
    <a
      href={ctaHref(b, cta)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${sizes[size]} ${VARIANTS[variant]} ${className}`}
    >
      {icon && <Icon name={icon} className="h-5 w-5" />}
      {cta.label}
    </a>
  );
}

export function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex text-amber-500" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(value) ? "" : "opacity-25"}>
          <Icon name="star" className={className} />
        </span>
      ))}
    </span>
  );
}

/** Real photo if `src` is given, otherwise a tinted placeholder so a demo never looks broken. */
export function Visual({
  src, alt, label, monogram, index = 0, className = "",
}: { src?: string; alt: string; label?: string; monogram?: string; index?: number; className?: string }) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-accent ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }
  const angle = 120 + index * 37;
  const alpha = [0.22, 0.32, 0.16, 0.28, 0.2, 0.36][index % 6];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(${angle}deg, rgb(var(--c-brand) / ${alpha}), rgb(var(--c-accent)))` }}
      role="img"
      aria-label={alt}
    >
      <div className="absolute -right-8 -top-8 h-1/2 w-1/2 rounded-full bg-brand/10" />
      <div className="absolute -bottom-10 -left-6 h-2/5 w-2/5 rounded-full bg-surface/40" />
      {monogram && (
        <span className="font-heading absolute inset-0 flex items-center justify-center text-[7rem] leading-none text-brand/40">
          {monogram.trim().charAt(0).toUpperCase()}
        </span>
      )}
      {label && !monogram && (
        <span className="absolute bottom-3 left-3 right-3 text-sm font-medium text-ink/70">{label}</span>
      )}
    </div>
  );
}
