"use client";

import { useMemo, useState } from "react";

import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import Lightbox from "yet-another-react-lightbox-lite";

import { AppImage } from "@/components/ui/app-image";

import type { GalleryImage } from "../types";

import "yet-another-react-lightbox-lite/styles.css";

type PhotoGalleryProps = Readonly<{
  conference: string;
  images: readonly GalleryImage[];
}>;

export default function PhotoGallery({ conference, images }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>();
  const slides = useMemo(
    () => images.map((photo) => ({ src: photo.src, alt: photo.caption })),
    [images],
  );
  const activeImage = activeIndex === undefined ? undefined : images[activeIndex];

  if (images.length === 0) return null;

  return (
    <>
      <div role="group" aria-label={`${conference} images`} className="mt-2">
        <p className="mb-3 font-mono text-[10px] tracking-wider text-muted-foreground">
          PHOTO GALLERY
        </p>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {images.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-haspopup="dialog"
              aria-label={`View image ${index + 1} of ${images.length}: ${photo.caption}`}
              className="group relative aspect-square min-w-0 cursor-zoom-in overflow-hidden rounded-md border border-surface-border bg-surface-inset transition-colors hover:border-ring"
              onClick={() => setActiveIndex(index)}
            >
              <AppImage
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(max-width: 767px) 28vw, 200px"
                loading="lazy"
                className="object-cover object-[center_40%] grayscale transition-[filter] duration-200 group-hover:grayscale-0 group-focus-visible:grayscale-0"
              />
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        slides={slides}
        index={activeIndex}
        setIndex={setActiveIndex}
        labels={{
          Lightbox: `${conference} photo preview`,
          Previous: "Previous image",
          Next: "Next image",
          Close: "Close image preview",
        }}
        toolbar={{ fixed: true }}
        carousel={{ transition: "fade", preload: 1 }}
        zoom={{ maxZoom: 4 }}
        slots={{
          portal: {
            style: {
              "--yarll__backdrop_color": "rgb(0 0 0 / 0.9)",
              "--yarll__button_filter": "none",
              "--yarll__button_padding": "10px",
              "--yarll__navigation_button_padding": "10px",
              "--yarll__navigation_button_offset":
                "max(8px, env(safe-area-inset-left), env(safe-area-inset-right))",
              "--yarll__button_focus_outline": "2px solid white",
              "--yarll__button_focus_box_shadow": "none",
              "--yarll__fade_duration": "180ms",
              "--yarll__toolbar_margin": "8px",
            },
          },
          toolbar: {
            style: {
              marginBlockStart: "max(8px, env(safe-area-inset-top))",
              marginInlineEnd: "max(8px, env(safe-area-inset-right))",
            },
          },
          carousel: {
            style: {
              minHeight: 0,
              marginInline:
                "max(56px, calc(env(safe-area-inset-left) + 48px), calc(env(safe-area-inset-right) + 48px))",
              overflow: "hidden",
              marginBlockEnd: "calc(5.5rem + env(safe-area-inset-bottom))",
            },
          },
          button: { className: "rounded-full" },
          image: {
            onContextMenu: (event) => event.preventDefault(),
            onCopy: (event) => event.preventDefault(),
          },
        }}
        render={{
          iconPrev: () => <CaretLeftIcon className="size-6" aria-hidden="true" />,
          iconNext: () => <CaretRightIcon className="size-6" aria-hidden="true" />,
          iconClose: () => <XIcon className="size-6" aria-hidden="true" />,
          controls: () => (
            <p
              className="pointer-events-none absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-1 mx-auto max-w-160 text-center text-xs leading-relaxed text-white/80 sm:text-sm"
              aria-live="polite"
              aria-atomic="true"
            >
              {activeImage?.caption}
            </p>
          ),
        }}
      />
    </>
  );
}
