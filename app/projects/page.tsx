import { ProjectGallery } from "@/components/ProjectGallery";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { publishedProjects, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Finish Carpentry Projects in Southwest Florida | Moura Construction Group",
  description:
    "Finish carpentry projects by Moura Construction Group in Southwest Florida, including crown molding, interior doors, baseboards, and custom accent walls.",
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
            Crown molding comes first, then interior doors, baseboards, and accent walls. A project
            appears here only after the photograph is approved.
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
