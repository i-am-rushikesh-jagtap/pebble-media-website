import { cn } from "@/lib/utils";
import type { SiteAsset } from "@/lib/assets";

type AssetPlaceholderProps = {
  asset: SiteAsset;
  className?: string;
};

export default function AssetPlaceholder({ asset, className }: AssetPlaceholderProps) {
  const [w, h] = asset.aspect.split(":").map(Number);
  const ratio = w && h ? `${w} / ${h}` : "1 / 1";

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-lg border border-dashed border-orange bg-cream-warm text-black",
        className
      )}
      style={{ aspectRatio: ratio }}
    >
      <figcaption className="absolute inset-0 flex flex-col justify-between p-5">
        <span className="t-nav uppercase tracking-[0.18em] text-orange-ink">
          Asset needed · {asset.aspect}
        </span>
        <div>
          <p className="t-subhead mb-2">{asset.alt}</p>
          <p className="t-body max-w-[42ch] text-[0.92rem] text-muted">{asset.notes}</p>
        </div>
      </figcaption>
    </figure>
  );
}
