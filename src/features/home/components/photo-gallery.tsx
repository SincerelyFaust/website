"use client";

import { AppImage } from "@/components/ui/app-image";
import { Lightbox } from "@/components/ui/lightbox";

import type { GalleryImage } from "../types";
import CardLabel from "./card-label";

type PhotoGalleryProps = Readonly<{
  conference: string;
  images: readonly GalleryImage[];
}>;

export default function PhotoGallery({ conference, images }: PhotoGalleryProps) {
  if (images.length === 0) return null;

  return (
    <Lightbox.Root itemIds={images.map((photo) => photo.src)}>
      <div role="group" aria-label={`${conference} images`} className="mt-2">
        <CardLabel>PHOTO GALLERY</CardLabel>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {images.map((photo, index) => (
            <Lightbox.Trigger
              key={photo.src}
              itemId={photo.src}
              crossfade="both"
              aria-label={`View image ${index + 1} of ${images.length}: ${photo.caption}`}
              className="group relative aspect-square min-w-0 cursor-zoom-in overflow-hidden rounded-md border border-surface-border bg-surface-inset transition-colors hover:border-ring"
            >
              {({ imageRef }) => (
                <AppImage
                  ref={imageRef}
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 767px) 28vw, 200px"
                  loading="lazy"
                  className="object-cover object-[center_40%] grayscale transition-[filter] duration-200 group-hover:grayscale-0 group-focus-visible:grayscale-0"
                />
              )}
            </Lightbox.Trigger>
          ))}
        </div>
      </div>

      <Lightbox.Gallery
        ariaLabel={`${conference} photo preview`}
        items={images.map((photo) => ({
          id: photo.src,
          src: photo.src,
          thumb: photo.src,
          alt: photo.caption,
          caption: photo.caption,
          width: photo.width,
          height: photo.height,
        }))}
      />
    </Lightbox.Root>
  );
}
