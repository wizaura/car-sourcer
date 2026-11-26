
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import BrandButton from "@/components/ui/BrandButton";

const navItems = [
  { label: "Countries", href: "/#countries" },
  { label: "Process", href: "/#process" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Articles", href: "/blogs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const transparentHeader = isHomePage && !scrolled;

  return (
    <>
      {/* Header */}
      <header
        className={[
          "fixed inset-x-0 top-0 z-50",
          "transition-all duration-300 ease-out",
          "bg-white",
          "lg:bg-white/95",
          transparentHeader
            ? "lg:border-b-transparent lg:bg-transparent lg:shadow-none"
            : "border-b border-[#e8dcd6]/80 shadow-[0_4px_24px_rgba(35,24,17,0.05)]",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 transition-all duration-300 sm:px-10 lg:px-14 lg:py-3">

          {/* Brand */}
          <Link
            href="/"
            aria-label="98 Auto home"
            onClick={() => setMenuOpen(false)}
            className="relative z-[60] flex shrink-0 items-center"
          >
            <Image
              src="/logo-1.png"
              alt="98 Auto"
              width={160}
              height={64}
              priority
              fetchPriority="high"
              sizes="160px"
              className="h-12 w-auto object-contain sm:h-16"
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-2 text-sm font-medium text-[#27231f] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#ff4d12] after:transition-all after:duration-300 hover:text-[#ff4d12] hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <BrandButton
              href="/contact"
              variant="orange"
              size="md"
              className="rounded-xl"
            >
              Source Your Car
            </BrandButton>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative z-[60] flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e8dcd6] bg-white text-[#171614] transition-colors hover:border-[#ff4d12] md:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay - outside header */}
      <div
        id="mobile-navigation"
        className={[
          "fixed inset-0 z-40 md:hidden",
          "min-h-dvh bg-[#faf5f2]",
          "transition-all duration-300 ease-out",
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none",
        ].join(" ")}
        aria-hidden={!menuOpen}
      >
        <div className="flex min-h-dvh flex-col px-6 pb-10 pt-28">

          {/* Navigation links */}
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="flex items-center justify-between border-b border-[#e8dcd6] py-5 text-2xl font-medium tracking-tight"
              >
                <span className="text-[#171614]">{item.label}</span>

                <span className="text-[#ff4d12]">
                  <ArrowUpRight size={23} />
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="mt-8">
            <BrandButton
              href="/contact"
              size="lg"
              className="w-full"
            >
              Source Your Car
            </BrandButton>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-12">
            <p className="text-xs tracking-[0.16em] text-[#796a63]">
              DUBAI, UAE · SOURCING BUILT AROUND YOU
            </p>
          </div>
        </div>
      </div>
    </>
  );
}