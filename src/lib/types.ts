export type Family = "appointment" | "menu" | "portfolio" | "emergency";

export type SectionId =
  | "services" | "menu" | "packages" | "gallery" | "team" | "process"
  | "reviews" | "about" | "areas" | "faq" | "contact";

export type ThemePreset =
  | "rose" | "teal" | "ink" | "indigo" | "espresso" | "forest" | "slate" | "orange";

export type FontStyle = "sans" | "serif" | "rounded" | "condensed";

export interface ThemeColors {
  brand: string; brandContrast: string; accent: string; bg: string;
  surface: string; text: string; muted: string; border: string;
}

export interface Cta {
  label: string;
  type: "whatsapp" | "call" | "link";
  href?: string;
  message?: string;
}

export interface Business {
  family: Family;
  name: string;
  category: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  countryCode?: string;
  siteUrl?: string;
  schemaType?: string;
  demo?: { enabled?: boolean; by?: string };
  theme?: { preset?: ThemePreset; colors?: Partial<ThemeColors>; font?: FontStyle };
  address: { line: string; city: string; state?: string; pincode?: string; mapUrl?: string; mapEmbed?: string };
  hours?: { days: string; time: string }[];
  social?: { instagram?: string; facebook?: string; youtube?: string; google?: string };
  hero?: { headline?: string; subheadline?: string; image?: string; primaryCta?: Cta; secondaryCta?: Cta; badges?: string[] };
  rating?: { value: number; count: number; source?: string };
  stats?: { value: string; label: string }[];
  services?: { name: string; description?: string; price?: string; duration?: string }[];
  menu?: { category: string; note?: string; items: { name: string; description?: string; price: string; veg?: boolean }[] }[];
  packages?: { name: string; price: string; period?: string; features: string[]; highlight?: boolean }[];
  gallery?: { src?: string; alt: string }[];
  team?: { name: string; role: string; bio?: string; image?: string }[];
  process?: { title: string; text: string }[];
  reviews?: { name: string; text: string; source?: string }[];
  areas?: string[];
  faq?: { q: string; a: string }[];
  about?: { title?: string; text: string[] };
  form?: { action?: string; hidden?: Record<string, string>; optionLabel?: string; options?: string[] };
  whatsappMessage?: string;
  sections?: SectionId[];
  sectionTitles?: Partial<Record<SectionId, { nav?: string; title?: string; intro?: string }>>;
}
