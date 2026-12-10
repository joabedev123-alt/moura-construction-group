import Image from "next/image";
import type { MediaImage } from "@/lib/site";

type MediaFrameProps = {
  image: MediaImage;
  sizes: string;
  priority?: boolean;
};

export function MediaFrame({ image, sizes, priority = false }: MediaFrameProps) {
  return (
    <figure className="media-frame">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
      />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
