"use client";
import { useEffect, useState } from "react";
import { Visual } from "./ui";

type Item = { src?: string; alt: string };

export default function Gallery({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  const ratios = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/3]"];

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {items.map((it, i) => {
          const tile = (
            <Visual
              src={it.src}
              alt={it.alt}
              label={it.alt}
              index={i}
              className={`w-full rounded-lg ${ratios[i % ratios.length]}`}
            />
          );
          return (
            <div key={i} className="mb-3 break-inside-avoid md:mb-4">
              {it.src ? (
                <button type="button" onClick={() => setOpen(i)} className="block w-full text-left" aria-label={`Open photo: ${it.alt}`}>
                  {tile}
                </button>
              ) : (
                tile
              )}
            </div>
          );
        })}
      </div>

      {open !== null && items[open]?.src && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={items[open].alt}
          onClick={() => setOpen(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={items[open].src} alt={items[open].alt} className="max-h-full max-w-full rounded-md object-contain" />
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 rounded-full bg-white/15 px-4 py-2 text-sm text-white hover:bg-white/25"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
