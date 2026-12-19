import fs from "node:fs";
import path from "node:path";
import type { Business, Family, SectionId } from "./types";

export const FAMILIES: Family[] = ["appointment", "menu", "portfolio", "emergency"];

export function getSlug() {
  return process.env.BUSINESS || "sample-salon";
}

export function getBusiness(): Business {
  const slug = getSlug();
  const file = path.join(process.cwd(), "data", "businesses", `${slug}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(`Business file not found: data/businesses/${slug}.json`);
  }
  const b = JSON.parse(fs.readFileSync(file, "utf8")) as Business;
  for (const key of ["name", "phone", "family", "address", "tagline", "description", "category"] as const) {
    if (!b[key]) throw new Error(`"${key}" is required in data/businesses/${slug}.json`);
  }
  if (!FAMILIES.includes(b.family)) {
    throw new Error(`"family" must be one of: ${FAMILIES.join(", ")}`);
  }
  return b;
}

export const isDemo = (b: Business) => b.demo?.enabled !== false;

const DEFAULT_SECTIONS: Record<Family, SectionId[]> = {
  appointment: ["services", "packages", "team", "gallery", "reviews", "about", "faq", "contact"],
  menu: ["menu", "gallery", "about", "reviews", "contact"],
  portfolio: ["gallery", "services", "packages", "process", "reviews", "about", "faq", "contact"],
  emergency: ["services", "areas", "process", "reviews", "faq", "contact"],
};

function hasData(b: Business, id: SectionId) {
  switch (id) {
    case "services": return !!b.services?.length;
    case "menu": return !!b.menu?.length;
    case "packages": return !!b.packages?.length;
    case "gallery": return !!b.gallery?.length;
    case "team": return !!b.team?.length;
    case "process": return !!b.process?.length;
    case "reviews": return !!b.reviews?.length;
    case "about": return !!b.about?.text?.length;
    case "areas": return !!b.areas?.length;
    case "faq": return !!b.faq?.length;
    case "contact": return true;
  }
}

export function sectionsOf(b: Business): SectionId[] {
  const wanted = b.sections ?? DEFAULT_SECTIONS[b.family];
  const list = wanted.filter((id) => hasData(b, id));
  if (!list.includes("contact")) list.push("contact");
  return list;
}

type Copy = { nav: string; title: string; intro?: string };

const GENERIC: Record<SectionId, Copy> = {
  services: { nav: "Services", title: "Our services" },
  menu: { nav: "Menu", title: "Our menu" },
  packages: { nav: "Plans", title: "Choose your plan" },
  gallery: { nav: "Gallery", title: "Gallery" },
  team: { nav: "Team", title: "Meet the team" },
  process: { nav: "How it works", title: "How it works" },
  reviews: { nav: "Reviews", title: "What customers say" },
  about: { nav: "About", title: "About us" },
  areas: { nav: "Areas", title: "Areas we serve" },
  faq: { nav: "FAQ", title: "Common questions" },
  contact: { nav: "Contact", title: "Visit or contact us" },
};

const OVERRIDES: Record<Family, Partial<Record<SectionId, Copy>>> = {
  appointment: { services: { nav: "Services", title: "Services and prices" } },
  menu: {
    gallery: { nav: "Gallery", title: "From our kitchen" },
    contact: { nav: "Find us", title: "Find us" },
  },
  portfolio: {
    gallery: { nav: "Our work", title: "Recent projects" },
    packages: { nav: "Packages", title: "Packages" },
    services: { nav: "Services", title: "What we design and build" },
    contact: { nav: "Contact", title: "Tell us about your project" },
  },
  emergency: {
    services: { nav: "Services", title: "What we fix" },
    process: { nav: "How it works", title: "What happens when you call" },
    contact: { nav: "Contact", title: "Call or message us now" },
  },
};

export function sectionCopy(b: Business, id: SectionId): Copy {
  return { ...GENERIC[id], ...(OVERRIDES[b.family][id] ?? {}), ...(b.sectionTitles?.[id] ?? {}) };
}

