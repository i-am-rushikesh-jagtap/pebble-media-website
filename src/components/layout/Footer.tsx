import PebbleWordmark from "@/components/ui/PebbleWordmark";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";
import { footerNav } from "@/data/navigation";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import "./footer.css";

const social = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
  { label: "YouTube", href: siteConfig.social.youtube, icon: YoutubeIcon },
] as const;

export default function Footer() {
  return (
    <footer className="pm-footer">
      <div className="pm-footer-stage">
        <div className="pm-footer-grid">
          <div className="pm-footer-brand">
            <PebbleWordmark variant="light" height={26} />
            <p className="pm-footer-tagline">{siteConfig.description}</p>
            <div className="pm-footer-contact">
              <a
                href={`mailto:${siteConfig.email}`}
                className="pm-footer-email"
              >
                {siteConfig.email}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-footer-email"
              >
                WhatsApp: {siteConfig.whatsapp.display}
              </a>
              <span className="pm-footer-location">{siteConfig.location}</span>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="pm-footer-col-title">Explore</p>
            <ul className="pm-footer-nav-list">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="pm-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pm-footer-social-col">
            <div>
              <p className="pm-footer-col-title">Follow</p>
              <ul className="pm-footer-social-list" aria-label="Social media">
                {social.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pm-footer-social-link"
                    >
                      <Icon className="size-[1rem]" />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a href="#" className="pm-footer-top-btn">
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>

        <p className="pm-footer-watermark" aria-hidden="true">
          PEBBLE MEDIA<span className="pm-footer-watermark-dot">.</span>
        </p>

        <div className="pm-footer-bottom">
          <p>© 2026 {siteConfig.name}</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
