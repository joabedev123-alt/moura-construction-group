import Link from "next/link";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const points = [
  "Family-Owned & Operated",
  "10+ Years of Industry Experience",
  "Crown Molding & Finish Carpentry Specialists",
  "Clear Estimates & Transparent Communication",
  "Quality Craftsmanship & Attention to Detail",
  "Proudly Serving Southwest Florida",
  "Free Estimates",
];

export const metadata = pageMetadata({
  title: "About Moura Construction Group | Finish Carpentry in Southwest Florida",
  description:
    "Family-owned finish carpentry, painting, and remodeling in Southwest Florida, with over a decade of experience. Crown molding is the specialty. Free estimates.",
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
        <div className="wrap story">
          <p className="eyebrow">Our Story</p>
          <h2>Built on Craftsmanship, Integrity, and Trust.</h2>
          <div className="prose">
            <p>
              Moura Construction Group is a family-owned and operated company with over a decade
              of experience in finish carpentry, painting, and residential remodeling, proudly
              serving homeowners throughout Southwest Florida.
            </p>
            <p>
              Specializing in crown molding and custom finish carpentry, we bring precision,
              creativity, and attention to detail to every project. From elegant architectural
              details and custom woodwork to interior and exterior painting and complete home
              renovations, our commitment to quality remains the same.
            </p>
            <p>
              We believe exceptional craftsmanship begins with understanding our clients’ vision,
              providing honest communication, and respecting every home we enter. From the initial
              consultation to the final walkthrough, our goal is to deliver a professional
              experience and lasting results.
            </p>
            <p>
              Our reputation is built on the quality of our work, the relationships we develop,
              and the trust our clients place in us.
            </p>
          </div>
          <ul className="story-points">
            {points.map((point) => (
              <li key={point}>
                <Icon name="check" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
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
      </section>
    </>
  );
}
