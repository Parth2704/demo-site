export const digits = (s: string) => s.replace(/\D/g, "");

export function intl(num: string, cc = "91") {
  const d = digits(num);
  if (d.length === 10) return cc + d;
  if (d.length === 11 && d.startsWith("0")) return cc + d.slice(1);
  return d;
}

export const telHref = (num: string, cc?: string) => `tel:+${intl(num, cc)}`;

export const waHref = (num: string, cc?: string, message?: string) =>
  `https://wa.me/${intl(num, cc)}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export const mapsLink = (name: string, line: string, city: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${line}, ${city}`)}`;
