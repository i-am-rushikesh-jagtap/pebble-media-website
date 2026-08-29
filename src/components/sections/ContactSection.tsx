"use client";

import { useState, FormEvent } from "react";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";

const budgetRanges = [
  "Under ₹5L",
  "₹5L – ₹15L",
  "₹15L – ₹50L",
  "₹50L+",
  "Not sure yet",
];

const fieldClass =
  "form-field border-b border-pebble-border bg-transparent text-pebble-cream outline-none transition-colors focus:border-pebble-orange";

export default function ContactSection({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("success");
  };

  return (
    <section
      className={`section-padding container-site relative ${compact ? "section-gap-sm" : "section-gap"} overflow-hidden border-t border-pebble-border/60`}
      aria-labelledby="contact-heading"
      id="contact"
    >
      <p
        className="pointer-events-none absolute -right-4 top-8 hidden select-none text-[clamp(5rem,14vw,11rem)] font-bold leading-none text-pebble-cream/[0.025] lg:block"
        aria-hidden="true"
      >
        MOVE
      </p>

      <div className="relative grid gap-8 md:gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
        <div className="min-w-0 lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
          <p className="text-eyebrow text-pebble-stone">Contact</p>
          <h2
            id="contact-heading"
            className="display-text text-section-title mt-2 font-bold leading-[0.95] text-pebble-cream"
          >
            <span className="block">GOT A BRAND</span>
            <span className="block">WORTH</span>
            <span className="block text-pebble-orange">MOVING?</span>
          </h2>
          <p className="text-body mt-4 max-w-md text-pebble-cream-muted lg:mt-5">
            Let&apos;s turn the next idea into something people remember.
          </p>

          {!compact && (
            <div className="mt-5 space-y-1.5 text-pebble-stone lg:mt-6">
              <p className="text-body">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link-underline text-pebble-cream hover:text-pebble-orange"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="text-body">{siteConfig.location}</p>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative min-w-0 space-y-5 border border-pebble-border bg-pebble-dark-light/25 p-5 sm:space-y-6 sm:p-6 lg:p-8"
          noValidate
        >
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <div>
              <label htmlFor="name" className="text-eyebrow mb-2 block text-pebble-stone">
                Name
              </label>
              <input id="name" name="name" type="text" required className={fieldClass} />
            </div>
            <div>
              <label htmlFor="company" className="text-eyebrow mb-2 block text-pebble-stone">
                Company
              </label>
              <input id="company" name="company" type="text" className={fieldClass} />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <div>
              <label htmlFor="email" className="text-eyebrow mb-2 block text-pebble-stone">
                Email
              </label>
              <input id="email" name="email" type="email" required className={fieldClass} />
            </div>
            <div>
              <label htmlFor="phone" className="text-eyebrow mb-2 block text-pebble-stone">
                Phone
              </label>
              <input id="phone" name="phone" type="tel" className={fieldClass} />
            </div>
          </div>

          <div>
            <label htmlFor="project" className="text-eyebrow mb-2 block text-pebble-stone">
              What are you looking to build?
            </label>
            <input id="project" name="project" type="text" className={fieldClass} />
          </div>

          <div>
            <label htmlFor="budget" className="text-eyebrow mb-2 block text-pebble-stone">
              Budget range (optional)
            </label>
            <select id="budget" name="budget" className={fieldClass} defaultValue="">
              <option value="" disabled>
                Select a range
              </option>
              {budgetRanges.map((range) => (
                <option key={range} value={range} className="bg-pebble-dark">
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="text-eyebrow mb-2 block text-pebble-stone">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className={`${fieldClass} min-h-[120px] resize-none py-3`}
            />
          </div>

          {status === "success" && (
            <p className="text-body text-pebble-orange" role="status">
              Thanks — your message is noted. We&apos;ll be in touch soon.
            </p>
          )}

          <Button type="submit" className="w-full sm:w-auto">
            Start the Conversation
          </Button>
        </form>
      </div>
    </section>
  );
}
