import { iconParts, type IconName } from "@/components/icon-paths";

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  const parts = iconParts[name];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className ? `icon ${className}` : "icon"}
    >
      {parts.map((part) => (
        <path key={part.d} d={part.d} fillRule={part.fillRule} />
      ))}
    </svg>
  );
}
