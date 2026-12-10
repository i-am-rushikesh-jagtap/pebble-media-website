import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <header className={cn("max-w-[18ch]", className)}>
      {eyebrow ? (
        <p className="t-nav mb-3 text-muted uppercase tracking-[0.16em]">{eyebrow}</p>
      ) : null}
      <h2 className={cn("t-section whitespace-pre-line", titleClassName)}>{title}</h2>
    </header>
  );
}
