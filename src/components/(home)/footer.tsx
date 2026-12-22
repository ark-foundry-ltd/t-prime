// src/components/(home)/footer.tsx
import { Mail, MapPin, Phone } from "lucide-react";

const links = [
  { label: "Photo tour", href: "#gallery" },
  { label: "Floor plans", href: "#floor-plans" },
  { label: "RSVP", href: "#rsvp" },
];

// TODO: replace with your real contact details.
const contact = [
  { icon: Phone, label: "+234 800 000 0000", href: "tel:+2348000000000" },
  { icon: Mail, label: "hello@tprime.com", href: "mailto:hello@tprime.com" },
  { icon: MapPin, label: "Port Harcourt, Rivers State", href: undefined },
];

// TODO: replace with the real Ark Foundry Ltd email.
const developerEmail = "mailto:arkfoundryltd@gmail.com";

const linkClass =
  "text-sm text-pry-clr/70 transition hover:text-acc-clr focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr";

export default function Footer() {
  return (
    <footer className="sec-ff bg-mono-clr px-6 py-14 text-pry-clr md:px-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-14">
          {/* Brand */}
          <div>
            <a href="#" className="font-sans text-2xl font-semibold">
              T-prime <span className="text-acc-clr">Investment</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-pry-clr/70">
              Premium properties, presented with the detail you need to decide with
              confidence.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-sans mb-4 text-lg">Explore</h2>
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
            <h2 className="font-sans mb-4 text-lg">Contact</h2>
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

        <div className="mt-12 flex flex-col gap-4 border-t border-pry-clr/15 pt-6 text-xs text-pry-clr/60 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <p>&copy; {new Date().getFullYear()} T-prime Investment. All rights reserved.</p>
            <p>
              Developed by{" "}
              <a
                href={developerEmail}
                className="font-semibold text-pry-clr transition hover:text-acc-clr focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr"
              >
                Ark Foundry Ltd
              </a>
            </p>
          </div>
          <p className="max-w-md md:text-right">
            Floor plans and dimensions are indicative and may change. Details are
            believed accurate but not guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}