import type { Metadata } from "next";
import {
  absoluteUrl,
  allowIndexing,
  cities,
  services,
  site,
  siteUrl,
  type ServiceContent,
} from "@/lib/site";

export const homeTitle =
  "Crown Molding Specialists | Custom Finish Carpentry & Painting in Southwest Florida";

export const homeDescription =
  "Crown molding specialists in Southwest Florida. Moura Construction Group also installs finish carpentry, tongue-and-groove and shiplap ceilings, wood beams, fireplaces, and window finishes, and paints interiors and exteriors. Text or call for a crown molding estimate.";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: url ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      url,
      locale: "en_US",
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function businessJsonLd() {
  const sameAs = [site.social.instagram, site.social.facebook, site.social.googleBusiness].filter(
    (href) => href.startsWith("http"),
  );
  const url = siteUrl || undefined;

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    ...(url ? { "@id": `${url}/#business`, url } : {}),
    name: site.name,
    description: site.description,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: cities.map((city) => ({
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "State",
        name: "Florida",
      },
    })),
    ...(sameAs.length ? { sameAs } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      email: site.email,
      contactType: "customer service",
      areaServed: "Southwest Florida",
      availableLanguage: ["English"],
    },
    knowsAbout: services.map((service) => service.navLabel),
  };
}

export function serviceJsonLd(service: ServiceContent) {
  const url = absoluteUrl(service.href);
  const providerUrl = siteUrl || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.navLabel,
    description: service.lede,
    ...(url ? { url } : {}),
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.region,
    },
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: site.name,
      telephone: site.phoneE164,
      ...(providerUrl ? { "@id": `${providerUrl}/#business`, url: providerUrl } : {}),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(absoluteUrl(item.path) ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function rootMetadata(): Metadata {
  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: {
      default: homeTitle,
      template: "%s",
    },
    description: homeDescription,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.social.instagram }],
    creator: site.name,
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    ...(site.googleSiteVerification
      ? { verification: { google: site.googleSiteVerification } }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: homeTitle,
      description: homeDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: homeTitle,
      description: homeDescription,
    },
  };
}
