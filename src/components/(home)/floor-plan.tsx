"use client";

// src/components/(home)/floor-plan.tsx
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bath,
  BedDouble,
  Maximize2,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Building2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/(home)/reveal";

type Room = {
  name: string;
  detail: string;
  size?: string; // e.g. "5.2 × 4.1 m". Leave out until confirmed.
};

type FloorPlan = {
  id: string;
  name: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  area?: number; // square metres
  image?: string; // path in /public, e.g. "/floor-plans/two-bed.png". Leave empty until uploaded.
  imageAlt?: string;
  rooms: Room[];
};

// SAMPLE DATA: replace with the real plans and figures.
// Any plan without an `image` shows a clearly labelled placeholder
// until the architectural drawing is uploaded.
const plans: FloorPlan[] = [
  {
    id: "plan-a",
    name: "Plan A",
    propertyType: "2-bedroom apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    image: "/gallery/2-bedroom.jpg",
    imageAlt: "Architectural floor plan of the 2-bedroom apartment",
    rooms: [
      { name: "Bedrooms", detail: "Primary bedroom with en-suite, plus one guest bedroom" },
      { name: "Living and dining", detail: "Open-plan living and dining area" },
      { name: "Kitchen", detail: "Enclosed kitchen with a utility area" },
    ],
  },
  {
    id: "plan-b",
    name: "Plan B",
    propertyType: "3-bedroom apartment",
    bedrooms: 3,
    bathrooms: 3,
    area: 165,
    image: "/gallery/3-bedroom.jpg",
    imageAlt: "Architectural floor plan of the 3-bedroom apartment",
    rooms: [
      { name: "Bedrooms", detail: "Primary suite and two bedrooms, each with a bathroom" },
      { name: "Living and dining", detail: "Separate lounge and dining area" },
      { name: "Kitchen", detail: "Open kitchen with an island" },
    ],
  },
  {
    id: "plan-c",
    name: "Plan C",
    propertyType: "4-bedroom duplex",
    bedrooms: 4,
    bathrooms: 4,
    area: 240,
    image: "/gallery/4-bedroom.jpg",
    imageAlt: "Architectural floor plan of the 4-bedroom duplex",
    rooms: [
      { name: "Bedrooms", detail: "Four en-suite bedrooms across two floors" },
      { name: "Living and dining", detail: "Double-height living room with a dining area" },
      { name: "Kitchen", detail: "Large kitchen with a separate pantry" },
    ],
  },
];

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export default function FloorPlan() {
  const [activeId, setActiveId] = useState(plans[0].id);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const activeIndex = plans.findIndex((p) => p.id === activeId);
  const plan = plans[activeIndex];

  const openViewer = () => {
    if (!plan.image) return;
    lastFocused.current = document.activeElement as HTMLElement;
    setZoom(1);
    setViewerOpen(true);
  };

  const closeViewer = useCallback(() => {
    setViewerOpen(false);
    lastFocused.current?.focus();
  }, []);

  const zoomIn = useCallback(
    () => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP)),
    []
  );
  const zoomOut = useCallback(
    () => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP)),
    []
  );

  // Arrow-key navigation between tabs
  const onTabKeyDown = (e: React.KeyboardEvent) => {
    let next = activeIndex;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % plans.length;
    else if (e.key === "ArrowLeft") next = (activeIndex - 1 + plans.length) % plans.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = plans.length - 1;
    else return;

    e.preventDefault();
    setActiveId(plans[next].id);
    tabRefs.current[next]?.focus();
  };

  // Viewer: Esc to close, +/- to zoom, scroll lock
  useEffect(() => {
    if (!viewerOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "+" || e.key === "=") zoomIn();
      if (e.key === "-") zoomOut();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [viewerOpen, closeViewer, zoomIn, zoomOut]);

  const specs = [
    { icon: Building2, label: "Property type", value: plan.propertyType },
    { icon: BedDouble, label: "Bedrooms", value: String(plan.bedrooms) },
    { icon: Bath, label: "Bathrooms", value: String(plan.bathrooms) },
    {
      icon: Ruler,
      label: "Available area",
      value: plan.area ? `${plan.area} m²` : "To be confirmed",
    },
  ];

  const iconBtn =
    "rounded-full p-2 text-pry-clr/80 transition hover:bg-pry-clr/10 hover:text-pry-clr disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-acc-clr";

  return (
    <section
      id="floor-plans"
      className="sec-ff bg-mono-clr px-6 py-16 text-pry-clr md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-acc-clr">
          Floor plans
        </p>
        <h2 className="font-sans mb-3 text-3xl md:text-4xl font-semibold">Architectural Layouts</h2>
        <p className="mb-10 max-w-xl text-sm leading-relaxed text-pry-clr/70">
          Choose a plan to see its configuration, room arrangement and area.
        </p>
        </Reveal>

        <Reveal delay={0.1}>
        {/* Tabs: scrolls on small screens, scrollbar hidden */}
        <motion.div
          layoutScroll
          role="tablist"
          aria-label="Floor plan types"
          onKeyDown={onTabKeyDown}
          className="mb-10 flex gap-8 overflow-x-auto overflow-y-hidden border-b border-pry-clr/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {plans.map((p, i) => {
            const selected = p.id === activeId;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`relative shrink-0 pb-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-acc-clr ${
                  selected ? "text-pry-clr" : "text-pry-clr/50 hover:text-pry-clr/80"
                }`}
              >
                <span className="font-sans block text-lg font-semibold">{p.name}</span>
                <span className="block text-xs">{p.propertyType}</span>

                {selected && (
                  <motion.span
                    layoutId="floor-plan-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-acc-clr"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Active plan */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={plan.id}
            role="tabpanel"
            id={`panel-${plan.id}`}
            aria-labelledby={`tab-${plan.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14"
          >
            {/* Drawing */}
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-txt-clr">
                {plan.image ? (
                  <Image
                    key={plan.image}
                    src={plan.image}
                    alt={plan.imageAlt ?? `${plan.name} floor plan`}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-contain p-6 md:p-10"
                  />
                ) : (
                  <div className="absolute inset-4 flex flex-col items-center justify-center rounded border border-dashed border-pry-clr/30 p-6 text-center text-pry-clr md:inset-6">
                    <p className="font-sans text-xl">{plan.name}</p>
                    <p className="mt-2 text-sm text-pry-clr/70">
                      Architectural drawing pending upload
                    </p>
                    <p className="mt-1 text-xs text-pry-clr/50">
                      Placeholder only. This is not the floor plan.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-pry-clr/60">
                <p>
                  {plan.image
                    ? "Drawings are indicative and not to scale."
                    : "Dimensions will appear once the drawing is uploaded."}
                </p>
                <button
                  type="button"
                  onClick={openViewer}
                  disabled={!plan.image}
                  className="inline-flex items-center gap-2 font-semibold text-pry-clr transition hover:text-acc-clr disabled:cursor-not-allowed disabled:text-pry-clr/30 disabled:hover:text-pry-clr/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr"
                >
                  <Maximize2 size={14} aria-hidden="true" />
                  View in detail
                </button>
              </div>
            </div>

            {/* Details */}
            <div>
              <dl className="divide-y divide-pry-clr/15 border-y border-pry-clr/15">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-3 text-sm text-pry-clr/60">
                      <Icon size={16} className="text-acc-clr" aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className="font-sans text-right text-lg">{value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="font-sans mb-2 mt-10 text-xl font-semibold">Room arrangement</h3>
              <ul className="divide-y divide-pry-clr/15">
                {plan.rooms.map((room) => (
                  <li key={room.name} className="py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm font-semibold">{room.name}</p>
                      {room.size && (
                        <p className="text-xs text-pry-clr/60">{room.size}</p>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-pry-clr/70">
                      {room.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
        </Reveal>
      </div>

      {/* Detail viewer */}
      {viewerOpen && plan.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${plan.name} floor plan, detailed view`}
          className="fixed inset-0 z-50 flex flex-col bg-mono-clr text-pry-clr"
        >
          <div className="flex items-center justify-between border-b border-pry-clr/15 px-5 py-3 md:px-8">
            <div>
              <p className="font-sans text-lg">{plan.name}</p>
              <p className="text-xs text-pry-clr/60">{plan.propertyType}</p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                className={iconBtn}
              >
                <ZoomOut size={20} aria-hidden="true" />
              </button>
              <span className="w-12 text-center text-xs text-pry-clr/70" aria-live="polite">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                className={iconBtn}
              >
                <ZoomIn size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                disabled={zoom === 1}
                aria-label="Reset zoom"
                className={iconBtn}
              >
                <RotateCcw size={18} aria-hidden="true" />
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={closeViewer}
                aria-label="Close detailed view"
                className={`${iconBtn} ml-2`}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrolls and pans when zoomed in */}
          <div className="flex-1 overflow-auto bg-txt-clr p-4 md:p-8">
            <Image
              src={plan.image}
              alt={plan.imageAlt ?? `${plan.name} floor plan`}
              width={1600}
              height={1200}
              style={{ width: `${zoom * 100}%`, height: "auto", maxWidth: "none" }}
              className="mx-auto"
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}