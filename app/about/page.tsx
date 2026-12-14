import Link from "next/link";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { MediaFrame } from "@/components/MediaFrame";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Moura Construction Group | Finish Carpentry in Southwest Florida",
  description: site.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>About Moura Construction Group</h1>
        </div>
      </section>
      <section className="section section-light">
        <div className="wrap about-grid">
          {site.media.portrait ? (
            <MediaFrame
              image={site.media.portrait}
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          ) : null}
          <div className="prose">
            <p>{site.description}</p>
            <p>{site.contactName} is the contact for estimates and project questions.</p>
            <p className="page-actions">
              <Link className="text-link" href="/projects">
                View projects
                <Icon name="arrow-right" />
              </Link>
              <a
                className="btn btn-primary"
                href={site.media.portfolioCatalog}
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio catalog
              </a>
            </p>
            <CtaPair tone="on-light" />
          </div>
        </div>
      </section>
    </>
  );
}
