import { ServiceView } from "@/components/ServiceView";
import { pageMetadata } from "@/lib/seo";
import { serviceById } from "@/lib/site";

const service = serviceById("custom-closets");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function CustomClosetsPage() {
  return <ServiceView service={service} />;
}
