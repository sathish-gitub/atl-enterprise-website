"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteData } from "@/lib/site-data";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 28);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg shadow-slate-900/10" : ""
      }`}
    >
      <div
        className={`transition-all duration-300 ${
          isTransparent ? "border-transparent bg-transparent" : "border-b border-slate-200 bg-white/95"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/" className="inline-flex items-center">
              <Image
                src={siteData.assets.logoDark}
                alt="ATL Enterprise Ltd"
                width={170}
                height={46}
                priority
                className="h-auto w-[120px] sm:w-[142px] lg:w-[156px]"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 lg:gap-8">
            <nav className="hidden items-center gap-7 lg:flex">
              {siteData.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition duration-300 ${
                    isTransparent
                      ? "text-black [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] hover:text-black/80"
                      : "text-slate-700 hover:text-[var(--atl-orange)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="tel:07737451754"
                className={`inline-flex items-center gap-1 text-sm font-semibold transition duration-300 ${
                  isTransparent
                    ? "text-black [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] hover:text-black/80"
                    : "text-[var(--atl-navy)] hover:text-[var(--atl-orange)]"
                }`}
                aria-label="Call ATL Enterprise on 07737451754"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>07737451754</span>
              </a>
            </nav>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--atl-navy)] px-3 py-2 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/20 sm:px-4 lg:px-5"
            >
              <span className="text-white">Enquiry</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--atl-navy)]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition duration-300 lg:hidden ${
                isTransparent
                  ? "border-white/60 bg-white/10 text-white"
                  : "border-slate-200 text-slate-700"
              }`}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-3">
              {siteData.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-2 py-2 font-medium text-slate-700 transition duration-300 hover:bg-slate-100 hover:text-[var(--atl-orange)]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
                <a
                  href="tel:07737451754"
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-[var(--atl-navy)]"
                >
                  <Phone className="h-4 w-4" />
                  <span>07737451754</span>
                </a>
              <Link
                href="/contact"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--atl-navy)] px-5 py-2.5 font-semibold text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-white">Enquiry</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--atl-navy)]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
