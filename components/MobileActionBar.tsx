import { site } from "@/lib/site";
import { Icon } from "@/components/Icon";

export function MobileActionBar() {
  return (
    <nav className="mobile-bar" aria-label="Contact actions">
      <a href={site.smsHref}>
        <Icon name="chat-dots" />
        Text Us
      </a>
      <a href={site.telHref}>
        <Icon name="telephone" />
        Call Us
      </a>
    </nav>
  );
}
