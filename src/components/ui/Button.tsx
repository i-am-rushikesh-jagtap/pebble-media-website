"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  RefObject,
} from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

const variants = {
  "solid-dark":
    "bg-black text-cream hover:bg-ink",
  "solid-orange":
    "bg-orange text-black hover:bg-orange-deep",
  "ghost-light":
    "bg-transparent text-white border border-white/80 hover:bg-white hover:text-orange-ink",
  "ghost-dark":
    "bg-transparent text-black border border-black/80 hover:bg-black hover:text-cream",
} as const;

type Variant = keyof typeof variants;

type ButtonBase = {
  variant?: Variant;
  size?: "sm" | "md";
  arrow?: boolean;
  /** Soft cursor pull on desktop. Off on touch / reduced motion. Default on. */
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = ButtonBase &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBase &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizes = {
  md: "px-5 py-2.5 text-[0.92rem]",
  sm: "px-4 py-2 text-[0.8125rem]",
} as const;

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-pill font-semibold tracking-tight transition-[background-color,color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out)] touch-target will-change-transform";

export default function Button(props: ButtonProps) {
  const {
    variant = "solid-dark",
    size = "md",
    arrow = true,
    magnetic = true,
    className,
    children,
    ...rest
  } = props;

  const magneticRef = useMagnetic<HTMLElement>({
    enabled: magnetic,
    strength: 0.3,
  });
  const anchorRef = magneticRef as RefObject<HTMLAnchorElement | null>;
  const buttonRef = magneticRef as RefObject<HTMLButtonElement | null>;

  const classes = cn("group", baseClass, sizes[size], variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest;

    if (href.includes("#")) {
      return (
        <a ref={anchorRef} href={href} className={classes} {...linkRest}>
          {content}
        </a>
      );
    }

    return (
      <Link ref={anchorRef} href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <button
      ref={buttonRef}
      type={buttonRest.type ?? "button"}
      className={classes}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
