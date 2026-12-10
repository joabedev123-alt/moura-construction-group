import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry Services in Southwest Florida | Moura Construction Group",
  description:
    "Finish carpentry for homes in Southwest Florida: crown molding, interior doors, baseboards, trim, and custom accent walls. Text or call Moura Construction Group for an estimate.",
  path: "/services",
});

export default function ServicesPage() {
  const [crown, ...rest] = services;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services" },
            ]}
          />
          <h1>Finish Carpentry in Southwest Florida</h1>
          <p className="lede">
            Moura Construction Group installs the interior finish carpentry that brings a room
            together. Crown molding is the place to start. Interior doors, baseboards, trim, and
            custom accent walls can follow in the same home.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          <article className="feature-service feature-service-photo">
            <Image
              className="feature-photo"
              src={crown.cardImage.src}
              alt={crown.cardImage.alt}
              width={crown.cardImage.width}
              height={crown.cardImage.height}
              sizes="(min-width: 768px) 46vw, 100vw"
            />
            <div className="feature-copy">
              <div className="icon-box">
                <Icon name={crown.icon} />
              </div>
              <h2>{crown.navLabel}</h2>
              <p>{crown.lede}</p>
              <Link className="text-link" href={crown.href}>
                Explore Crown Molding
                <Icon name="arrow-right" />
              </Link>
            </div>
          </article>

          <div className="card-grid">
            {rest.map((service) => (
              <article key={service.id} className="service-card service-card-photo">
                <Image
                  className="card-photo"
                  src={service.cardImage.src}
                  alt={service.cardImage.alt}
                  width={service.cardImage.width}
                  height={service.cardImage.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw"
                />
                <div className="icon-box">
                  <Icon name={service.icon} />
                </div>
                <h3>{service.navLabel}</h3>
                <p>{service.homeCard}</p>
                <Link className="text-link" href={service.href}>
                  {service.linkLabel}
                  <Icon name="arrow-right" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
