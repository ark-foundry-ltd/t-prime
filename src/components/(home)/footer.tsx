// src/components/(home)/footer.tsx
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

const links = [
  { label: "Photo tour", href: "#gallery" },
  { label: "Floor plans", href: "#floor-plans" },
  { label: "RSVP", href: "#rsvp" },
];

// TODO: replace with your real contact details.
const contact = [
  { icon: Phone, label: "+234 813 132 1906", href: "tel:+2348131321906" },
  { icon: Phone, label: "+234 7069475359", href: "tel:+2347069475359" },
  { icon: Mail, label: "teeprimeproperties.ng@gmail.com", href: "mailto:teeprimeproperties.ng@gmail.com" },
  { icon: MapPin, label: "Port Harcourt, Rivers State", href: undefined },
];

// TODO: replace with the real Ark Foundry Ltd email.
const developerEmail = "mailto:arkfoundryltd@gmail.com";

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr";

const linkClass = `text-sm text-pry-clr/70 transition hover:text-acc-clr ${focusClass}`;

const headingClass =
  "mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-pry-clr/50";

export default function Footer() {
  return (
    <footer className="sec-ff bg-mono-clr px-6 py-14 text-pry-clr md:px-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1.2fr] md:gap-14">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
<a href="#" className={`block w-fit ${focusClass}`}>
  <Image
    src="/tp-logo.png"
    alt="T-prime Investment"
    width={300}
    height={70}
    className="h-6 w-44 object-cover md:h-7 md:w-56"
  />
</a>
<p className="mt-4 max-w-xs text-sm leading-relaxed text-pry-clr/70">
  Premium properties, presented with the detail you need to decide with
  confidence.
</p>
            <p className="mt-0 max-w-xs text-sm leading-relaxed text-pry-clr/70">
              Premium properties, presented with the detail you need to decide with
              confidence.
            </p>
            <a
              href="#rsvp"
              className={`mt-6 inline-flex items-center gap-2 rounded-full bg-pry-clr px-5 py-2.5 text-xs font-semibold tracking-wide text-mono-clr transition hover:bg-pry-clr/85 ${focusClass}`}
            >
              RSVP to Open House
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className={headingClass}>Explore</h2>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-3">
              {contact.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon size={16} className="shrink-0 text-acc-clr" aria-hidden="true" />
                  {href ? (
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                  ) : (
                    <span className="text-sm text-pry-clr/70">{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-pry-clr/15 pt-6 text-xs text-pry-clr/60">
          <p className="max-w-2xl leading-relaxed">
            Floor plans and dimensions are indicative and may change. Details are
            believed accurate but not guaranteed.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
            <p>&copy; {new Date().getFullYear()} T-prime Investment. All rights reserved.</p>
            <p>
              Developed by{" "}
              <a
                href={developerEmail}
                className={`font-semibold text-pry-clr transition hover:text-acc-clr ${focusClass}`}
              >
                Ark Foundry Ltd
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}