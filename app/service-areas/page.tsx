import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { cities, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry Service Areas in Southwest Florida | Moura Construction Group",
  description:
    "Finish carpentry and painting across Southwest Florida, including Fort Myers, Cape Coral, Naples, Punta Gorda, Port Charlotte, and Estero. These are service areas, not office addresses.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const map = site.serviceAreaMapUrl.startsWith("https://") ? site.serviceAreaMapUrl : "";

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Finish Carpentry Across Southwest Florida</h1>
          <p className="lede">
            Moura Construction Group installs crown molding and the rest of the finish carpentry,
            plus interior and exterior painting, for homes in these cities. This is the area we
            serve. It is not a list of office addresses.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="wrap">
          <div className="area-list">
            {cities.map((city) => (
              <article key={city.name}>
                <h2>{city.name}</h2>
                <p>{city.text}</p>
              </article>
            ))}
          </div>
          {map ? (
            <iframe
              className="map-frame"
              title="Approved map of the Moura Construction Group service area"
              src={map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : null}
          <div className="nearby">
            <h2>Nearby areas</h2>
            <p>
              If your home is close to these cities, text us the location. We will tell you whether
              we can take the project.
            </p>
            <div className="cta-pair">
              <a className="btn btn-primary" href={site.smsHref}>
                <Icon name="chat-dots" />
                Text Us to Confirm Your Location
              </a>
              <a className="btn btn-secondary" href={site.telHref}>
                <Icon name="telephone" />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
