import type { Business, Cta, Family } from "./types";
import { telHref, waHref } from "./utils";

const DEFAULT_MESSAGE: Record<Family, (n: string) => string> = {
  appointment: (n) => `Hi ${n}, I'd like to book an appointment.`,
  menu: (n) => `Hi ${n}, I'd like to place an order or reserve a table.`,
  portfolio: (n) => `Hi ${n}, I'd like a quote for my project.`,
  emergency: (n) => `Hi ${n}, I need help with a repair.`,
};

export const waMessage = (b: Business) => b.whatsappMessage ?? DEFAULT_MESSAGE[b.family](b.name);

export function primaryCta(b: Business): Cta {
  if (b.hero?.primaryCta) return b.hero.primaryCta;
  switch (b.family) {
    case "appointment": return { type: "whatsapp", label: "Book on WhatsApp" };
    case "menu": return { type: "whatsapp", label: "Order or reserve" };
    case "portfolio": return { type: "whatsapp", label: "Get a free quote" };
    case "emergency": return { type: "call", label: "Call now" };
  }
}

export function secondaryCta(b: Business): Cta {
  if (b.hero?.secondaryCta) return b.hero.secondaryCta;
  return b.family === "emergency"
    ? { type: "whatsapp", label: "Message on WhatsApp" }
    : { type: "call", label: "Call us" };
}

export function ctaHref(b: Business, cta: Cta) {
  const cc = b.countryCode ?? "91";
  if (cta.type === "call") return telHref(b.phone, cc);
  if (cta.type === "whatsapp") return waHref(b.whatsapp ?? b.phone, cc, cta.message ?? waMessage(b));
  return cta.href ?? "#contact";
}
