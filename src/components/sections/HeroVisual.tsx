import { Bot, Cpu, ShieldCheck } from "lucide-react";

/**
 * Decorative laptop + dashboard illustration built from markup (no raster
 * art, no invented figures). It is purely presentational, so it is hidden
 * from assistive technology.
 */
export function HeroVisual() {
  const bars = [38, 56, 44, 70, 52, 84, 64];

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px]">
      {/* Background decoration */}
      <div className="absolute -top-8 -right-6 size-56 rounded-full bg-cyan/20 blur-3xl" />
      <div className="absolute -bottom-10 -left-8 size-64 rounded-full bg-brand/15 blur-3xl" />
      <div className="bg-dots absolute inset-0 -z-0 translate-x-6 translate-y-6 rounded-[2rem] opacity-70" />

      {/* Laptop screen */}
      <div className="relative rounded-[1.25rem] bg-navy p-2.5 shadow-lift sm:p-3">
        <div className="overflow-hidden rounded-xl bg-white">
          {/* Window bar */}
          <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2">
            <span className="size-2 rounded-full bg-navy/20" />
            <span className="size-2 rounded-full bg-navy/20" />
            <span className="size-2 rounded-full bg-navy/20" />
            <span className="ml-3 h-2 w-24 rounded-full bg-line" />
          </div>

          <div className="grid grid-cols-[44px_1fr] sm:grid-cols-[56px_1fr]">
            {/* Sidebar */}
            <div className="flex flex-col items-center gap-3 border-r border-line bg-canvas py-4">
              <span className="gradient-brand size-6 rounded-md" />
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="size-5 rounded-md bg-tint" />
              ))}
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 p-3 sm:gap-4 sm:p-4">
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-28 rounded-full bg-navy/80" />
                <span className="h-2 w-12 rounded-full bg-line" />
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {["bg-brand", "bg-cyan", "bg-navy"].map((tone) => (
                  <div key={tone} className="rounded-lg border border-line p-2 sm:p-2.5">
                    <span className={`block size-2.5 rounded-full ${tone}`} />
                    <span className="mt-2 block h-2 w-3/4 rounded-full bg-line" />
                    <span className="mt-1.5 block h-3 w-1/2 rounded-full bg-tint" />
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="rounded-lg border border-line p-3">
                <svg viewBox="0 0 240 84" className="h-16 w-full sm:h-20" role="presentation">
                  <defs>
                    <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16B8E8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#16B8E8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0879D9" />
                      <stop offset="100%" stopColor="#16B8E8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 66 C 24 60, 36 40, 60 44 S 100 62, 124 38 S 170 14, 196 26 S 226 20, 240 10 L 240 84 L 0 84 Z"
                    fill="url(#hero-area)"
                  />
                  <path
                    d="M0 66 C 24 60, 36 40, 60 44 S 100 62, 124 38 S 170 14, 196 26 S 226 20, 240 10"
                    fill="none"
                    stroke="url(#hero-line)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Bars */}
              <div className="flex h-10 items-end gap-2 sm:h-12">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={i % 2 === 0 ? "gradient-dark flex-1 rounded-t-md" : "gradient-brand flex-1 rounded-t-md"}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop base */}
      <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-2xl bg-gradient-to-b from-navy/80 to-navy shadow-soft" />

      {/* Floating capability cards */}
      <div className="absolute top-10 -left-3 hidden items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lift sm:flex lg:-left-8">
        <span className="gradient-brand grid size-8 place-items-center rounded-lg text-white">
          <ShieldCheck className="size-4" strokeWidth={2} />
        </span>
        <span className="font-heading text-sm font-semibold text-navy">Cyber Security</span>
      </div>
      <div className="absolute right-0 bottom-16 hidden items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lift sm:flex lg:-right-6">
        <span className="gradient-dark grid size-8 place-items-center rounded-lg text-white">
          <Bot className="size-4" strokeWidth={2} />
        </span>
        <span className="font-heading text-sm font-semibold text-navy">AI & Otomasi</span>
      </div>
      <div className="absolute -bottom-2 left-6 hidden items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lift md:flex">
        <span className="grid size-8 place-items-center rounded-lg bg-cyan text-white">
          <Cpu className="size-4" strokeWidth={2} />
        </span>
        <span className="font-heading text-sm font-semibold text-navy">IoT Solution</span>
      </div>
    </div>
  );
}
