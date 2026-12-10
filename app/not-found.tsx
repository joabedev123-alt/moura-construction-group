import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Page not found | Moura Construction Group",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lede">That page is not on this site.</p>
        <p className="page-actions">
          <Link className="text-link" href="/">
            Back to home
            <Icon name="arrow-right" />
          </Link>
          <Link className="text-link" href="/contact">
            Request an estimate
            <Icon name="arrow-right" />
          </Link>
        </p>
      </div>
    </section>
  );
}
