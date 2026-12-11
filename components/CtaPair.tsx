import { site } from "@/lib/site";
import { Icon } from "@/components/Icon";

type CtaPairProps = {
  tone?: "on-dark" | "on-light";
  primaryLabel?: string;
};

export function CtaPair({ tone = "on-dark", primaryLabel = "Text Us" }: CtaPairProps) {
  return (
    <div className={`cta-pair cta-${tone}`}>
      <a className="btn btn-primary" href={site.smsHref}>
        <Icon name="chat-dots" />
        {primaryLabel}
      </a>
      <a className="btn btn-secondary" href={site.telHref}>
        <Icon name="telephone" />
        Call Us
      </a>
    </div>
  );
}
