"use client";

// src/components/(home)/rsvp.tsx
import { useState } from "react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";

type Slot = { id: string; day: string; time: string };

const slots: Slot[] = [
  { id: "sat", day: "Saturday, Apr 5", time: "1:00 PM – 4:00 PM" },
  { id: "sun", day: "Sunday, Apr 6", time: "12:00 PM – 3:00 PM" },
];

const agentOptions = [
  "No, I'm unrepresented",
  "Yes, I have an agent",
  "I'm an agent",
];

type RsvpData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  slot: string;
  agent: string;
};

// TODO: replace with your real submission (API route, server action, email service).
async function submitRsvp(data: RsvpData) {
  console.log("RSVP submitted:", data);
  await new Promise((resolve) => setTimeout(resolve, 800));
}

const labelClass =
  "mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-pry-clr/70";
const fieldClass =
  "w-full rounded-md border border-pry-clr/15 bg-bg-clr px-3.5 py-2.5 text-sm text-pry-clr placeholder:text-muted-clr transition focus:border-acc-clr focus:outline-2 focus:outline-offset-0 focus:outline-acc-clr";

export default function Rsvp() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [confirmedSlot, setConfirmedSlot] = useState<Slot | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data: RsvpData = {
      firstName: String(fd.get("firstName") ?? "").trim(),
      lastName: String(fd.get("lastName") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      slot: String(fd.get("slot") ?? ""),
      agent: String(fd.get("agent") ?? ""),
    };

    setStatus("submitting");
    try {
      await submitRsvp(data);
      setConfirmedSlot(slots.find((s) => s.id === data.slot) ?? null);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="rsvp"
      className="sec-ff bg-pry-clr px-6 py-16 text-txt-clr md:px-12 md:py-24"
    >
      <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-2 md:gap-16">
        {/* Left: schedule */}
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-acc-clr">
            Open house schedule
          </p>
          <h2 className="font-sans mb-6 text-4xl leading-[1.1] md:text-5xl font-semibold">
            Come see it
            in Person
          </h2>
          <p className="mb-8 max-w-md text-sm leading-relaxed text-txt-clr/70">
            This beautifully updated craftsman in the heart of Green Hills won&rsquo;t
            last. RSVP so your agent knows to expect you, and to receive the full
            property disclosure packet in advance.
          </p>

          <ul className="divide-y divide-txt-clr/15 border-y border-txt-clr/15">
            {slots.map((slot) => (
              <li
                key={slot.id}
                className="flex items-center justify-between gap-4 py-4"
              >
                <span className="font-sans text-lg text-acc-clr">{slot.day}</span>
                <span className="text-sm text-txt-clr/70">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: form card */}
        <div className="rounded-md bg-txt-clr p-6 text-pry-clr shadow-2xl md:p-8">
          {status === "success" ? (
            <div className="py-8 text-center" role="status">
              <CheckCircle2
                size={40}
                className="mx-auto mb-4 text-acc-clr"
                aria-hidden="true"
              />
              <h3 className="font-sans mb-2 text-2xl">You&rsquo;re on the list</h3>
              <p className="mx-auto mb-6 max-w-xs text-sm leading-relaxed text-pry-clr/70">
                {confirmedSlot
                  ? `We'll see you on ${confirmedSlot.day}, ${confirmedSlot.time}. `
                  : ""}
                The disclosure packet and directions will be sent 24 hours before.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-sm font-semibold text-pry-clr underline-offset-4 hover:text-acc-clr hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc-clr"
              >
                Reserve another spot
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate={false} className="space-y-4">
              <div>
                <h3 className="font-sans text-2xl font-semibold">Reserve Your Spot</h3>
                <p className="mt-1 text-xs text-muted-clr">
                  We&rsquo;ll send the disclosure packet and directions 24 hours before.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rsvp-first" className={labelClass}>
                    First name
                  </label>
                  <input
                    id="rsvp-first"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder="Andrea"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="rsvp-last" className={labelClass}>
                    Last name
                  </label>
                  <input
                    id="rsvp-last"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder="Collins"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="rsvp-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="andrea@email.com"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="rsvp-phone" className={labelClass}>
                  Phone number
                </label>
                <input
                  id="rsvp-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="0801 234 5678"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="rsvp-slot" className={labelClass}>
                  Which date?
                </label>
                <div className="relative">
                  <select
                    id="rsvp-slot"
                    name="slot"
                    required
                    defaultValue={slots[0].id}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    {slots.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.day}, {slot.time}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-pry-clr/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-agent" className={labelClass}>
                  Working with an agent?
                </label>
                <div className="relative">
                  <select
                    id="rsvp-agent"
                    name="agent"
                    defaultValue={agentOptions[0]}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    {agentOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-pry-clr/60"
                  />
                </div>
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-red-600">
                  We couldn&rsquo;t save your RSVP. Check your connection and try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-pry-clr px-4 py-3 text-sm font-semibold text-txt-clr transition hover:bg-pry-clr/90 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc-clr"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Sending RSVP
                  </>
                ) : (
                  "RSVP for Open House"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}