import type { CSSProperties } from "react";
import type { Business, Family, FontStyle, ThemeColors, ThemePreset } from "./types";
import { hexToRgb } from "./utils";

export const THEMES: Record<ThemePreset, ThemeColors> = {
  rose:     { brand: "#9f1239", brandContrast: "#ffffff", accent: "#fde8ec", bg: "#fffafa", surface: "#ffffff", text: "#2b1218", muted: "#7a5f67", border: "#f1d5db" },
  teal:     { brand: "#0f766e", brandContrast: "#ffffff", accent: "#d9f3ef", bg: "#f9fdfc", surface: "#ffffff", text: "#0f2a2a", muted: "#587676", border: "#cfe6e3" },
  ink:      { brand: "#60a5fa", brandContrast: "#0b1220", accent: "#1c2431", bg: "#0e1116", surface: "#161b23", text: "#eef2f7", muted: "#9aa7b8", border: "#263041" },
  indigo:   { brand: "#4338ca", brandContrast: "#ffffff", accent: "#e6e8ff", bg: "#fbfbff", surface: "#ffffff", text: "#161638", muted: "#60608a", border: "#dcdcf3" },
  espresso: { brand: "#6f4e37", brandContrast: "#ffffff", accent: "#efe7e0", bg: "#fbfaf9", surface: "#ffffff", text: "#231a14", muted: "#6f625a", border: "#e6dcd4" },
  forest:   { brand: "#166534", brandContrast: "#ffffff", accent: "#def5e4", bg: "#f9fcf9", surface: "#ffffff", text: "#10281a", muted: "#587264", border: "#d3e8d9" },
  slate:    { brand: "#334155", brandContrast: "#ffffff", accent: "#e8edf3", bg: "#ffffff", surface: "#ffffff", text: "#0f172a", muted: "#64748b", border: "#e2e8f0" },
  orange:   { brand: "#c2410c", brandContrast: "#ffffff", accent: "#ffe9d6", bg: "#fffaf6", surface: "#ffffff", text: "#1f1409", muted: "#75604b", border: "#f2d9c2" },
};

const FAMILY_THEME: Record<Family, ThemePreset> = {
  appointment: "rose", menu: "espresso", portfolio: "slate", emergency: "orange",
};
const FAMILY_FONT: Record<Family, FontStyle> = {
  appointment: "sans", menu: "serif", portfolio: "serif", emergency: "condensed",
};

const SYSTEM = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const FONTS: Record<FontStyle, { heading: string; weight: string; transform: string; tracking: string }> = {
  sans:      { heading: SYSTEM, weight: "650", transform: "none", tracking: "-0.02em" },
  serif:     { heading: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif', weight: "500", transform: "none", tracking: "-0.015em" },
  rounded:   { heading: 'ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI", system-ui, sans-serif', weight: "700", transform: "none", tracking: "-0.01em" },
  condensed: { heading: '"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif', weight: "800", transform: "uppercase", tracking: "0.01em" },
};

export const themeOf = (b: Business): ThemePreset => b.theme?.preset ?? FAMILY_THEME[b.family];
export const fontOf = (b: Business): FontStyle => b.theme?.font ?? FAMILY_FONT[b.family];

export function themeStyle(b: Business): CSSProperties {
  const c = { ...THEMES[themeOf(b)], ...(b.theme?.colors ?? {}) };
  const f = FONTS[fontOf(b)];
  return {
    "--c-brand": hexToRgb(c.brand),
    "--c-brand-contrast": hexToRgb(c.brandContrast),
    "--c-accent": hexToRgb(c.accent),
    "--c-bg": hexToRgb(c.bg),
    "--c-surface": hexToRgb(c.surface),
    "--c-text": hexToRgb(c.text),
    "--c-muted": hexToRgb(c.muted),
    "--c-border": hexToRgb(c.border),
    "--font-body": SYSTEM,
    "--font-heading": f.heading,
    "--heading-weight": f.weight,
    "--heading-transform": f.transform,
    "--heading-tracking": f.tracking,
    backgroundColor: `rgb(${hexToRgb(c.bg)})`,
  } as CSSProperties;
}
