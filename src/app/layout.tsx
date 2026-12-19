import "./globals.css";
import type { Metadata, Viewport } from "next";
import { getBusiness, isDemo } from "@/lib/business";
import { themeStyle } from "@/lib/themes";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export function generateMetadata(): Metadata {
  const b = getBusiness();
  const title = `${b.name} | ${b.category} in ${b.address.city}`;
  return {
    title,
    description: b.description,
    metadataBase: b.siteUrl ? new URL(b.siteUrl) : undefined,
    robots: isDemo(b) ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title, description: b.description, type: "website", locale: "en_IN" },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const b = getBusiness();
  return (
    <html lang="en" style={themeStyle(b)}>
      <body className="bg-bg pb-20 text-ink antialiased md:pb-0">{children}</body>
    </html>
  );
}
