"use client";

/*!
 * Adapted from https://ramka.dev/presets/default
 * Copyright (c) 2026 Artur Bień
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { type CSSProperties, type ReactNode, useState } from "react";

import { FilmStripIcon } from "@phosphor-icons/react/dist/csr/FilmStrip";
import { MagnifyingGlassMinusIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlassMinus";
import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlassPlus";
import { RectangleIcon } from "@phosphor-icons/react/dist/csr/Rectangle";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useLightboxContext } from "@ramka/react";
import * as Ramka from "@ramka/react/lightbox";

import { AppImage } from "@/components/ui/app-image";

import { cn } from "@/lib/utils";

type LightboxItem = Readonly<{
  id: string;
  src: string;
  thumb: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}>;

type SlidesLayout = "bleed" | "snug";
const layoutKey = "ramka-lightbox-slides-layout";

function readLayout(): SlidesLayout {
  if (typeof window !== "undefined") {
    try {
      if (window.localStorage.getItem(layoutKey) === "bleed") return "bleed";
    } catch {
      // Storage may be unavailable.
    }
  }
  return "snug";
}

const control = cn(
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full",
  "border border-black/20 bg-white/55 text-neutral-900",
  "shadow-[0_0.5px_1px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.08),inset_0_0.5px_0_rgb(255_255_255/0.65)]",
  "backdrop-blur-[40px] backdrop-saturate-150",
  "transition-[background-color,box-shadow,transform,scale,opacity,color] duration-150 ease-out outline-none",
  "hover:[background-image:linear-gradient(rgb(0_0_0/0.05),rgb(0_0_0/0.05))]",
  "active:scale-[0.96] active:[background-image:linear-gradient(rgb(0_0_0/0.09),rgb(0_0_0/0.09))]",
  "focus-visible:shadow-[0_0_0_2px_rgb(0_0_0/0.25),0_0.5px_1px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.08),inset_0_0.5px_0_rgb(255_255_255/0.65)]",
  "disabled:pointer-events-none disabled:opacity-30 [&_svg]:block [&_svg]:size-4",
  "dark:border-white/25 dark:bg-neutral-900/45 dark:text-white",
  "dark:shadow-[0_0_0_0.5px_#000,0_0.5px_1px_rgb(0_0_0/0.45),0_1px_2px_rgb(0_0_0/0.35),inset_0_0.5px_0_rgb(255_255_255/0.14)]",
  "dark:hover:[background-image:linear-gradient(rgb(255_255_255/0.08),rgb(255_255_255/0.08))]",
  "dark:active:[background-image:linear-gradient(rgb(255_255_255/0.12),rgb(255_255_255/0.12))]",
  "dark:focus-visible:shadow-[0_0_0_2px_rgb(255_255_255/0.4),0_0_0_0.5px_#000,0_0.5px_1px_rgb(0_0_0/0.45),0_1px_2px_rgb(0_0_0/0.35),inset_0_0.5px_0_rgb(255_255_255/0.14)]",
);

const controlGroup = cn(
  "inline-flex items-stretch overflow-hidden rounded-full border border-black/20 bg-white/55",
  "shadow-[0_0.5px_1px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.08),inset_0_0.5px_0_rgb(255_255_255/0.65)]",
  "backdrop-blur-[40px] backdrop-saturate-150 dark:border-white/25 dark:bg-neutral-900/45",
  "dark:shadow-[0_0_0_0.5px_#000,0_0.5px_1px_rgb(0_0_0/0.45),0_1px_2px_rgb(0_0_0/0.35),inset_0_0.5px_0_rgb(255_255_255/0.14)]",
);

const segment = cn(
  control,
  "relative h-auto w-9 rounded-none border-0 bg-transparent shadow-none backdrop-blur-none backdrop-saturate-100",
  "focus-visible:shadow-[inset_0_0_0_2px_rgb(0_0_0/0.25)] active:scale-100",
  "dark:bg-transparent dark:shadow-none dark:focus-visible:shadow-[inset_0_0_0_2px_rgb(255_255_255/0.4)]",
);

const hideDuringPull = cn(
  "visible opacity-100 [transition:opacity_200ms,visibility_0s_linear_0s] starting:opacity-0",
  "group-data-pulling/lb:invisible group-data-pulling/lb:opacity-0",
  "group-data-pulling/lb:[transition:opacity_200ms,visibility_0s_linear_200ms]",
  "group-data-pull-dismissing/lb:invisible group-data-pull-dismissing/lb:opacity-0 group-data-pull-dismissing/lb:transition-none",
);

const hideDuringZoom = cn(
  "group-data-zoomed/lb:invisible group-data-zoomed/lb:opacity-0",
  "group-data-zoomed/lb:[transition:opacity_200ms,visibility_0s_linear_200ms]",
);

const snugSlides = cn(
  "gap-(--lb-snug-gap) [--lb-snug-gap:1.25rem] md:gap-(--lb-snug-gap)",
  "[--lb-snug-width-start:min(calc(100cqw_-_2*var(--lb-inset-inline)),calc((100cqh_-_var(--lb-inset-top)_-_var(--lb-inset-bottom))*var(--lb-snug-ratio-start,1)))]",
  "[--lb-snug-width-end:min(calc(100cqw_-_2*var(--lb-inset-inline)),calc((100cqh_-_var(--lb-inset-top)_-_var(--lb-inset-bottom))*var(--lb-snug-ratio-end,1)))]",
  "md:before:pointer-events-none md:before:flex-[0_0_calc((100cqw_-_var(--lb-snug-width-start))/2_-_var(--lb-snug-gap))]",
  "md:after:pointer-events-none md:after:flex-[0_0_calc((100cqw_-_var(--lb-snug-width-end))/2_-_var(--lb-snug-gap))]",
);

const snugSlide = cn(
  "z-0 px-0",
  "[--lb-snug-width:min(calc(100cqw_-_2*var(--lb-inset-inline)),calc((100cqh_-_var(--lb-inset-top)_-_var(--lb-inset-bottom))*var(--lb-snug-ratio)))]",
  "group-data-zoomed/lb:has-data-active:z-1 md:w-(--lb-snug-width) md:min-w-0 md:flex-[0_0_auto]",
);

const snugItem = cn(
  "md:transition-opacity md:duration-[var(--lightbox-pull-snap-duration,500ms)]",
  "md:ease-(--lightbox-pull-snap-easing,var(--lb-ease-out-expo))",
  "md:not-data-active:[--lb-neighbor-dim:max(var(--lightbox-pull-progress,0),var(--lightbox-zoom-progress,0))]",
  "md:not-data-active:opacity-[calc(1_-_var(--lightbox-pull-progress,0)*0.85)]",
  "md:not-data-active:[filter:opacity(calc(1_-_var(--lb-neighbor-dim)))_blur(calc(var(--lb-neighbor-dim)*6px))]",
  "md:group-data-pull-dismissing/lb:transition-none md:group-data-pulling/lb:transition-none",
);

function ThumbnailStrip({ items }: { items: readonly LightboxItem[] }) {
  return (
    <Ramka.ThumbnailStrip
      className={cn(
        "[--lb-strip-fade:40px] [--lb-thumb-size:4.5rem] max-md:hidden",
        "[--lb-strip-mask:linear-gradient(to_right,rgb(0_0_0/0)_0,rgb(0_0_0/0.156)_calc(var(--lb-strip-fade)*0.25),rgb(0_0_0/0.5)_calc(var(--lb-strip-fade)*0.5),rgb(0_0_0/0.844)_calc(var(--lb-strip-fade)*0.75),#000_var(--lb-strip-fade),#000_calc(100%-var(--lb-strip-fade)),rgb(0_0_0/0.844)_calc(100%-var(--lb-strip-fade)*0.25),rgb(0_0_0/0.5)_calc(100%-var(--lb-strip-fade)*0.5),rgb(0_0_0/0.156)_calc(100%-var(--lb-strip-fade)*0.75),rgb(0_0_0/0)_100%)]",
        "pointer-events-auto w-full min-w-0 self-stretch py-1.25",
        "mask-(--lb-strip-mask) [-webkit-mask-image:var(--lb-strip-mask)]",
      )}
    >
      <Ramka.ThumbnailStripTrack
        aria-label="Photo thumbnails"
        className="flex w-max items-center gap-2.5"
      >
        {items.map((item, index) => (
          <Ramka.Thumbnail
            key={item.id}
            index={index}
            className="relative block size-(--lb-thumb-size) shrink-0 cursor-pointer overflow-hidden rounded-lg [&_img]:block [&_img]:size-full [&_img]:object-cover"
          >
            <AppImage src={item.thumb} alt={item.alt} width={72} height={72} unoptimized />
          </Ramka.Thumbnail>
        ))}
      </Ramka.ThumbnailStripTrack>
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-[calc(var(--lb-thumb-size)+10px)] -translate-x-1/2 -translate-y-1/2 rounded-[calc(0.5rem+3px)] border-2 border-black dark:border-white"
      />
    </Ramka.ThumbnailStrip>
  );
}

function StripDock({ children }: { children: ReactNode }) {
  if (useLightboxContext().dir === "rtl") return null;
  return (
    <div
      className={cn(
        "pointer-events-none sticky inset-x-0 z-2 order-first flex-none self-end max-md:hidden",
        "me-[calc(-100cqw-var(--lb-snug-gap,0px))] w-[100cqw] px-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
        hideDuringPull,
        hideDuringZoom,
        "group-data-zoomed/lb:z-0",
      )}
    >
      {children}
    </div>
  );
}

function BottomBand({
  solo,
  strip,
  children,
}: {
  solo: boolean;
  strip: ReactNode;
  children: ReactNode;
}) {
  const docked = useLightboxContext().dir !== "rtl" && !solo;
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-1 flex flex-col items-center gap-3 px-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
        docked && "md:pb-[calc(6.875rem+env(safe-area-inset-bottom,0px))]",
        hideDuringPull,
        hideDuringZoom,
        solo && "min-h-(--lb-inset-bottom) justify-center pb-[env(safe-area-inset-bottom,0px)]",
      )}
    >
      {children}
      {docked ? null : strip}
    </div>
  );
}

function Gallery({ items, ariaLabel }: { items: readonly LightboxItem[]; ariaLabel: string }) {
  const [layout, setLayout] = useState<SlidesLayout>(readLayout);
  const snug = layout === "snug";
  const solo = items.length <= 1;
  const ratio = (item: LightboxItem) => item.width / item.height;
  const edgeStyle =
    snug && items.length > 0
      ? ({
          "--lb-snug-ratio-start": ratio(items[0]!),
          "--lb-snug-ratio-end": ratio(items[items.length - 1]!),
        } as CSSProperties)
      : undefined;

  function toggleLayout() {
    const next = snug ? "bleed" : "snug";
    setLayout(next);
    try {
      window.localStorage.setItem(layoutKey, next);
    } catch {
      // The preference still works for this session.
    }
  }

  return (
    <Ramka.Portal className="[--lb-ease-out-expo:cubic-bezier(0.16,1,0.3,1)]">
      <Ramka.Backdrop
        className={cn(
          "fixed inset-0 bg-white opacity-0 transition-opacity dark:bg-black",
          "duration-(--lightbox-pull-snap-duration,var(--lightbox-vt-duration,360ms))",
          "ease-(--lightbox-pull-snap-easing,var(--lb-ease-out-expo))",
          "data-pulling:transition-none data-open:opacity-[calc(1-var(--lightbox-pull-progress,0)*0.6)] data-open:starting:opacity-0",
        )}
      />
      <Ramka.Content
        aria-label={ariaLabel}
        className={cn(
          "group/lb fixed inset-0 flex flex-col overscroll-contain opacity-0 outline-none",
          "transition-opacity duration-(--lightbox-vt-duration,360ms) ease-(--lb-ease-out-expo)",
          "data-open:opacity-100 data-open:starting:opacity-0",
          "[--lb-inset-top:calc(4rem+env(safe-area-inset-top,0px))]",
          "[--lb-inset-bottom:calc(4rem+env(safe-area-inset-bottom,0px))] [--lb-inset-inline:0px]",
          "md:[--lb-inset-top:calc(4.5rem+env(safe-area-inset-top,0px))]",
          "md:[--lb-inset-bottom:calc(8.625rem+env(safe-area-inset-bottom,0px))] md:[--lb-inset-inline:3rem]",
          snug && "md:[--lb-inset-inline:2rem]",
          solo && "md:[--lb-inset-bottom:calc(4.5rem+env(safe-area-inset-bottom,0px))]",
        )}
      >
        <div
          className={cn(
            "absolute inset-e-3 top-[calc(0.75rem+env(safe-area-inset-top,0px))] z-3 flex gap-2",
            hideDuringPull,
            "max-md:group-data-zoomed/lb:invisible max-md:group-data-zoomed/lb:opacity-0",
            "max-md:group-data-zoomed/lb:[transition:opacity_200ms,visibility_0s_linear_200ms]",
          )}
        >
          <button
            type="button"
            className={cn(control, "max-md:hidden [&_svg]:size-4.5")}
            aria-pressed={snug}
            aria-label={snug ? "Switch to theater layout" : "Switch to peek layout"}
            onClick={toggleLayout}
          >
            {snug ? (
              <FilmStripIcon weight="bold" aria-hidden />
            ) : (
              <RectangleIcon weight="bold" aria-hidden />
            )}
          </button>
          <div className={cn(controlGroup, "max-md:hidden")}>
            <Ramka.ZoomOut className={segment} aria-label="Zoom out">
              <MagnifyingGlassMinusIcon weight="bold" aria-hidden />
            </Ramka.ZoomOut>
            <Ramka.ZoomIn
              className={cn(
                segment,
                "before:absolute before:inset-y-[22%] before:inset-s-0 before:w-px before:bg-black/15 dark:before:bg-white/20",
              )}
              aria-label="Zoom in"
            >
              <MagnifyingGlassPlusIcon weight="bold" aria-hidden />
            </Ramka.ZoomIn>
          </div>
          <Ramka.Close className={cn(control, "[&_svg]:size-4.5")} aria-label="Close">
            <XIcon weight="bold" aria-hidden />
          </Ramka.Close>
        </div>
        <Ramka.Slides
          key={layout}
          aria-label="Full-size images"
          aria-roledescription="carousel"
          preload={2}
          className={cn(
            "flex-1 scrollbar-none gap-5 md:gap-0 [&::-webkit-scrollbar]:hidden",
            snug && snugSlides,
          )}
          style={edgeStyle}
        >
          {items.map((item, index) => (
            <Ramka.Slide
              key={item.id}
              className={cn(
                "h-full min-w-full flex-[0_0_100%] px-(--lb-inset-inline) pt-(--lb-inset-top) pb-(--lb-inset-bottom)",
                snug && snugSlide,
              )}
              style={snug ? ({ "--lb-snug-ratio": ratio(item) } as CSSProperties) : undefined}
            >
              <Ramka.Item
                index={index}
                itemId={item.id}
                caption={item.caption ?? item.alt}
                className={snug ? snugItem : undefined}
                aria-roledescription="slide"
                {...(solo ? { "aria-label": `${index + 1} of ${items.length}` } : {})}
              >
                <Ramka.Zoom maxZoom={6}>
                  <Ramka.Media
                    width={item.width}
                    height={item.height}
                    className={cn(
                      "overflow-hidden md:rounded-lg [&_img]:select-none",
                      "after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit]",
                      "md:after:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.1)] md:dark:after:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.12)]",
                    )}
                  >
                    <AppImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="eager"
                      unoptimized
                    />
                  </Ramka.Media>
                </Ramka.Zoom>
              </Ramka.Item>
            </Ramka.Slide>
          ))}
          {!solo && (
            <StripDock>
              <ThumbnailStrip items={items} />
            </StripDock>
          )}
        </Ramka.Slides>
        <BottomBand solo={solo} strip={solo ? null : <ThumbnailStrip items={items} />}>
          <div className="flex max-w-full flex-col items-center text-center">
            <Ramka.Caption className="pointer-events-auto block max-w-full truncate text-[0.8125rem] leading-tight font-medium text-neutral-900 select-text dark:text-neutral-50" />
            {!solo && (
              <Ramka.Counter className="text-[0.6875rem] leading-tight text-neutral-500 tabular-nums md:sr-only dark:text-neutral-400">
                {({ current, total }) => `${current} of ${total}`}
              </Ramka.Counter>
            )}
          </div>
        </BottomBand>
      </Ramka.Content>
    </Ramka.Portal>
  );
}

export const Lightbox = {
  Root: Ramka.Root,
  Trigger: Ramka.Trigger,
  Gallery,
};
