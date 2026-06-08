import { homeCopy, siteConfig } from "@/config/site";

export function Footer() {
  type FooterLink = (typeof siteConfig.footerLinks)[number];

  const footerLinkByLabel = new Map(siteConfig.footerLinks.map((link) => [link.label, link]));
  const policyLinks = ["Privacy", "Shipping", "Returns"]
    .map((label) => footerLinkByLabel.get(label))
    .filter((link): link is FooterLink => Boolean(link));
  const serviceLinks = ["Contact", "Sizing"]
    .map((label) => footerLinkByLabel.get(label))
    .filter((link): link is FooterLink => Boolean(link));

  return (
    <footer className="site-footer">
      <div className="site-footer__rule" aria-hidden="true" />
      <div className="site-footer__statement-block">
        <div className="site-footer__statement">
          <p>
            <span>Built for cold starts.</span>
            <span>Stay ready. Move sharp.</span>
          </p>
          <span className="site-footer__year" aria-label="Copyright 2026">
            ©26
          </span>
        </div>
      </div>
      <div className="site-footer__copy-block">
        <p className="site-footer__body">
          {homeCopy.summary} Carefully designed for cold starts, release days, and everyday use.
        </p>
      </div>
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <p>{siteConfig.brandName}</p>
          <p>All rights reserved © 2026</p>
        </div>
        <address>
          {siteConfig.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <div className="site-footer__links">
          {policyLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label === "Privacy" ? "Privacy Policy" : link.label}
            </a>
          ))}
        </div>
        <div className="site-footer__links">
          {siteConfig.socialLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="site-footer__links">
          {serviceLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label === "Contact" ? "Let's talk" : link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
