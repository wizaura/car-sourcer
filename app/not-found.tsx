
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Home,
  Search,
} from "lucide-react";
import BrandButton from "@/components/ui/BrandButton";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100svh-80px)] items-center justify-center overflow-hidden bg-[#faf8f6] px-5 py-12 sm:py-14">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#ff4d12]/[0.04] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-neutral-300/20 blur-3xl" />
        <div className="absolute right-[8%] top-[12%] hidden text-[200px] font-semibold leading-none tracking-tighter text-[#171614]/[0.025] lg:block">
          404
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Eyebrow */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff4d12]/20 bg-[#ff4d12]/[0.05] px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d12]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff4d12]">
            Unexpected detour
          </span>
        </div>

        {/* 404 */}
        <h1 className="text-[clamp(100px,20vw,170px)] font-semibold leading-[0.8] tracking-[-0.09em] text-[#171614]">
          4<span className="text-[#ff4d12]">0</span>4
        </h1>

        <div className="mx-auto my-6 flex max-w-[140px] items-center justify-center gap-3">
          <div className="h-px flex-1 bg-neutral-300" />
          <Compass size={17} strokeWidth={1.5} className="text-[#ff4d12]" />
          <div className="h-px flex-1 bg-neutral-300" />
        </div>

        {/* Main copy */}
        <h2 className="text-2xl font-medium tracking-tight text-[#171614] sm:text-4xl">
          Looks like this page took a wrong turn.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-neutral-500">
          We checked the map, asked the sat-nav and even took a U-turn.
          No luck. This page seems to have driven off.
        </p>

        {/* Helpful information */}
        <div className="mx-auto mt-7 grid max-w-lg gap-3 text-left sm:grid-cols-2">
          <div className="flex gap-3 rounded-xl border border-neutral-200/80 bg-white/70 p-4">
            <Search
              size={17}
              className="mt-0.5 shrink-0 text-[#ff4d12]"
            />
            <div>
              <p className="text-xs font-semibold text-[#171614]">
                Wrong address?
              </p>
              <p className="mt-1 text-[11px] leading-5 text-neutral-500">
                Check the URL. It might have taken a wrong turn too.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-neutral-200/80 bg-white/70 p-4">
            <Compass
              size={17}
              className="mt-0.5 shrink-0 text-[#ff4d12]"
            />
            <div>
              <p className="text-xs font-semibold text-[#171614]">
                Need directions?
              </p>
              <p className="mt-1 text-[11px] leading-5 text-neutral-500">
                Head back home and find your next destination.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        {/* Actions */}
<div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
  <BrandButton
    href="/"
    variant="orange"
    size="md"
    arrow="diagonal"
  >
    Back to homepage
  </BrandButton>

  <BrandButton
    href="/blogs"
    variant="outline"
    size="md"
    arrow="right"
  >
    Explore our journal
  </BrandButton>
</div>

        {/* Footer */}
        <div className="mt-10 border-t border-neutral-200 pt-5">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight text-[#171614]"
          >
            98<span className="text-[#ff4d12]">.</span> AUTO
          </Link>
          <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Your next destination starts here.
          </p>
        </div>
      </div>
    </main>
  );
}
