import Image from "next/image";
import type { Brand } from "@/data/brands";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  brand: Brand;
  className?: string;
};

export default function BrandLogo({ brand, className }: BrandLogoProps) {
  if (!brand.logo) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center min-h-12 px-4 text-[0.95rem] font-semibold tracking-tight text-black/55",
          className
        )}
      >
        {brand.name}
      </span>
    );
  }

  return (
    <Image
      src={brand.logo}
      alt={`${brand.name} logo`}
      width={160}
      height={48}
      className={cn("h-10 w-auto object-contain", className)}
    />
  );
}
