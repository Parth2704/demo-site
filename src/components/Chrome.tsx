import type { Business, SectionId } from "@/lib/types";
import { isDemo, sectionCopy } from "@/lib/business";
import { ctaHref, primaryCta } from "@/lib/cta";
import { Container, CtaButton, Icon } from "./ui";

export function DemoBanner({ b }: { b: Business }) {
  if (!isDemo(b)) return null;
  return (
    <div className="bg-neutral-900 px-4 py-2 text-center text-xs text-white sm:text-sm">
      Concept demo made for {b.name}{b.demo?.by ? ` by ${b.demo.by}` : ""}. This is not the official website.
    </div>
  );
}

export function Header({ b, sections }: { b: Business; sections: SectionId[] }) {
  const nav = sections
    .filter((s) => !["areas", "faq", "process"].includes(s))
    .slice(0, 5)
    .map((id) => ({ id, label: sectionCopy(b, id).nav }));
  const p = primaryCta(b);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-heading truncate text-xl">{b.name}</a>
        <nav className="hidden gap-7 text-sm font-medium md:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-muted hover:text-ink">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={ctaHref(b, { type: "call", label: "" })}
            aria-label={`Call ${b.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
          >
            <Icon name="phone" className="h-5 w-5" />
          </a>
          <CtaButton b={b} cta={p} size="sm" className="hidden md:inline-flex" />
        </div>
      </Container>
    </header>
  );
}

export function Footer({ b }: { b: Business }) {
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <Container className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {b.name}. {b.address.line}, {b.address.city}.
        </p>
        {isDemo(b) && <p>Concept demo, not live.</p>}
      </Container>
    </footer>
  );
}

/** Mobile: sticky Call + WhatsApp bar. Desktop: single WhatsApp bubble. */
export function FloatingActions({ b }: { b: Business }) {
  const call = ctaHref(b, { type: "call", label: "" });
  const wa = ctaHref(b, { type: "whatsapp", label: "" });
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-bg/95 p-3 backdrop-blur md:hidden">
        <a href={call} className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/25 font-semibold">
          <Icon name="phone" className="h-5 w-5" /> Call
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] font-semibold text-white">
          <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
        </a>
      </div>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-lg hover:opacity-90 md:flex"
      >
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </>
  );
}
