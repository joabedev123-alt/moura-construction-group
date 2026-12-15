import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { serviceById, services, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry & Painting Services in Southwest Florida | Moura Construction Group",
  description:
    "Crown molding, finish carpentry, closets and built-ins, ceilings, wood beams, fireplaces, window finishes, and interior and exterior painting in Southwest Florida. Painting can be booked on its own.",
  path: "/services",
});

export default function ServicesPage() {
  const crown = serviceById("crown-molding");
  const painting = services.find((service) => service.id === "painting");
  const rest = services.filter((service) => service.id !== crown.id && service.id !== "painting");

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
          <h1>Finish Carpentry &amp; Painting in Southwest Florida</h1>
          <p className="lede">
            Crown molding is the specialty. Around it: doors, trim, accent walls, closets and
            built-ins, ceilings, beams, fireplaces, and window finishes. Painting can be booked
            on its own.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          {crown.cardImage ? (
            <Image
              className="loose-photo"
              src={crown.cardImage.src}
              alt={crown.cardImage.alt}
              width={crown.cardImage.width}
              height={crown.cardImage.height}
              sizes="(min-width: 768px) 46vw, 100vw"
            />
          ) : null}
          <article className="feature-service text-feature">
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
              <div key={service.id} className="service-item">
                {service.cardImage ? (
                  <Image
                    className="loose-photo"
                    src={service.cardImage.src}
                    alt={service.cardImage.alt}
                    width={service.cardImage.width}
                    height={service.cardImage.height}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw"
                  />
                ) : null}
                <article className="service-card">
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
              </div>
            ))}
          </div>

          {painting?.cardImage ? (
            <Image
              className="loose-photo"
              src={painting.cardImage.src}
              alt={painting.cardImage.alt}
              width={painting.cardImage.width}
              height={painting.cardImage.height}
              sizes="(min-width: 768px) 46vw, 100vw"
            />
          ) : null}
          {painting ? (
            <article className="feature-service paint-feature">
              <div className="icon-box">
                <Icon name={painting.icon} />
              </div>
              <p className="eyebrow">Available on its own</p>
              <h2>Interior &amp; Exterior Painting</h2>
              <p>{painting.lede}</p>
              <Link className="text-link" href={painting.href}>
                {painting.linkLabel}
                <Icon name="arrow-right" />
              </Link>
            </article>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="wrap remodel">
          <p className="eyebrow">Also available</p>
          <h2>Interior Remodeling &amp; Renovations</h2>
          <p>
            Complete kitchen and bathroom remodeling, and whole-home interior renovations, with
            the same craftsmanship on every project, regardless of size.
          </p>
          <ul className="remodel-list">
            <li>Complete Kitchen Remodeling</li>
            <li>Complete Bathroom Remodeling</li>
            <li>Whole-Home Interior Renovations</li>
          </ul>
          <h3>Floors, Backsplash &amp; Wallpaper</h3>
          <p>
            We also install wood flooring, vinyl, laminate, and tile, plus backsplashes and
            wallpaper.
          </p>
          <ul className="remodel-list">
            <li>Wood Flooring</li>
            <li>Vinyl</li>
            <li>Laminate</li>
            <li>Tile</li>
            <li>Backsplash</li>
            <li>Wallpaper</li>
          </ul>
          <a className="btn btn-primary" href={site.smsHref}>
            Discuss Your Project
          </a>
        </div>
      </section>
    </>
  );
}
