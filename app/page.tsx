import Image from "next/image";
import Link from "next/link";
import { CornicePanel, HeroArt } from "@/components/HeroArt";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import {
  beforeAfter,
  categoryLabel,
  cities,
  featuredProjects,
  jobClips,
  recentWork,
  services,
  site,
  testimonials,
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
  const otherServices = services.filter(
    (service) => service.homeCard && service.id !== "painting",
  );
  const painting = services.find((service) => service.id === "painting");

  const heroCopy = (
    <div className="hero-copy">
      <p className="hero-kicker">Southwest Florida</p>
      <h1>Crown Molding Specialists</h1>
      <p className="lede">
        Custom finish carpentry and painting for homes across Southwest Florida.
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={site.smsHref}>
          Text Us for an Estimate
        </a>
        <Link className="hero-text-link" href="/projects">
          View Our Work
        </Link>
      </div>
      <p className="hero-note">Free estimates.</p>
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
              Crown molding finishes the line where the wall meets the ceiling. Tell us which
              rooms you want done, and send a few photos so we can see the space.
            </p>
            <Link className="text-link" href="/services/crown-molding">
              Explore Crown Molding
              <Icon name="arrow-right" />
            </Link>
          </div>
          {room || detail ? (
            <div className={room && detail ? "photo-pair" : "photo-single"}>
              {room ? (
                <Image
                  className="loose-photo"
                  src={room.src}
                  alt={room.alt}
                  width={room.width}
                  height={room.height}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              ) : null}
              {detail ? (
                <Image
                  className="loose-photo"
                  src={detail.src}
                  alt={detail.alt}
                  width={detail.width}
                  height={detail.height}
                  sizes="(min-width: 1024px) 24vw, 100vw"
                />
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
            <p>
              Crown molding leads the way. Around it, we install doors, trim, accent walls,
              closets and built-ins, tongue-and-groove and shiplap ceilings, wood beams,
              fireplaces, and window finishes.
            </p>
          </div>
          <div className="card-grid">
            {otherServices.map((service) => (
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
        </div>
      </section>

      {painting ? (
        <section className="section section-light">
          <div className="wrap">
            {painting.cardImage ? (
              <Image
                className="loose-photo"
                src={painting.cardImage.src}
                alt={painting.cardImage.alt}
                width={painting.cardImage.width}
                height={painting.cardImage.height}
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
            ) : null}
            <article className="feature-service paint-feature">
              <div className="icon-box">
                <Icon name={painting.icon} />
              </div>
              <p className="eyebrow">Available on its own</p>
              <h2>Interior &amp; Exterior Painting</h2>
              <p>
                Walls, ceilings, doors, trim, and cabinets, inside or out. Book the painting on
                its own, with no carpentry attached.
              </p>
              <Link className="text-link" href={painting.href}>
                {painting.linkLabel}
                <Icon name="arrow-right" />
              </Link>
            </article>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Recent Finish Carpentry</h2>
            <p>
              A short video of crown molding, custom walls, a fireplace wall, and a paneled kitchen
              island.
            </p>
          </div>
          <video
            className="work-video"
            controls
            playsInline
            preload="metadata"
            poster="/work/modern-crown-room.jpg"
          >
            <source src={site.media.walkthrough} type="video/mp4" />
          </video>
          <p className="page-actions work-video-actions">
            <a
              className="btn btn-secondary"
              href={site.media.portfolioCatalog}
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio catalog
            </a>
          </p>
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
                    <Image
                      className="loose-photo"
                      src={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <article className="project-card">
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
            <p className="eyebrow">Completed projects</p>
            <h2>Before &amp; After</h2>
            <p>
              The same rooms, before the finish work and after. These are projects we completed:
              a fireplace wall, a kitchen island, wood beams, a slat wall, and custom walls.
            </p>
          </div>
          <ul className="compare-grid">
            {beforeAfter.map((pair) => (
              <li key={pair.id} className="compare-pair">
                <h3>{pair.title}</h3>
                <div className="compare-shots">
                  <figure className="compare-shot">
                    <Image
                      className="loose-photo"
                      src={pair.before.src}
                      alt={pair.before.alt}
                      width={pair.before.width}
                      height={pair.before.height}
                      sizes="(min-width: 768px) 40vw, 100vw"
                    />
                    <figcaption>Before</figcaption>
                  </figure>
                  <figure className="compare-shot">
                    <Image
                      className="loose-photo"
                      src={pair.after.src}
                      alt={pair.after.alt}
                      width={pair.after.width}
                      height={pair.after.height}
                      sizes="(min-width: 768px) 40vw, 100vw"
                    />
                    <figcaption>After</figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">From the job site</p>
            <h2>Recent Finish Work</h2>
            <p>
              Slat walls, tongue-and-groove ceilings, and custom wall molding from projects we
              completed. Short clips of the same kind of work are below.
            </p>
          </div>
          <ul className="project-grid">
            {recentWork.map((photo) => (
              <li key={photo.src}>
                <Image
                  className="loose-photo"
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <article className="project-card">
                  <div className="project-copy">
                    <h3>{photo.caption}</h3>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <ul className="clip-grid">
            {jobClips.map((clip) => (
              <li key={clip.id}>
                <figure className="job-clip">
                  <video className="job-clip-video" controls playsInline preload="metadata">
                    <source src={clip.src} type="video/mp4" />
                  </video>
                  <figcaption>{clip.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="reviews-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">From our clients</p>
            <h2 id="reviews-title">Customer Reviews</h2>
            <p>
              Homeowners, in their own words, on crown molding, trim, painting, and how the job
              was handled.
            </p>
          </div>
          <ul className="review-grid">
            {testimonials.map((review) => (
              <li key={review.id}>
                <article className="review-card">
                  {review.stars ? (
                    <p className="review-stars" aria-label={`${review.stars} out of 5`}>
                      <span aria-hidden="true">★★★★★</span>
                    </p>
                  ) : null}
                  <blockquote className="review-quote">
                    <p>{review.quote}</p>
                  </blockquote>
                  <footer className="review-meta">
                    <p className="review-name">{review.name}</p>
                    <p>
                      {review.service}
                      <span aria-hidden="true"> · </span>
                      {review.date}
                    </p>
                  </footer>
                </article>
              </li>
            ))}
          </ul>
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
            <p className="lede">
              We provide professional finish carpentry and painting services throughout
              Southwest Florida. Contact us today with your location and project details for a
              free estimate.
            </p>
          </div>
          <div className="owner-feature">
            <figure className="owner-photo">
              <Image
                src="/owner/owner-working.jpeg"
                alt="Moura Construction Group owner cutting trim with a circular saw on site"
                width={1152}
                height={1536}
                sizes="(max-width: 767px) 100vw, 40vw"
              />
            </figure>
            <figure className="owner-video">
              <video
                className="owner-video-player"
                controls
                playsInline
                preload="metadata"
                poster="/owner/owner-working.jpeg"
              >
                <source src="/owner/owner-working.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <strong>Meet the owner.</strong> Every project is measured, cut and installed
                hands-on by the owner of Moura Construction Group.
              </figcaption>
            </figure>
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

      <section className="section">
        <div className="wrap section-head">
          <h2>Tell Us What You’re Planning</h2>
          <p>
            Text us your city, the type of work, and a few photos of the space. Estimates are free.
            You can also call if you would rather talk it through.
          </p>
          <CtaPair />
        </div>
      </section>
    </>
  );
}
