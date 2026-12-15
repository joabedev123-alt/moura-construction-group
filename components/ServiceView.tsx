import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { services, site, type ServiceContent } from "@/lib/site";

export function ServiceView({ service }: { service: ServiceContent }) {
  const images = service.images();
  const related = services.filter((item) => item.id !== service.id);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.navLabel },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.navLabel, path: service.href },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">
            <Icon name={service.icon} />
            <span>{site.region}</span>
          </p>
          <h1>{service.h1}</h1>
          <p className="lede">{service.lede}</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap service-layout">
          {images.length ? (
            <div className={images.length > 1 ? "photo-pair" : "photo-single"}>
              {images.map((image) => (
                <Image
                  key={image.src}
                  className="loose-photo"
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes={images.length > 1 ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
                />
              ))}
            </div>
          ) : null}

          <div className="prose">
            <h2>{service.scopeTitle}</h2>
            {service.scope.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="estimate-panel">
            <h2>What to send for a free estimate</h2>
            <ul className="checklist">
              {service.estimate.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Text <a href={site.smsHref}>{site.phoneDisplay}</a>, call{" "}
              <a href={site.telHref}>{site.phoneDisplay}</a>, or email{" "}
              <a href={site.emailHref}>{site.email}</a>.
            </p>
            <CtaPair tone="on-light" />
          </div>

          <div>
            <h2>Related services</h2>
            <ul className="related-grid">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span>{item.linkLabel}</span>
                    <Icon name="arrow-right" />
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="related-grid related-follow">
              <li>
                <Link href="/projects">
                  <span>See finish carpentry projects</span>
                  <Icon name="arrow-right" />
                </Link>
              </li>
              <li>
                <Link href="/service-areas">
                  <span>Cities we serve in Southwest Florida</span>
                  <Icon name="arrow-right" />
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span>Request a finish carpentry estimate</span>
                  <Icon name="arrow-right" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
