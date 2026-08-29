import Link from "next/link";
import { siteConfig } from "@/data/site";
import { serviceFlow } from "@/data/services";
import PebbleLogo from "@/components/ui/PebbleLogo";

const footerLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-pebble-border bg-pebble-dark-light">
      <div className="section-padding container-site section-gap-sm">
        {/* Final brand statement */}
        <div className="border-b border-pebble-border pb-8 lg:pb-10">
          <p className="display-text text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.88] tracking-[-0.04em] text-pebble-cream">
            MAKE SOME
            <span className="block text-pebble-orange">NOISE.</span>
          </p>
        </div>

        <div className="grid gap-8 pt-8 lg:grid-cols-[1.2fr_1.8fr] lg:gap-12 lg:pt-10">
          <div className="min-w-0">
            <PebbleLogo variant="light" height={40} href="/" />
            <p className="text-body mt-4 max-w-md text-pebble-stone lg:mt-5">
              {siteConfig.tagline}. {siteConfig.supportingIdea}
            </p>
            <p className="text-body mt-2 text-pebble-cream-muted">{siteConfig.email}</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <div>
              <h3 className="text-eyebrow mb-3 text-pebble-stone">Navigate</h3>
              <ul className="space-y-1">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-underline inline-flex min-h-[44px] items-center text-body text-pebble-cream-muted hover:text-pebble-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-eyebrow mb-3 text-pebble-stone">Capabilities</h3>
              <ul className="space-y-1">
                {serviceFlow.map((s) => (
                  <li key={s} className="text-body leading-snug text-pebble-cream-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-eyebrow mb-3 text-pebble-stone">Connect</h3>
              <ul className="space-y-1">
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[44px] items-center text-body text-pebble-cream-muted hover:text-pebble-cream"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[44px] items-center text-body text-pebble-cream-muted hover:text-pebble-cream"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[44px] items-center text-body text-pebble-cream-muted hover:text-pebble-cream"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 border-t border-pebble-border pt-6 text-xs text-pebble-stone lg:mt-10 lg:text-sm">
          <span>© {new Date().getFullYear()} Pebble Media</span>
          <Link href="/contact" className="hover:text-pebble-cream">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
