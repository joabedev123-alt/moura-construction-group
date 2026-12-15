import { Icon } from "@/components/Icon";
import { activeSocialLinks } from "@/lib/site";

export function SocialLinks({ tone = "on-dark" }: { tone?: "on-dark" | "on-light" }) {
  const links = activeSocialLinks();
  if (!links.length) return null;

  return (
    <ul className={`social-pills social-${tone}`}>
      {links.map((item) => (
        <li key={item.href}>
          <a href={item.href} aria-label={item.label} target="_blank" rel="noopener noreferrer">
            <Icon name={item.icon} />
            <span>{item.label.replace("Moura Construction Group on ", "")}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
