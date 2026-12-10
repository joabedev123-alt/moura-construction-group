import { ServiceView } from "@/components/ServiceView";
import { pageMetadata } from "@/lib/seo";
import { serviceById } from "@/lib/site";

const service = serviceById("crown-molding");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function CrownMoldingPage() {
  return <ServiceView service={service} />;
}
