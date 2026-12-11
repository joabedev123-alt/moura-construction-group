import { ServiceView } from "@/components/ServiceView";
import { pageMetadata } from "@/lib/seo";
import { serviceById } from "@/lib/site";

const service = serviceById("wood-beams-and-fireplaces");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function WoodBeamsAndFireplacesPage() {
  return <ServiceView service={service} />;
}
