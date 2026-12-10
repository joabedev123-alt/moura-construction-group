import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Finish Carpentry Estimate | Moura Construction Group",
  description:
    "Request a finish carpentry estimate from Moura Construction Group. Text or call (407) 715-7206, or email mouraconstructiongroup@outlook.com.",
  path: "/contact",
});

const blocks = [
  {
    title: "Text Us",
    href: site.smsHref,
    label: `Text Us at ${site.phoneDisplay}`,
    value: site.phoneDisplay,
    icon: "chat-dots" as const,
  },
  {
    title: "Call Us",
    href: site.telHref,
    label: `Call Us at ${site.phoneDisplay}`,
    value: site.phoneDisplay,
    icon: "telephone" as const,
  },
  {
    title: "Email Us",
    href: site.emailHref,
    label: `Email ${site.email}`,
    value: site.email,
    icon: "envelope" as const,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Request a Finish Carpentry Estimate</h1>
          <p className="lede">
            Text, call, or email {site.contactName}. The Text Us button opens your messaging app.
            If the computer does not have one, the phone number and email below still work.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="wrap">
          <div className="contact-grid">
            {blocks.map((block) => (
              <article key={block.title} className="contact-card">
                <div className="icon-box">
                  <Icon name={block.icon} />
                </div>
                <h2>{block.title}</h2>
                <a href={block.href} aria-label={block.label}>
                  {block.value}
                </a>
              </article>
            ))}
          </div>

          <div className="estimate-panel panel-offset">
            <h2>What to Include in Your Message</h2>
            <ul className="checklist">
              <li>The service you want: crown molding, interior doors, baseboards and trim, or a custom accent wall</li>
              <li>Your city</li>
              <li>The rooms, or how many doors or walls</li>
              <li>Photos of the space</li>
              <li>References, if you have them</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
