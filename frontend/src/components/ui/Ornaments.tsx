import React from "react";

export function LotusDivider({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const stroke = light ? "#E2C15A" : "#D4AF37";
  const lineClass = light
    ? "bg-gradient-to-r from-transparent via-gold/70 to-transparent"
    : "bg-gradient-to-r from-transparent via-gold/80 to-transparent";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
      <svg
        width="34"
        height="22"
        viewBox="0 0 34 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 2C19.6 6.2 19.6 12.2 17 16.5C14.4 12.2 14.4 6.2 17 2Z"
          fill={stroke}
          fillOpacity="0.88"
        />
        <path
          d="M16.5 16.5C12.2 13.8 8.4 10.6 7.5 6.8C11.5 8.1 14.8 11.4 16.5 16.5Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.28"
        />
        <path
          d="M17.5 16.5C21.8 13.8 25.6 10.6 26.5 6.8C22.5 8.1 19.2 11.4 17.5 16.5Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.28"
        />
        <path
          d="M15.8 17C10.8 17.5 5.4 16.2 2 13.2C6.8 12.4 11.8 13.5 15.8 17Z"
          stroke={stroke}
          strokeWidth="1"
          fill={stroke}
          fillOpacity="0.16"
        />
        <path
          d="M18.2 17C23.2 17.5 28.6 16.2 32 13.2C27.2 12.4 22.2 13.5 18.2 17Z"
          stroke={stroke}
          strokeWidth="1"
          fill={stroke}
          fillOpacity="0.16"
        />
        <path d="M9 19.5H25" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"}>
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-gold-bright" : "text-maroon"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {isCenter ? (
        <LotusDivider className="my-4" light={light} />
      ) : (
        <div
          className={`my-4 h-[2px] w-20 rounded-full ${
            light ? "bg-gold" : "bg-gradient-to-r from-maroon via-gold to-transparent"
          }`}
        />
      )}
      {subtitle && (
        <p
          className={`text-base leading-relaxed ${
            light ? "text-ivory/85" : "text-ink-soft"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function TempleArchBand({ title, subtitle, breadcrumb }: { title: string; subtitle?: string; breadcrumb: string }) {
  return (
    <section className="maroon-surface relative overflow-hidden border-b border-gold/40 py-14 sm:py-20">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 100%, #D4AF37 0%, transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-bright">
          Home &nbsp;/&nbsp; {breadcrumb}
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-wide text-ivory sm:text-5xl">
          {title}
        </h1>
        <LotusDivider className="my-4" light />
        {subtitle && (
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function SacredCornerBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-gold/70" />
      <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-gold/70" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-gold/70" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-gold/70" />
      {children}
    </div>
  );
}
