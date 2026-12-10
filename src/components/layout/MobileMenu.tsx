"use client";

import Button from "@/components/ui/Button";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  id: string;
  activeHash: string;
  onNavigate?: (hash: string) => void;
};

export default function MobileMenu({
  open,
  onClose,
  id,
  activeHash,
  onNavigate,
}: MobileMenuProps) {
  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={cn(
        "fixed inset-0 z-[45] flex flex-col bg-cream text-black min-[960px]:hidden",
        "transition-[opacity,visibility] duration-[var(--duration-base)] ease-[var(--ease-out)]",
        open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
      )}
    >
      <nav
        className="flex h-full flex-col justify-between px-[var(--section-x)] pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(var(--nav-height)+1.15rem)]"
        aria-label="Mobile"
      >
        <ul className="flex flex-col gap-0.5">
          {primaryNav.map((item, index) => {
            const hash = item.href.slice(item.href.indexOf("#"));
            const active = activeHash === hash;
            return (
              <li
                key={item.href}
                className={cn(
                  "origin-left transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out)]",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                )}
                style={{
                  transitionDelay: open ? `${70 + index * 45}ms` : "0ms",
                }}
              >
                <a
                  href={item.href}
                  onClick={() => {
                    onNavigate?.(hash);
                    onClose();
                  }}
                  data-active={active ? "true" : undefined}
                  className="font-display block py-1.5 text-[clamp(2.35rem,10.5vw,3.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] transition-colors duration-[var(--duration-base)] hover:text-orange-ink focus-visible:text-orange-ink data-[active=true]:text-orange-ink"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div
          className={cn(
            "flex flex-col gap-5 pt-8 transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out)]",
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          )}
          style={{ transitionDelay: open ? "280ms" : "0ms" }}
        >
          <Button
            href="/contact"
            size="md"
            onClick={() => {
              onNavigate?.("");
              onClose();
            }}
          >
            {siteConfig.navCta}
          </Button>
          <a
            href={`mailto:${siteConfig.email}`}
            className="w-fit text-[0.8rem] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            {siteConfig.email}
          </a>
        </div>
      </nav>
    </div>
  );
}
