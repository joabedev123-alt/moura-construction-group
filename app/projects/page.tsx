import { ProjectGallery } from "@/components/ProjectGallery";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { publishedProjects, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry Projects in Southwest Florida | Moura Construction Group",
  description:
    "Finish carpentry by Moura Construction Group in Southwest Florida: crown molding, ceilings, fireplaces, walls, trim, windows, and a paneled kitchen island.",
  path: "/projects",
});

export default function ProjectsPage() {
  const items = publishedProjects();

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Finish Carpentry Projects</h1>
          <p className="lede">
            Crown molding comes first: the molding around a room, then the corner of the tray
            ceiling. The rest of the grid is ceilings, a fireplace wall in Sanibel before and
            after, accent walls, trim, windows, and a kitchen island.
          </p>
          <p className="page-actions">
            <a
              className="btn btn-primary"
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
          {items.length ? (
            <ProjectGallery projects={items} />
          ) : (
            <>
              <p className="empty-note">
                The project grid stays off until there are approved photos. Use Instagram to review
                recent finish carpentry with Victor and choose what should be published.
              </p>
              <a
                className="btn btn-primary"
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="instagram" />
                View on Instagram
              </a>
            </>
          )}
        </div>
      </section>
    </>
  );
}
