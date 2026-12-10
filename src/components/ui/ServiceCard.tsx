import type { CSSProperties } from "react";
import Image from "next/image";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
};

/** Compact service tile — kept for foundation / alternate layouts. */
export default function ServiceCard({ service, className }: ServiceCardProps) {
  const image = service.image?.ready ? service.image : undefined;

  return (
    <article
      data-service-card
      data-panel={service.panel}
      data-has-media={image ? "true" : "false"}
      className={cn("pm-service-card", className)}
      style={
        image
          ? ({
              "--media-pos": service.imagePosition ?? "center",
            } as CSSProperties)
          : undefined
      }
    >
      {image ? (
        <div className="pm-service-card-media">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 559px) 94vw, (max-width: 899px) 90vw, 40vw"
            className="pm-service-card-image"
            quality={85}
          />
        </div>
      ) : null}

      <div className="pm-service-card-body">
        <div className="pm-service-card-top">
          <span className="pm-service-card-index" aria-hidden="true">
            {service.index}
          </span>
        </div>
        <h3 className="pm-service-card-title">{service.title}</h3>
        <p className="pm-service-card-copy">{service.description}</p>
      </div>
    </article>
  );
}
