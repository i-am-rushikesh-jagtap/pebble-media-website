"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";
import PebbleLogo from "@/components/ui/PebbleLogo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-[var(--nav-height)] transition-colors duration-300",
          scrolled
            ? "border-b border-pebble-border bg-pebble-dark/95 backdrop-blur-md"
            : "bg-pebble-dark/80 backdrop-blur-sm"
        )}
      >
        <nav
          className="section-padding container-site mx-auto flex h-full items-center justify-between"
          aria-label="Main navigation"
        >
          <PebbleLogo variant="light" height={30} className="sm:max-h-8" />

          <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline touch-target inline-flex items-center text-sm uppercase tracking-widest text-pebble-cream-muted transition-colors hover:text-pebble-cream"
                  data-cursor="explore"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button
              href="/contact"
              variant="secondary"
              className="!px-5 !py-2.5 !text-xs"
            >
              {siteConfig.navCta}
            </Button>
          </div>

          <button
            type="button"
            className="touch-target relative z-[60] flex flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={cn(
                "block h-px w-6 bg-pebble-cream transition-all duration-300",
                menuOpen && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-pebble-cream transition-all duration-300",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-pebble-cream transition-all duration-300",
                menuOpen && "-translate-y-[7px] -rotate-45"
              )}
            />
          </button>
        </nav>
      </header>

      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-0 z-[55] flex flex-col bg-pebble-dark transition-[opacity,visibility] duration-300 motion-reduce:transition-none lg:hidden",
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        )}
      >
        <div className="flex h-[var(--nav-height)] shrink-0 items-center section-padding">
          <PebbleLogo variant="light" height={28} href="/" />
        </div>

        <div className="flex flex-1 flex-col justify-center gap-1 section-padding pb-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="touch-target display-text flex items-center py-2 text-[clamp(2rem,8vw,3rem)] font-bold leading-none text-pebble-cream transition-colors hover:text-pebble-orange focus-visible:text-pebble-orange"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6">
            <Button href="/contact" className="w-full sm:w-auto" onClick={closeMenu}>
              {siteConfig.navCta}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
