interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="section-padding container-site pb-8 pt-[calc(var(--nav-height)+1.5rem)] sm:pb-10 sm:pt-[calc(var(--nav-height)+2rem)] md:pb-12">
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.24em] text-pebble-stone">
          {eyebrow}
        </p>
      )}
      <h1 className="display-text text-section-title mt-2 max-w-[18ch] font-bold text-pebble-cream md:max-w-[22ch] lg:max-w-none">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-pebble-cream-muted sm:mt-4 sm:text-base md:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}
