import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { motionClass } from "@/components/image-motion";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { serviceById, services } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry & Painting Services in Southwest Florida | Moura Construction Group",
  description:
    "Crown molding, finish carpentry, tongue-and-groove and shiplap ceilings, wood beams, fireplaces, window finishes, and interior and exterior painting in Southwest Florida. Painting can be hired on its own.",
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
            Crown molding is the specialty. The rest of the finish carpentry, including ceilings,
            beams, fireplaces, and window finishes, sits around it. Remodeling projects are part of
            the work when those finishes belong to a larger update. Painting can be hired on its
            own.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap">
          <article className="feature-service feature-service-photo">
            {crown.cardImage ? (
              <div className={`feature-photo-frame motion-stage ${motionClass(crown.cardImage.src)}`}>
                <Image
                  className="feature-photo"
                  src={crown.cardImage.src}
                  alt={crown.cardImage.alt}
                  width={crown.cardImage.width}
                  height={crown.cardImage.height}
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
              </div>
            ) : null}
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
              <article
                key={service.id}
                className={service.cardImage ? "service-card service-card-photo" : "service-card"}
              >
                {service.cardImage ? (
                  <div
                    className={`card-photo-frame motion-stage ${motionClass(service.cardImage.src)}`}
                  >
                    <Image
                      className="card-photo"
                      src={service.cardImage.src}
                      alt={service.cardImage.alt}
                      width={service.cardImage.width}
                      height={service.cardImage.height}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                ) : null}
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
    </>
  );
}
