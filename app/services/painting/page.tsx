import { ServiceView } from "@/components/ServiceView";
import { pageMetadata } from "@/lib/seo";
import { serviceById } from "@/lib/site";

const service = serviceById("painting");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function PaintingPage() {
  return <ServiceView service={service} />;
}
