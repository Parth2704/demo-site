import type { Business } from "@/lib/types";
import { ctaHref } from "@/lib/cta";
import { intl, mapsLink } from "@/lib/utils";
import EnquiryForm from "./EnquiryForm";
import { CtaButton, Icon, Stars, Visual } from "./ui";

/* ---------- Services: a price list, not a grid of identical cards ---------- */
export function Services({ b }: { b: Business }) {
  const items = b.services ?? [];
  const emergency = b.family === "emergency";
  return (
    <ul className={`divide-y divide-line border-y border-line ${emergency ? "md:grid md:grid-cols-2 md:gap-x-12 md:divide-y-0" : ""}`}>
      {items.map((s, i) => (
        <li
          key={s.name + i}
          className={`flex items-start justify-between gap-6 py-5 ${emergency ? "md:border-b md:border-line" : ""}`}
        >
          <div className="max-w-xl">
            <h3 className="font-heading text-xl">{s.name}</h3>
            {s.description && <p className="mt-1.5 leading-relaxed text-muted">{s.description}</p>}
            {s.duration && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <Icon name="clock" className="h-4 w-4" />
                {s.duration}
              </p>
            )}
          </div>
          {s.price && <p className="shrink-0 text-lg font-semibold text-brand">{s.price}</p>}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Menu: typographic, with leader dots ---------- */
export function Menu({ b }: { b: Business }) {
  return (
    <div className="grid gap-14 md:grid-cols-2">
      {(b.menu ?? []).map((cat) => (
        <div key={cat.category}>
          <h3 className="font-heading border-b-2 border-brand pb-3 text-2xl">{cat.category}</h3>
          {cat.note && <p className="mt-3 text-sm text-muted">{cat.note}</p>}
          <ul className="mt-4 space-y-5">
            {cat.items.map((it) => (
              <li key={it.name}>
                <div className="flex items-baseline gap-3">
                  <span className="flex items-center gap-2 font-semibold">
                    {typeof it.veg === "boolean" && (
                      <span
                        className={`inline-block h-3 w-3 rounded-sm border-2 ${it.veg ? "border-green-700" : "border-red-700"}`}
                        title={it.veg ? "Vegetarian" : "Non-vegetarian"}
                      >
                        <span className={`m-auto mt-[1px] block h-1 w-1 rounded-full ${it.veg ? "bg-green-700" : "bg-red-700"}`} />
                      </span>
                    )}
                    {it.name}
                  </span>
                  <span className="min-w-6 flex-1 translate-y-[-3px] border-b border-dotted border-muted/50" aria-hidden="true" />
                  <span className="font-semibold text-brand">{it.price}</span>
                </div>
                {it.description && <p className="mt-1 text-sm leading-relaxed text-muted">{it.description}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------- Packages / plans ---------- */
export function Packages({ b }: { b: Business }) {
  const items = b.packages ?? [];
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <div
          key={p.name}
          className={`flex flex-col rounded-2xl p-8 ${p.highlight ? "bg-brand text-brand-contrast" : "border border-line bg-surface"}`}
        >
          <h3 className="font-heading text-2xl">{p.name}</h3>
          <p className="mt-4">
            <span className="text-4xl font-bold">{p.price}</span>
            {p.period && <span className={`ml-1 text-sm ${p.highlight ? "opacity-80" : "text-muted"}`}>{p.period}</span>}
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0" />
                <span className={p.highlight ? "" : "text-muted"}>{f}</span>
              </li>
            ))}
          </ul>
          <CtaButton
            b={b}
            cta={{ type: "whatsapp", label: `Choose ${p.name}`, message: `Hi ${b.name}, I'm interested in the ${p.name} option (${p.price}${p.period ? " " + p.period : ""}).` }}
            variant={p.highlight ? "light" : "outline"}
            className="mt-8"
          />
        </div>
      ))}
    </div>
  );
}

/* ---------- Team ---------- */
export function Team({ b }: { b: Business }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {(b.team ?? []).map((m, i) => (
        <div key={m.name}>
          <Visual src={m.image} alt={m.name} monogram={m.name} index={i} className="aspect-square w-full rounded-2xl" />
          <h3 className="font-heading mt-4 text-xl">{m.name}</h3>
          <p className="text-sm font-medium text-brand">{m.role}</p>
          {m.bio && <p className="mt-2 text-sm leading-relaxed text-muted">{m.bio}</p>}
        </div>
      ))}
    </div>
  );
}

/* ---------- Process: a true sequence, so numbered ---------- */
export function Process({ b }: { b: Business }) {
  const steps = b.process ?? [];
  return (
    <ol className="grid gap-8 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="border-t-2 border-brand pt-4">
          <p className="font-heading text-3xl text-brand">{i + 1}</p>
          <h3 className="font-heading mt-2 text-xl">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Reviews: quotes, not cards ---------- */
export function Reviews({ b }: { b: Business }) {
  return (
    <div>
      {b.rating && (
        <p className="mb-10 flex flex-wrap items-center gap-3">
          <Stars value={b.rating.value} className="h-6 w-6" />
          <span className="text-2xl font-bold">{b.rating.value.toFixed(1)}</span>
          <span className="text-muted">based on {b.rating.count} {b.rating.source ?? "Google"} reviews</span>
        </p>
      )}
      <div className="grid gap-10 md:grid-cols-3">
        {(b.reviews ?? []).map((r) => (
          <figure key={r.name} className="border-l-4 border-brand pl-5">
            <blockquote className="text-lg leading-relaxed">{r.text}</blockquote>
            <figcaption className="mt-4 text-sm text-muted">
              <span className="font-semibold text-ink">{r.name}</span>
              {r.source && <span>, {r.source}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- About ---------- */
export function About({ b }: { b: Business }) {
  const text = b.about?.text ?? [];
  return (
    <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
      <div className="max-w-prose space-y-5 text-lg leading-[1.75]">
        {b.about?.title && <p className="font-heading text-2xl">{b.about.title}</p>}
        {text.map((t, i) => (
          <p key={i} className="text-muted">{t}</p>
        ))}
      </div>
      {b.stats && b.stats.length > 0 && (
        <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-8">
          {b.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="font-heading text-4xl text-brand">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/* ---------- Areas ---------- */
export function Areas({ b }: { b: Business }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {(b.areas ?? []).map((a) => (
        <li key={a} className="rounded-full border border-line bg-surface px-5 py-2.5 text-lg">{a}</li>
      ))}
    </ul>
  );
}

/* ---------- FAQ (native details, no JS) ---------- */
export function Faq({ b }: { b: Business }) {
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {(b.faq ?? []).map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold">
            {f.q}
            <Icon name="plus" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- Contact ---------- */
const FORM_DEFAULTS = {
  appointment: { label: "Service", fallback: [] as string[] },
  menu: { label: "I would like to", fallback: ["Reserve a table", "Place an order", "Book a party or bulk order"] },
  portfolio: { label: "Project type", fallback: [] as string[] },
  emergency: { label: "What needs fixing", fallback: [] as string[] },
};

export function Contact({ b }: { b: Business }) {
  const a = b.address;
  const fullAddress = [a.line, a.city, a.state, a.pincode].filter(Boolean).join(", ");
  const d = FORM_DEFAULTS[b.family];
  const options = b.form?.options ?? (b.services?.map((s) => s.name).length ? b.services!.map((s) => s.name) : d.fallback);
  const label = b.form?.optionLabel ?? d.label;
  const cc = b.countryCode ?? "91";
  const waBase = `https://wa.me/${intl(b.whatsapp ?? b.phone, cc)}`;
  const social = Object.entries(b.social ?? {}).filter(([, v]) => !!v) as [keyof NonNullable<Business["social"]>, string][];

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <ul className="space-y-6">
          <li className="flex gap-4">
            <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="font-semibold">{b.name}</p>
              <p className="text-muted">{fullAddress}</p>
              <a href={a.mapUrl ?? mapsLink(b.name, a.line, a.city)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-medium text-brand underline underline-offset-4">
                Open in Google Maps
              </a>
            </div>
          </li>
          <li className="flex gap-4">
            <Icon name="phone" className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div>
              <a href={ctaHref(b, { type: "call", label: "" })} className="font-semibold">{b.phone}</a>
              {b.email && (
                <p>
                  <a href={`mailto:${b.email}`} className="text-muted underline underline-offset-4">{b.email}</a>
                </p>
              )}
            </div>
          </li>
          {b.hours && b.hours.length > 0 && (
            <li className="flex gap-4">
              <Icon name="clock" className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                {b.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="font-semibold">{h.days}</dt>
                    <dd className="text-muted">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </li>
          )}
        </ul>
        {a.mapEmbed && (
          <iframe
            src={a.mapEmbed}
            title={`Map showing ${b.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-8 h-72 w-full rounded-xl border border-line"
          />
        )}
        {social.length > 0 && (
          <ul className="mt-8 flex gap-3">
            {social.map(([k, url]) => (
              <li key={k}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={k}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line hover:bg-accent"
                >
                  <Icon name={k === "google" ? "star" : k} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <EnquiryForm
        businessName={b.name}
        whatsappUrl={waBase}
        action={b.form?.action}
        hidden={b.form?.hidden}
        optionLabel={label}
        options={options}
      />
    </div>
  );
}
