"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import PebbleWordmark from "@/components/ui/PebbleWordmark";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLink from "@/components/layout/NavLink";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import "./header.css";

const MENU_ID = "mobile-navigation";
const HIDE_AFTER = 140;
const DIRECTION_DELTA = 12;

function hashFromHref(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index) : "";
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [onOrange, setOnOrange] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [entered, setEntered] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const wasMenuOpen = useRef(false);
  const lastScrollY = useRef(0);
  const menuOpenRef = useRef(false);
  const headerFocused = useRef(false);
  const suppressHideUntil = useRef(0);

  const closeMenu = useCallback(() => {
    document.body.style.overflow = "";
    setMenuOpen(false);
  }, []);

  const revealHeader = useCallback(() => {
    setHidden(false);
    suppressHideUntil.current = Date.now() + 1000;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash);
      revealHeader();
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [revealHeader]);

  // Scroll-spy: highlight the section that owns the viewport midline.
  useEffect(() => {
    const sectionIds = primaryNav
      .map((item) => hashFromHref(item.href).replace(/^#/, ""))
      .filter(Boolean);

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const updateActive = () => {
      if (menuOpenRef.current) return;

      const marker = window.scrollY + window.innerHeight * 0.28;
      let current = "";

      for (const section of sections) {
        const top = section.offsetTop;
        if (marker >= top) current = `#${section.id}`;
      }

      // Near page bottom, force the last in-view section.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        const last = sections[sections.length - 1];
        if (last) current = `#${last.id}`;
      }

      setActiveHash((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - lastScrollY.current;
      lastScrollY.current = y;

      setScrolled(y > 8);

      if (
        menuOpenRef.current ||
        headerFocused.current ||
        y <= HIDE_AFTER ||
        Date.now() < suppressHideUntil.current
      ) {
        setHidden(false);
        return;
      }

      if (delta > DIRECTION_DELTA) setHidden(true);
      else if (delta < -DIRECTION_DELTA) setHidden(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const onFocusIn = () => {
      headerFocused.current = true;
      setHidden(false);
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget;
      if (next instanceof Node && header.contains(next)) return;
      headerFocused.current = false;
    };

    header.addEventListener("focusin", onFocusIn);
    header.addEventListener("focusout", onFocusOut);
    return () => {
      header.removeEventListener("focusin", onFocusIn);
      header.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    const surface = document.querySelector("[data-header-surface='orange']");
    if (!surface) {
      const frame = window.requestAnimationFrame(() => setOnOrange(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setOnOrange(Boolean(entry?.isIntersecting)),
      { rootMargin: "-10% 0px -72% 0px", threshold: 0 }
    );
    observer.observe(surface);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 960px)");
    const onChange = () => {
      if (media.matches) closeMenu();
      setHidden(false);
      lastScrollY.current = window.scrollY;
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMenu]);

  useEffect(() => {
    if (menuOpen) {
      wasMenuOpen.current = true;
      return;
    }
    if (!wasMenuOpen.current) return;
    wasMenuOpen.current = false;
    menuButtonRef.current?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const panel = document.getElementById(MENU_ID);
    if (!panel) return;

    const panelItems = [
      ...panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ),
    ];
    const toggle = menuButtonRef.current;
    const focusable = toggle ? [toggle, ...panelItems] : panelItems;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const frame = window.requestAnimationFrame(
      () => (panelItems[0] ?? first)?.focus()
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const lightChrome = onOrange && !menuOpen;

  return (
    <>
      <header
        ref={headerRef}
        data-hidden={hidden && !menuOpen ? "true" : "false"}
        data-scrolled={scrolled ? "true" : "false"}
        data-orange={onOrange ? "true" : "false"}
        data-menu={menuOpen ? "true" : "false"}
        onAnimationEnd={(event) => {
          if (event.animationName.includes("headerEnter")) setEntered(true);
        }}
        className={cn("pm-header header-smart", !entered && "header-enter")}
      >
        <div className="pm-header-blur" aria-hidden="true" />

        <nav className="pm-header-nav" aria-label="Primary">
          <div className="pm-header-brand">
            <PebbleWordmark
              variant={lightChrome ? "light" : "orange"}
              height={32}
              priority
              className="pm-header-logo"
              onClick={(event) => {
                if (window.location.pathname === "/") {
                  event.preventDefault();
                  setActiveHash("");
                  if (window.location.hash) {
                    window.history.replaceState(null, "", "/");
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            />
          </div>

          <div className="pm-header-end">
            <ul className="pm-header-links">
              {primaryNav.map((item) => {
                const hash = hashFromHref(item.href);
                return (
                  <li key={item.href}>
                    <NavLink
                      href={item.href}
                      active={activeHash === hash}
                      underline={false}
                      onClick={() => {
                        setActiveHash(hash);
                        revealHeader();
                      }}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              className="pm-header-cta"
              onClick={() => {
                setActiveHash("");
                revealHeader();
                closeMenu();
              }}
            >
              {siteConfig.navCta}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className="pm-header-menu touch-target"
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span
                className="pm-header-burger"
                data-open={menuOpen ? "true" : "false"}
                aria-hidden="true"
              >
                <span />
                <span />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        id={MENU_ID}
        activeHash={activeHash}
        onNavigate={(hash) => {
          setActiveHash(hash);
          revealHeader();
        }}
      />
    </>
  );
}
