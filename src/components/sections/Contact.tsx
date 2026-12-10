"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { assets } from "@/lib/assets";
import { contactCopy } from "@/data/contact";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import "./contact.css";

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    let observer: IntersectionObserver | undefined;
    let cancelFailSafe: () => void = () => {};

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<HTMLElement>("[data-contact-line]");
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(lines, { yPercent: 0 });
        gsap.set([bodyRef.current, mascotRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
        });
        return;
      }

      gsap.set(lines, { yPercent: 110 });
      gsap.set(bodyRef.current, { opacity: 0, y: 14 });
      gsap.set(mascotRef.current, { opacity: 0, x: 16, y: 0 });

      const settle = () => {
        gsap.set(lines, { yPercent: 0, clearProps: "transform" });
        gsap.set(bodyRef.current, {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        gsap.set(mascotRef.current, {
          opacity: 1,
          x: 0,
          y: 0,
          clearProps: "transform",
        });
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: ease.out },
        onComplete: settle,
      });

      tl.to(lines, { yPercent: 0, duration: duration.reveal, stagger: 0.08 }, 0);
      tl.to(
        mascotRef.current,
        { opacity: 1, x: 0, duration: 0.85, ease: ease.soft },
        0.1
      );
      tl.to(bodyRef.current, { opacity: 1, y: 0, duration: 0.58 }, 0.18);

      const play = () => {
        if (tl.progress() === 0 && !tl.isActive()) tl.play(0);
      };

      ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        once: true,
        onEnter: play,
      });

      if (root.getBoundingClientRect().top < window.innerHeight * 0.9) {
        play();
      }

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

  const mascot = assets.mascot.contact;

  return (
    <section ref={rootRef} id="contact" className="pm-contact">
      <div className="pm-contact-stage">
        <div className="pm-contact-copy">
          <p className="pm-contact-eyebrow">
            <span className="pm-contact-eyebrow-index">{contactCopy.index}</span>
            <span className="pm-contact-eyebrow-slash" aria-hidden="true">
              /
            </span>
            <span className="pm-contact-eyebrow-label">{contactCopy.eyebrow}</span>
          </p>

          <h2 className="pm-contact-headline">
            {contactCopy.headline.map((line) => (
              <span key={line.text} className="pm-contact-line">
                <span
                  data-contact-line
                  className={
                    line.accent
                      ? "pm-contact-line-inner pm-contact-accent"
                      : "pm-contact-line-inner"
                  }
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h2>

          <div ref={bodyRef} className="pm-contact-body">
            <p className="pm-contact-lead">{contactCopy.lead}</p>
            <div className="pm-contact-actions">
              <Button
                href={contactCopy.cta.href}
                variant="solid-dark"
                className="pm-contact-cta"
              >
                {contactCopy.cta.label}
              </Button>
              <p className="pm-contact-closing">{contactCopy.closing}</p>
            </div>
          </div>
        </div>

        <div ref={mascotRef} className="pm-contact-mascot">
          <Image
            src={mascot.src}
            alt={mascot.alt}
            width={mascot.width}
            height={mascot.height}
            unoptimized={mascot.src.toLowerCase().endsWith(".webp")}
            quality={82}
            sizes="(max-width: 599px) 70vw, (max-width: 899px) 42vw, 28rem"
            className="pm-contact-image"
            draggable={false}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
