import Image from "next/image";
import type { ComponentProps } from "react";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import type { ProjectImage } from "@/data/projects";

/** Project screenshot, or the placeholder graphic when there is none yet. */
export default function ProjectVisual({
  image,
  sizes,
  preload,
  className = "",
  ...placeholder
}: ComponentProps<typeof PlaceholderGraphic> & {
  image?: ProjectImage;
  sizes: string;
  preload?: boolean;
}) {
  if (!image) return <PlaceholderGraphic className={className} {...placeholder} />;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover object-top"
      />
    </div>
  );
}
