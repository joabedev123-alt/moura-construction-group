import Image from "next/image";
import Link from "next/link";
import { CornicePanel, HeroArt } from "@/components/HeroArt";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { MediaFrame } from "@/components/MediaFrame";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import {
  categoryLabel,
  cities,
  featuredProjects,
  services,
  site,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

export default function HomePage() {
  const hero = site.media.hero;
  const room =
    site.media.crownRoom && site.media.crownRoom.src !== hero?.src ? site.media.crownRoom : null;
  const detail =
    site.media.crownDetail && site.media.crownDetail.src !== hero?.src
      ? site.media.crownDetail
      : null;
  const featured = featuredProjects();
  const otherServices = services.filter((service) => service.homeCard);

  const heroCopy = (
    <div className="hero-copy">
      <p className="eyebrow">Finish carpentry · Southwest Florida</p>
      <h1>Crown Molding Installation in Southwest Florida</h1>
      <p className="lede">
        Moura Construction Group installs crown molding, interior doors, baseboards, trim, and
        custom accent walls throughout Southwest Florida.
      </p>
      <CtaPair />
      <Link className="text-link" href="/services/crown-molding">
        Explore Crown Molding
        <Icon name="arrow-right" />
      </Link>
    </div>
  );

  return (
    <>
      {hero ? (
        <section className="hero hero-photo">
          <div className="hero-media">
            <Image
              className="hero-img"
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes="100vw"
              style={{ objectPosition: hero.objectPosition ?? "center top" }}
            />
          </div>
          <div className="hero-panel">{heroCopy}</div>
        </section>
      ) : (
        <section className="hero">
          <div className="wrap hero-type">
            {heroCopy}
            <HeroArt />
          </div>
        </section>
      )}

      <section className="section section-light">
        <div className="wrap split">
          <div className="section-head">
            <p className="eyebrow">Featured service</p>
            <h2>Crown Molding, From Room to Room</h2>
            <p>
              Give the transition between your walls and ceiling a finished look. Tell us which
              rooms you’re updating and share a few photos so we can see the space.
            </p>
            <Link className="text-link" href="/services/crown-molding">
              Explore Crown Molding
              <Icon name="arrow-right" />
            </Link>
          </div>
          {room || detail ? (
            <div className={room && detail ? "photo-pair" : "photo-single"}>
              {room ? (
                <MediaFrame image={room} sizes="(min-width: 1024px) 40vw, 100vw" />
              ) : null}
              {detail ? (
                <MediaFrame image={detail} sizes="(min-width: 1024px) 24vw, 100vw" />
              ) : null}
            </div>
          ) : (
            <CornicePanel />
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Finish Carpentry for Your Home</h2>
          </div>
          <div className="card-grid">
            {otherServices.map((service) => (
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

      <section className="section section-light">
        <div className="wrap">
          <div className="section-head">
            <h2>See the Finished Details</h2>
          </div>
          {featured.length ? (
            <>
              <ul className="project-grid">
                {featured.map((project) => (
                  <li key={project.id}>
                    <article className="project-card">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        width={project.width}
                        height={project.height}
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      />
                      <div className="project-copy">
                        <p className="eyebrow">{categoryLabel(project.category)}</p>
                        <h3>{project.title}</h3>
                        {project.city ? <p className="project-city">{project.city}</p> : null}
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              <Link className="text-link" href="/projects">
                View Projects
                <Icon name="arrow-right" />
              </Link>
            </>
          ) : (
            <>
              <p className="empty-note">
                Approved photographs of crown molding, doors, baseboards, and accent walls will be
                published here. Until then, recent work is on Instagram.
              </p>
              <a className="btn btn-primary" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" />
                View on Instagram
              </a>
            </>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">
              <Icon name="geo-alt" />
              <span>Service area</span>
            </p>
            <h2>Serving Southwest Florida</h2>
            <p className="lede">We install finish carpentry in these Southwest Florida cities.</p>
          </div>
          <ul className="city-grid">
            {cities.map((city) => (
              <li key={city.name}>{city.name}</li>
            ))}
          </ul>
          <Link className="text-link" href="/service-areas">
            View Service Areas
            <Icon name="arrow-right" />
          </Link>
        </div>
      </section>

      <section className="section section-light">
        <div className="wrap section-head">
          <h2>Tell Us What You’re Planning</h2>
          <p>
            Text us your city, the type of work you need, and a few photos of the space. You can
            also call us to talk through your project.
          </p>
          <CtaPair tone="on-light" />
        </div>
      </section>
    </>
  );
}
