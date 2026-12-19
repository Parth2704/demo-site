import type { Business } from "@/lib/types";
import { primaryCta, secondaryCta } from "@/lib/cta";
import { Container, CtaButton, Icon, Stars, Visual } from "./ui";

function Trust({ b, onBrand = false }: { b: Business; onBrand?: boolean }) {
  const badges = b.hero?.badges ?? [];
  if (!b.rating && !badges.length) return null;
  return (
    <div className={`mt-8 flex flex-col gap-3 text-sm ${onBrand ? "text-brand-contrast/90" : "text-muted"}`}>
      {b.rating && (
        <p className="flex flex-wrap items-center gap-2">
          <Stars value={b.rating.value} />
          <span className={`font-semibold ${onBrand ? "" : "text-ink"}`}>{b.rating.value.toFixed(1)}</span>
          <span>from {b.rating.count} {b.rating.source ?? "Google"} reviews</span>
        </p>
      )}
      {badges.length > 0 && (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {badges.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Icon name="check" className="h-4 w-4" />
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Hero({ b }: { b: Business }) {
  const p = primaryCta(b);
  const s = secondaryCta(b);
  const headline = b.hero?.headline ?? b.tagline;
  const sub = b.hero?.subheadline ?? b.description;
  const place = b.address.city;

  if (b.family === "menu") {
    const img = b.hero?.image;
    return (
      <section id="top" className="relative isolate overflow-hidden bg-brand text-brand-contrast">
        {img && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-black/55" />
          </>
        )}
        <Container className="py-20 md:py-32">
          <p className="mb-4 text-sm opacity-80">{b.category} in {place}</p>
          <h1 className="font-heading max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-90">{sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CtaButton b={b} cta={p} variant="light" size="lg" />
            <CtaButton b={b} cta={s} variant="ghost" size="lg" />
          </div>
          <Trust b={b} onBrand />
        </Container>
      </section>
    );
  }

  if (b.family === "portfolio") {
    const tiles = (b.gallery ?? []).slice(0, 3);
    const pad = [...tiles];
    while (pad.length < 3) pad.push({ alt: b.name });
    return (
      <section id="top" className="pt-14 md:pt-24">
        <Container>
          <p className="mb-5 text-muted">{b.category}, {place}</p>
          <h1 className="font-heading max-w-5xl text-5xl leading-[1.02] sm:text-6xl lg:text-8xl">{headline}</h1>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-muted">{sub}</p>
            <div className="flex flex-wrap gap-3">
              <CtaButton b={b} cta={p} size="lg" />
              <CtaButton b={b} cta={s} variant="outline" size="lg" />
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-3 md:gap-5">
            <Visual src={b.hero?.image ?? pad[0].src} alt={pad[0].alt} label={pad[0].alt} index={0} className="aspect-[3/4] rounded-md" />
            <Visual src={pad[1].src} alt={pad[1].alt} label={pad[1].alt} index={1} className="mt-8 aspect-[3/4] rounded-md md:mt-16" />
            <Visual src={pad[2].src} alt={pad[2].alt} label={pad[2].alt} index={2} className="aspect-[3/4] rounded-md" />
          </div>
        </Container>
      </section>
    );
  }

  if (b.family === "emergency") {
    return (
      <section id="top" className="bg-brand text-brand-contrast">
        <Container className="grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
          <div>
            <p className="mb-4 text-sm font-medium opacity-90">{b.category} in {place}</p>
            <h1 className="font-heading text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{headline}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-95">{sub}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaButton b={b} cta={p} variant="light" size="lg" />
              <CtaButton b={b} cta={s} variant="ghost" size="lg" />
            </div>
            <Trust b={b} onBrand />
          </div>
          <div className="rounded-2xl bg-white p-7 text-neutral-900 shadow-xl">
            <p className="text-sm text-neutral-600">Call us directly</p>
            <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="font-heading mt-1 block text-4xl text-brand">
              {b.phone}
            </a>
            {b.hours?.[0] && (
              <p className="mt-4 flex items-center gap-2 text-sm text-neutral-700">
                <Icon name="clock" className="h-4 w-4" />
                {b.hours[0].days}: {b.hours[0].time}
              </p>
            )}
            <p className="mt-2 flex items-center gap-2 text-sm text-neutral-700">
              <Icon name="pin" className="h-4 w-4" />
              {b.address.city}
            </p>
          </div>
        </Container>
      </section>
    );
  }

  // appointment (default)
  return (
    <section id="top">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
        <div>
          <p className="mb-5 text-muted">{b.category} in {place}</p>
          <h1 className="font-heading text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">{headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CtaButton b={b} cta={p} size="lg" />
            <CtaButton b={b} cta={s} variant="outline" size="lg" />
          </div>
          <Trust b={b} />
        </div>
        <Visual
          src={b.hero?.image}
          alt={b.name}
          monogram={b.name}
          className="aspect-[4/5] rounded-[2rem] ring-1 ring-line"
        />
      </Container>
    </section>
  );
}
