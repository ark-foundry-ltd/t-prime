"use client";

// src/components/(home)/gallery.tsx
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import Reveal from "@/components/(home)/reveal";

type Photo = { src: string; alt: string };
type Rect = { left: number; top: number; width: number; height: number };

// Put your images in public/gallery/ and list ALL of them here.
// The first 5 show in the grid; the lightbox navigates through every photo.
const photos: Photo[] = [
  { src: "/gallery/living_room.jpg", alt: "Living room with a grey sofa and plants" },
  { src: "/gallery/kitchen_naija.jpg", alt: "Couple cooking in the kitchen" },
  { src: "/gallery/lounge.jpg", alt: "Open lounge with large windows" },
  { src: "/gallery/pool.jpg", alt: "Pool and terrace at the back of the house" },
  { src: "/gallery/pool.jpg", alt: "Palm trees beside the pool" }, // TODO: use the correct file
];

const PREVIEW_COUNT = 5;

// The photo frame grows out of its tile and shrinks back into it
const frame: Variants = {
  closed: (tile: Rect | null) => (tile ? { ...tile, opacity: 1 } : { opacity: 0 }),
  open: (target: Rect) => ({ ...target, opacity: 1 }),
};

const fade: Variants = { closed: { opacity: 0 }, open: { opacity: 1 } };

// Next and previous slide in the direction of travel
const slide: Variants = {
  enter: (dir: number) => ({ x: dir * 80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -80, opacity: 0 }),
};

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [hidden, setHidden] = useState<number | null>(null); // tile currently "lifted out"
  const [origin, setOrigin] = useState<Rect | null>(null);
  const [returnTo, setReturnTo] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [ratios, setRatios] = useState<Record<string, number>>({});

  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const total = photos.length;
  const preview = photos.slice(0, PREVIEW_COUNT);
  const isOpen = active !== null;
  const transition = { duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] as const };

  const rectOf = (i: number): Rect | null => {
    const r = tileRefs.current[i]?.getBoundingClientRect();
    return r ? { left: r.left, top: r.top, width: r.width, height: r.height } : null;
  };

  // Largest box with the photo's shape that fits between the header and caption
  const targetFor = (src: string): Rect => {
    const ratio = ratios[src] ?? 3 / 2;
    const padX = viewport.w >= 768 ? 96 : 16;
    const maxW = viewport.w - padX * 2;
    const maxH = viewport.h - 140;
    const width = Math.min(maxW, maxH * ratio);
    const height = width / ratio;
    return { width, height, left: (viewport.w - width) / 2, top: 76 + (maxH - height) / 2 };
  };

  const open = (index: number) => {
    lastFocused.current = document.activeElement as HTMLElement;
    setViewport({ w: window.innerWidth, h: window.innerHeight });
    setOrigin(rectOf(index));
    setDirection(0);
    setHidden(index);
    setActive(index);
  };

  const close = () => {
    if (active === null) return;
    setReturnTo(rectOf(active));
    setHidden(active < PREVIEW_COUNT ? active : null);
    setActive(null);
    lastFocused.current?.focus({ preventScroll: true });
  };

  const go = useCallback(
    (step: 1 | -1) => {
      setDirection(step);
      setActive((i) => {
        if (i === null) return i;
        const n = (i + step + total) % total;
        setHidden(n < PREVIEW_COUNT ? n : null);
        return n;
      });
    },
    [total]
  );

  // Keep the latest close() for the keyboard listener
  const closeFn = useRef(close);
  useEffect(() => {
    closeFn.current = close;
  });

  // Keyboard controls, resize + scroll lock while the lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFn.current();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen, go]);

  const tileBase =
    "group relative block overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc-clr";

  const navBtn =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-pry-clr/60 p-3 transition hover:bg-acc-clr hover:text-pry-clr focus-visible:outline-2 focus-visible:outline-acc-clr";

  return (
    <section id="gallery" className="sec-ff bg-txt-clr px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-acc-clr">
          Photo tour
        </p>
        <h2 className="font-sans mb-8 text-3xl text-pry-clr md:text-4xl font-semibold">
          Inside the Property
        </h2>
        </Reveal>

        {/* Grid: one large tile on the left, four smaller on the right */}
        <div className="grid grid-cols-2 gap-1.5 md:h-[420px] md:grid-cols-[1.5fr_1fr_1fr] md:grid-rows-2">
          {preview.map((photo, i) => (
            <motion.button
              key={`${photo.src}-${i}`}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              aria-label={`Open photo ${i + 1} of ${total}: ${photo.alt}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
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
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  setRatios((r) => ({ ...r, [photo.src]: naturalWidth / naturalHeight }));
                }}
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                  hidden === i ? "invisible" : ""
                }`}
              />
            </motion.button>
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
      <AnimatePresence custom={returnTo} onExitComplete={() => setHidden(null)}>
        {active !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-50 text-txt-clr"
            onClick={close}
          >
            <motion.div variants={fade} transition={transition} className="absolute inset-0 bg-mono-clr" />

            <motion.div
              variants={fade}
              transition={transition}
              className="relative flex items-center justify-between px-5 py-4 md:px-8"
            >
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
            </motion.div>

            {/* Expanding photo frame */}
            <motion.div
              variants={frame}
              custom={targetFor(photos[active].src)}
              initial={origin ?? { opacity: 0 }}
              animate={{ ...targetFor(photos[active].src), opacity: 1 }}
              exit="closed"
              transition={transition}
              className="fixed overflow-hidden rounded-md"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={active}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={photos[active].src}
                    alt={photos[active].alt}
                    fill
                    sizes="100vw"
                    priority
                    draggable={false}
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <motion.div variants={fade} transition={transition}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous photo"
                className={`${navBtn} left-2 md:left-6`}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next photo"
                className={`${navBtn} right-2 md:right-6`}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>

              <p className="absolute inset-x-0 bottom-0 px-6 py-4 text-center text-sm text-txt-clr/70">
                {photos[active].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}