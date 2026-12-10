"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  underline?: boolean;
  children: ReactNode;
};

function isInPageHash(href: string) {
  return href.includes("#");
}

export default function NavLink({
  href,
  active = false,
  onClick,
  className,
  underline = true,
  children,
}: NavLinkProps) {
  const classes = cn(underline && "nav-link", "t-nav text-current", className);

  if (isInPageHash(href)) {
    return (
      <a
        href={href}
        onClick={onClick}
        data-active={active ? "true" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      data-active={active ? "true" : undefined}
      className={classes}
    >
      {children}
    </Link>
  );
}
