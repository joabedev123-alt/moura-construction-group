import Image from "next/image";
import { motionClass } from "@/components/image-motion";
import type { MediaImage } from "@/lib/site";

type MediaFrameProps = {
  image: MediaImage;
  sizes: string;
  priority?: boolean;
};

export function MediaFrame({ image, sizes, priority = false }: MediaFrameProps) {
  return (
    <figure className="media-frame">
      <div className={`motion-stage ${motionClass(image.src)}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
        />
      </div>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
