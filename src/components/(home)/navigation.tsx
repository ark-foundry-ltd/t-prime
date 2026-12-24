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
  className="flex min-w-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr"
>
  <Image
    src="/tp-logo.png"
    alt="T-prime Investment"
    width={300}
    height={70}
    priority
    className={`h-auto w-44 max-w-full object-contain transition duration-300 md:w-56 ${
      scrolled ? "" : "brightness-0 invert"
    }`}
  />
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