// src/components/Hero.tsx
import Image from "next/image";

const stats = [
  { value: "4", label: "Bedrooms" },
  { value: "3", label: "Bathrooms" },
  { value: "2,400", label: "Sq ft" },
  { value: "0.21 ac", label: "Lot" },
  { value: "2018", label: "Year built" },
  { value: "₦35M", label: "Offered at" },
];

export default function Hero() {
  return (
    <section className="sec-ff relative -mt-21 flex min-h-160 flex-col overflow-hidden bg-pry-clr text-txt-clr md:min-h-190">
      {/* Background photo: public/white_house.jpg */}
      <Image
        src="/outside.jpg"
        alt="Bright living room with large windows overlooking the lake"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Gradient: clear at the top, deep navy at the bottom so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent via-45% to-pry-clr" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-pry-clr via-pry-clr/80 to-transparent" />

      {/* Headline block */}
      <div className="relative z-10 mt-auto px-6 pb-10 md:px-12 md:pb-12">
        {/* <p className="mb-6 inline-block border border-txt-clr px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-txt-clr font-sans">
          Open house · This weekend
        </p> */}

        <h1 className="font-sans max-w-3xl text-5xl leading-[1.05] md:text-7xl font-semibold">
          1802 Lakeview Terrace
          <br />
          Omagwa, PH 511101
        </h1>

        <p className="mt-5 text-sm text-acc-clr md:text-base">
          Omagwa &nbsp;•&nbsp; Offered at ₦35M
        </p>
      </div>

      {/* Stats bar */}
      <dl className="relative z-10 grid grid-cols-3 border-t border-txt-clr/15 bg-pry-clr/85 backdrop-blur-sm md:grid-cols-6">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse px-4 py-5 text-center ${
              i % 3 !== 0 ? "border-l border-txt-clr/15" : ""
            } ${i > 0 ? "md:border-l md:border-txt-clr/15" : "md:border-l-0"} ${
              i >= 3 ? "border-t border-txt-clr/15 md:border-t-0" : ""
            }`}
          >
            <dt className="mt-1 text-[11px] uppercase tracking-widest text-txt-clr/55">
              {s.label}
            </dt>
            <dd className="font-sans text-2xl text-acc-clr md:text-3xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}