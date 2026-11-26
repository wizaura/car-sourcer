import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

export default function BlogHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#171614] px-5 pb-12 pt-20 text-white sm:px-8 sm:pb-16 sm:pt-24 lg:pb-20 lg:pt-32">
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#ff4d12]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#ff4d12]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#ff4d12]" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ff6a38] sm:text-xs">
            The 98 Auto Journal
          </p>
        </div>

        {/* Heading */}
        <div className="max-w-7xl">
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.065em]">
            A little more
            insight.
            <br />
            <span className="text-white/35">A better drive.</span>
          </h1>
        </div>

        {/* Bottom information */}
        <div className="mt-6 flex flex-col justify-between gap-8 border-t border-white/15 pt-7 sm:mt-16 sm:flex-row sm:items-end lg:mt-12">
          <div className="max-w-xl">
            <p className="text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Stories, perspectives and practical advice to help you discover
              the right car, explore new possibilities and make every
              decision with confidence.
            </p>

            <Link
              href="#latest-stories"
              className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#ff4d12]"
            >
              Explore our stories

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:border-[#ff4d12] hover:bg-[#ff4d12] hover:text-white">
                <ArrowDownRight size={17} />
              </span>
            </Link>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff4d12]">
              Automotive / Lifestyle / Insights
            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Dubai, UAE · 98 Auto
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}