// src/components/(home)/navigation.tsx
"use client";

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
      className={`sticky top-0 z-50 flex h-[84px] items-center justify-between gap-3 px-6 text-txt-clr transition-colors duration-300 md:px-12 ${
        scrolled
          ? "bg-pry-clr/90 shadow-lg shadow-black/20 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <a href="#" className="font-sans min-w-0 truncate text-lg md:text-xl font-semibold">
        T-prime <span className="text-acc-clr">Investment</span>
      </a>
      <a
        href="#rsvp"
        className="sec-ff shrink-0 whitespace-nowrap rounded-full bg-acc-clr px-4 py-2.5 text-xs font-semibold tracking-wide text-pry-clr transition hover:bg-acc-hover-clr focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-txt-clr md:px-5"
      >
        RSVP<span className="hidden sm:inline"> to Open House</span>
      </a>
    </header>
  );
}