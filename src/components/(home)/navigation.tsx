// src/components/(home)/navigation.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 flex h-[84px] items-center justify-between gap-3 px-6 transition-colors duration-300 md:px-12 ${
        scrolled
          ? "bg-white/95 shadow-lg shadow-black/10 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <a
        href="#"
        className="flex min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr md:gap-3"
      >
        {/* Crops the empty space around the mark */}
        <span className="relative block h-11 w-8 shrink-0 overflow-hidden">
          <Image
            src="/2.png"
            alt=""
            width={70}
            height={70}
            priority
            className={`absolute left-1/2 top-1/2 h-[70px] w-[70px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition duration-300 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
          />
        </span>
        <span
          className={`truncate font-sans text-lg font-semibold leading-none transition-colors duration-300 md:text-xl ${
            scrolled ? "text-pry-clr" : "text-txt-clr"
          }`}
        >
          T-prime <span className="text-acc-clr">Investment</span>
        </span>
      </a>
      <a
        href="#rsvp"
        className="sec-ff shrink-0 whitespace-nowrap rounded-full bg-acc-clr px-4 py-2.5 text-xs font-semibold tracking-wide text-pry-clr transition hover:bg-acc-hover-clr focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc-clr md:px-5"
      >
        RSVP<span className="hidden sm:inline"> to Open House</span>
      </a>
    </header>
  );
}