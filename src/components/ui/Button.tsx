import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  dataCursor?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  dataCursor = "lets-go",
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "btn-magnetic display-text inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wide transition-colors duration-300 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-sm lg:px-7 lg:text-sm";

  const variants = {
    primary:
      "bg-pebble-orange text-pebble-white hover:bg-pebble-cream hover:text-pebble-dark",
    secondary:
      "border border-pebble-border bg-transparent text-pebble-cream hover:border-pebble-orange hover:text-pebble-orange",
    ghost: "bg-transparent text-pebble-cream hover:text-pebble-orange px-0 min-h-0",
  };

  const content = (
    <>
      <span>{children}</span>
      {variant !== "ghost" && (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} data-cursor={dataCursor}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      data-cursor={dataCursor}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
