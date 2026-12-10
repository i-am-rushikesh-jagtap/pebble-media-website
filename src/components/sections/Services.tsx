"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { services, servicesCopy } from "@/data/services";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import "./services.css";

export default function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    let observer: IntersectionObserver | undefined;
    let cancelFailSafe: () => void = () => {};

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<HTMLElement>("[data-services-line]");
      const lead = root.querySelector<HTMLElement>("[data-services-lead]");
      const stack = root.querySelector<HTMLElement>("[data-services-stack]");
      const cta = root.querySelector<HTMLElement>("[data-services-cta]");
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(lines, { yPercent: 0 });
        gsap.set([lead, stack, cta].filter(Boolean), { opacity: 1, y: 0 });
        return;
      }

      gsap.set(lines, { yPercent: 110 });
      gsap.set(lead, { opacity: 0, y: 16 });
      gsap.set(stack, { opacity: 0, y: 28 });
      if (cta) gsap.set(cta, { opacity: 0, y: 16 });

      const settle = () => {
        gsap.set(lines, { yPercent: 0, clearProps: "transform" });
        gsap.set(lead, { opacity: 1, y: 0, clearProps: "transform" });
        gsap.set(stack, { opacity: 1, y: 0, clearProps: "transform" });
        if (cta) gsap.set(cta, { opacity: 1, y: 0, clearProps: "transform" });
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: ease.out },
        onComplete: settle,
      });

      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        once: true,
        onEnter: () => {
          tl.play();
        },
      });

      tl.to(lines, { yPercent: 0, duration: duration.reveal, stagger: 0.08 }, 0);
      tl.to(lead, { opacity: 1, y: 0, duration: 0.64 }, 0.18);
      tl.to(stack, { opacity: 1, y: 0, duration: 0.72 }, 0.26);
      if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.6 }, 0.42);

      if (typeof IntersectionObserver !== "undefined") {
        let timer: number | undefined;
        observer = new IntersectionObserver(
          ([entry]) => {
            window.clearTimeout(timer);
            if (!entry?.isIntersecting) return;
            timer = window.setTimeout(() => {
              if (tl.progress() === 0 && !tl.isActive()) {
                tl.progress(1);
                settle();
              }
            }, 900);
          },
          { threshold: 0.05 }
        );
        observer.observe(root);
        cancelFailSafe = () => window.clearTimeout(timer);
      }
    }, root);

    return () => {
      cancelFailSafe();
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} id="services" className="pm-services">
      <div className="pm-services-stage">
        <header className="pm-services-intro">
          <div className="pm-services-intro-main">
            <p className="pm-services-eyebrow">
              <span className="pm-services-eyebrow-index">
                {servicesCopy.index}
              </span>
              <span className="pm-services-eyebrow-slash" aria-hidden="true">
                /
              </span>
              <span className="pm-services-eyebrow-label">
                {servicesCopy.eyebrow}
              </span>
            </p>

            <h2 className="pm-services-headline t-display">
              {servicesCopy.headline.map((line) => (
                <span key={line.text} className="pm-services-line">
                  <span
                    data-services-line
                    className={
                      line.accent
                        ? "pm-services-line-inner pm-services-accent"
                        : "pm-services-line-inner"
                    }
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <p data-services-lead className="pm-services-lead t-lead text-muted">
            {servicesCopy.lead}
          </p>
        </header>

        <div data-services-stack className="pm-services-stack">
          {services.map((service, index) => {
            const image = service.image?.ready ? service.image : undefined;

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                data-panel={service.panel}
                data-has-media={image ? "true" : "false"}
                className="pm-services-card"
                style={
                  {
                    "--stack-i": index,
                    ...(image
                      ? { "--media-pos": service.imagePosition ?? "center" }
                      : null),
                  } as CSSProperties
                }
              >
                <p className="pm-services-card-index" aria-hidden="true">
                  {service.index}
                </p>

                <div className="pm-services-card-inner">
                  <div className="pm-services-card-copy">
                    <h3 className="pm-services-card-title">{service.title}</h3>
                    <p className="pm-services-card-body">
                      {service.description}
                    </p>
                  </div>

                  <div
                    className="pm-services-card-media"
                    aria-hidden={!image}
                  >
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(max-width: 759px) 92vw, 50vw"
                        className="pm-services-card-image"
                        unoptimized
                        priority={index === 0}
                      />
                    ) : (
                      <div className="pm-services-card-fallback">
                        <span className="pm-services-card-fallback-index">
                          {service.index}
                        </span>
                        <span className="pm-services-card-fallback-mark">
                          Service
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div data-services-cta className="pm-services-cta">
          <p className="pm-services-cta-kicker">{servicesCopy.cta.kicker}</p>
          <p className="pm-services-cta-line">{servicesCopy.cta.line}</p>
          <Button href={servicesCopy.cta.href} size="sm">
            {servicesCopy.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
