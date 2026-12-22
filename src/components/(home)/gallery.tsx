"use client";

// src/components/(home)/gallery.tsx
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Photo = { src: string; alt: string };

// Put your images in public/gallery/ and list ALL of them here.
// The first 5 show in the grid; the lightbox navigates through every photo.
const photos: Photo[] = [
  { src: "/gallery/living_room.jpg", alt: "Living room with a grey sofa and plants" },
  { src: "/gallery/kitchen_naija.jpg", alt: "Couple cooking in the kitchen" },
  { src: "/gallery/lounge.jpg", alt: "Open lounge with large windows" },
  { src: "/gallery/pool.jpg", alt: "Pool and terrace at the back of the house" },
  { src: "/gallery/pool.jpg", alt: "Palm trees beside the pool" },
];

const PREVIEW_COUNT = 5;

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const total = photos.length;
  const preview = photos.slice(0, PREVIEW_COUNT);
  const isOpen = active !== null;

  const open = (index: number) => {
    lastFocused.current = document.activeElement as HTMLElement;
    setActive(index);
  };

  const close = useCallback(() => {
    setActive(null);
    lastFocused.current?.focus();
  }, []);

  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, next, prev]);

  const tileBase =
    "group relative block overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc-clr";

  return (
    <section id="gallery" className="sec-ff bg-txt-clr px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-acc-clr">
          Photo tour
        </p>
        <h2 className="font-sans mb-8 text-3xl text-pry-clr md:text-4xl font-semibold">
          Inside the Property
        </h2>

        {/* Grid: one large tile on the left, four smaller on the right */}
        <div className="grid grid-cols-2 gap-1.5 md:h-[420px] md:grid-cols-[1.5fr_1fr_1fr] md:grid-rows-2">
          {preview.map((photo, i) => (
            <button
              key={`${photo.src}-${i}`}
              type="button"
              onClick={() => open(i)}
              aria-label={`Open photo ${i + 1} of ${total}: ${photo.alt}`}
              className={`${tileBase} ${
                i === 0
                  ? "col-span-2 aspect-[16/10] md:col-span-1 md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 768px) 27vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs">
          <p className="text-muted-clr">
            Showing {preview.length} of {total} photos
          </p>
          <button
            type="button"
            onClick={() => open(0)}
            className="font-semibold text-pry-clr hover:text-acc-clr focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr"
          >
            View all {total} photos
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex flex-col bg-mono-clr text-txt-clr backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-sm text-txt-clr/70" aria-live="polite">
              {active + 1} / {total}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="rounded-full p-2 text-pry-clr bg-mono-clr cursor-pointer transition hover:bg-txt-clr/10 focus-visible:outline-2 focus-visible:outline-acc-clr"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image
              key={photos[active].src}
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="100vw"
              priority
              className="object-contain px-4 md:px-24"
            />

            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-pry-clr/60 p-3 transition hover:bg-acc-clr hover:text-pry-clr focus-visible:outline-2 focus-visible:outline-acc-clr md:left-6"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-pry-clr/60 p-3 transition hover:bg-acc-clr hover:text-pry-clr focus-visible:outline-2 focus-visible:outline-acc-clr md:right-6"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <p className="px-6 py-4 text-center text-sm text-txt-clr/70">
            {photos[active].alt}
          </p>
        </div>
      )}
    </section>
  );
}