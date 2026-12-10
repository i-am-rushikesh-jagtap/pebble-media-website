import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: "div" | "section" | "article" | "header" | "footer";
  wide?: boolean;
  className?: string;
  children: ReactNode;
};

export default function Container({
  as: Tag = "div",
  wide = false,
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "w-full mx-auto px-[var(--section-x)]",
        wide ? "max-w-[var(--content-wide)]" : "max-w-[var(--content-max)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
