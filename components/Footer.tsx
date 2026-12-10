import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { activeSocialLinks, cities, primaryNav, services, site } from "@/lib/site";

async function copyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  const social = activeSocialLinks();
  const credit = site.agency.credit;
  const creditName = site.agency.name;
  const creditIndex = credit.indexOf(creditName);
  const creditStart = creditIndex >= 0 ? credit.slice(0, creditIndex) : credit;

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo-link" aria-label="Moura Construction Group, home">
            <Logo variant="footer" />
          </Link>
          <p className="footer-name">{site.name}</p>
          <p>{site.tagline}</p>
          <p>{site.serviceLine}</p>
        </div>

        <nav aria-label="Quick links">
          <h2>Quick Links</h2>
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.href}>
                <Link href={service.href}>{service.navLabel}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact &amp; Service Areas</h2>
          <ul className="footer-contact">
            <li>{site.contactName}</li>
            <li>
              <a href={site.telHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={site.smsHref}>Text Us</a>
            </li>
            <li>
              <a className="email-link" href={site.emailHref}>
                {site.email}
              </a>
            </li>
          </ul>
          <p className="footer-area-label">Service area</p>
          <p className="footer-cities">{cities.map((city) => city.name).join(", ")}</p>
          <Link href="/service-areas">View service areas</Link>
        </div>
      </div>

      {social.length ? (
        <ul className="social-row">
          {social.map((item) => (
            <li key={item.href}>
              <a href={item.href} aria-label={item.label} target="_blank" rel="noopener noreferrer">
                <Icon name={item.icon} />
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="legal">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>
          {creditStart}
          {creditIndex >= 0 ? (
            <a href={site.agency.href} target="_blank" rel="noopener noreferrer">
              {creditName}
            </a>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
