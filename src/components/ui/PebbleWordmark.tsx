import type { MouseEventHandler } from "react";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/lib/assets";
import { cn } from "@/lib/utils";

type PebbleWordmarkProps = {
  variant?: "orange" | "light" | "dark";
  href?: string | null;
  height?: number;
  priority?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const sources = {
  orange: assets.branding.logo,
  light: assets.branding.logoLight,
  dark: assets.branding.logoDark,
} as const;

export default function PebbleWordmark({
  variant = "orange",
  href = "/",
  height = 28,
  priority = false,
  className,
  onClick,
}: PebbleWordmarkProps) {
  const asset = sources[variant];
  const width = Math.round(height * (asset.width / asset.height));

  const image = (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={width}
      height={height}
      unoptimized
      priority={priority}
      className={cn("h-auto w-auto", className)}
      style={{ maxHeight: height }}
    />
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="Pebble Media home"
      className="inline-flex items-center"
      onClick={onClick}
    >
      {image}
    </Link>
  );
}
