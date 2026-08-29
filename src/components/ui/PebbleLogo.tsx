import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PebbleLogoProps {
  variant?: "light" | "dark";
  className?: string;
  href?: string;
  height?: number;
}

export default function PebbleLogo({
  variant = "light",
  className,
  href = "/",
  height = 36,
}: PebbleLogoProps) {
  const src =
    variant === "light"
      ? "/logos/pebble-logo-light.svg"
      : "/logos/pebble-logo-dark.svg";
  const width = Math.round(height * (1393 / 483));

  const image = (
    <Image
      src={src}
      alt="Pebble Media"
      width={width}
      height={height}
      className={cn("h-auto w-auto max-h-[var(--logo-max-h)]", className)}
      style={
        {
          "--logo-max-h": `${height}px`,
        } as CSSProperties
      }
      priority
    />
  );

  if (!href) return image;

  return (
    <Link href={href} data-cursor="explore" aria-label="Pebble Media home">
      {image}
    </Link>
  );
}
