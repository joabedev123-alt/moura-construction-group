import { Icon } from "@/components/Icon";
import { RequestForm } from "@/components/RequestForm";
import { SocialLinks } from "@/components/SocialLinks";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Finish Carpentry Estimate | Moura Construction Group",
  description:
    "Request a free finish carpentry estimate from Moura Construction Group. Text or call (407) 715-7206, or email mouraconstructiongroup@outlook.com.",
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
            Free estimates. Tap text, call, or email, or send your project details below.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="wrap">
          <div className="contact-grid">
            {blocks.map((block) => (
              <a key={block.title} className="contact-card" href={block.href} aria-label={block.label}>
                <div className="icon-box">
                  <Icon name={block.icon} />
                </div>
                <h2>{block.title}</h2>
                <span>{block.value}</span>
              </a>
            ))}
          </div>

          <div className="contact-social">
            <h2>Find us</h2>
            <SocialLinks tone="on-light" />
          </div>

          <RequestForm />
        </div>
      </section>
    </>
  );
}
