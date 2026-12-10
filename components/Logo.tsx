import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  variant: "header" | "footer";
};

function Monogram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" fill="#FF7900" />
      <path
        fill="#FFFFFF"
        d="M12 52V12h8.4l11.6 19.2L43.6 12H52v40h-7.4V27.2L34.2 43.6h-4.4L19.4 27.2V52H12z"
      />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="logo-words">
      <span className="logo-moura">MOURA</span>
      <span className="logo-group">GROUP</span>
    </span>
  );
}

export function Logo({ variant }: LogoProps) {
  const horizontal = site.brand.logoHorizontal;
  const square = site.brand.logoSquare;
  const height = variant === "footer" ? 72 : 48;

  if (variant === "header" && horizontal) {
    return (
      <span className="logo logo-header">
        <Image
          src={horizontal}
          alt=""
          width={998}
          height={382}
          priority
          className="logo-img logo-img-wide"
        />
      </span>
    );
  }

  if (variant === "footer" && square) {
    return (
      <span className="logo logo-footer">
        <Image src={square} alt="" width={932} height={1124} className="logo-lockup" />
      </span>
    );
  }

  if (square) {
    return (
      <span className={`logo logo-${variant}`}>
        <Image
          src={square}
          alt=""
          width={height}
          height={height}
          priority={variant === "header"}
          className="logo-mark-img"
        />
        <Wordmark />
      </span>
    );
  }

  if (horizontal) {
    return (
      <span className={`logo logo-${variant}`}>
        <Image
          src={horizontal}
          alt=""
          width={240}
          height={height}
          className="logo-img logo-img-wide"
        />
      </span>
    );
  }

  return (
    <span className={`logo logo-${variant}`}>
      <Monogram className="logo-mark" />
      <Wordmark />
    </span>
  );
}
