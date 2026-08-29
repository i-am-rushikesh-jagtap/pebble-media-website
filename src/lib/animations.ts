import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./utils";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function fadeUp(
  element: Element | Element[] | null,
  options?: { delay?: number; duration?: number; y?: number }
) {
  if (!element || prefersReducedMotion()) {
    if (element) gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  gsap.from(element, {
    opacity: 0,
    y: options?.y ?? 60,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: "power3.out",
  });
}

export function splitTextReveal(
  container: HTMLElement | null,
  selector = "[data-reveal-word]"
) {
  if (!container || prefersReducedMotion()) return;

  const words = container.querySelectorAll(selector);
  gsap.from(words, {
    opacity: 0,
    y: 40,
    rotateX: -20,
    stagger: 0.06,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });
}

export function pinSection(
  trigger: Element | null,
  pin: Element | null,
  end: string | number = "+=200%"
) {
  if (!trigger || !pin || prefersReducedMotion()) return;

  ScrollTrigger.create({
    trigger,
    start: "top top",
    end,
    pin,
    pinSpacing: true,
    anticipatePin: 1,
  });
}

export { gsap, ScrollTrigger };
