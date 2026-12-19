import type { Business, SectionId } from "@/lib/types";
import { getBusiness, isDemo, sectionCopy, sectionsOf } from "@/lib/business";
import { DemoBanner, FloatingActions, Footer, Header } from "@/components/Chrome";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import { About, Areas, Contact, Faq, Menu, Packages, Process, Reviews, Services, Team } from "@/components/Sections";
import { Section } from "@/components/ui";

function body(id: SectionId, b: Business) {
  switch (id) {
    case "services": return <Services b={b} />;
    case "menu": return <Menu b={b} />;
    case "packages": return <Packages b={b} />;
    case "gallery": return <Gallery items={b.gallery ?? []} />;
    case "team": return <Team b={b} />;
    case "process": return <Process b={b} />;
    case "reviews": return <Reviews b={b} />;
    case "about": return <About b={b} />;
    case "areas": return <Areas b={b} />;
    case "faq": return <Faq b={b} />;
    case "contact": return <Contact b={b} />;
  }
}

function jsonLd(b: Business) {
  const a = b.address;
  return {
    "@context": "https://schema.org",
    "@type": b.schemaType ?? "LocalBusiness",
    name: b.name,
    description: b.description,
    telephone: b.phone,
    email: b.email,
    url: b.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.line,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.pincode,
      addressCountry: "IN",
    },
    ...(b.rating
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: b.rating.value, reviewCount: b.rating.count } }
      : {}),
    sameAs: Object.values(b.social ?? {}).filter(Boolean),
  };
}

export default function Page() {
  const b = getBusiness();
  const sections = sectionsOf(b);
  return (
    <>
      <DemoBanner b={b} />
      <Header b={b} sections={sections} />
      <main>
        <Hero b={b} />
        {sections.map((id, i) => {
          const c = sectionCopy(b, id);
          return (
            <Section key={id} id={id} title={c.title} intro={c.intro} tone={i % 2 === 0 ? "tint" : "plain"}>
              {body(id, b)}
            </Section>
          );
        })}
      </main>
      <Footer b={b} />
      <FloatingActions b={b} />
      {!isDemo(b) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(b)) }} />
      )}
    </>
  );
}
