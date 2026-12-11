"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

import useEmblaCarousel from "embla-carousel-react";

import { ActionAnchor } from "@/components/ui/action-link";

import { cn } from "@/lib/utils";

import { projects } from "../data/projects";

type GestureStart = Readonly<{
  x: number;
  y: number;
  pointerId: number;
}>;

/** One project at a time, with swipe gestures and numbered navigation. */
export default function ProjectGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    duration: 0,
    watchDrag: false,
  });
  const gestureStart = useRef<GestureStart | null>(null);
  const suppressClick = useRef(false);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!emblaApi) return () => {};

      emblaApi.on("select", onStoreChange);
      emblaApi.on("reInit", onStoreChange);

      return () => {
        emblaApi.off("select", onStoreChange);
        emblaApi.off("reInit", onStoreChange);
      };
    },
    [emblaApi],
  );
  const activeIndex = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? 0,
    () => 0,
  );

  const navigationClassName =
    "flex size-11 cursor-pointer items-center justify-center rounded border border-input text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div
      className="min-w-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Open source projects"
    >
      <div
        ref={emblaRef}
        className="touch-pan-y touch-pinch-zoom overflow-hidden"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          suppressClick.current = false;
          gestureStart.current = {
            x: event.clientX,
            y: event.clientY,
            pointerId: event.pointerId,
          };
        }}
        onPointerUp={(event) => {
          const start = gestureStart.current;
          if (!start || start.pointerId !== event.pointerId) return;
          gestureStart.current = null;

          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;

          suppressClick.current = true;
          if (dx < 0) emblaApi?.scrollNext(true);
          else emblaApi?.scrollPrev(true);
        }}
        onPointerCancel={() => {
          gestureStart.current = null;
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") gestureStart.current = null;
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current || event.detail === 0) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        <div className="flex touch-pan-y touch-pinch-zoom items-stretch gap-4">
          {projects.map((project, index) => (
            <div
              key={project.name}
              className="min-w-0 flex-none basis-full"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
              inert={index !== activeIndex}
            >
              <article className="flex h-full flex-col rounded-md border border-surface-border bg-card p-5 text-card-foreground sm:p-7">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-medium tracking-[0.075em] text-muted-foreground">
                  <span>{project.category}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {project.kind}
                  </span>
                </div>
                <h3 className="mb-4 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.045em]">
                  {project.name}
                </h3>
                <p className="text-sm leading-[1.85] text-foreground/80">{project.description}</p>
                <p className="mt-3 text-xs leading-[1.8] text-muted-foreground">{project.detail}</p>
                {project.install && (
                  <div className="mt-7 border-y border-surface-border py-5">
                    <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.075em] text-muted-foreground">
                      INSTALL
                    </p>
                    {project.install.type === "command" ? (
                      <code className="block overflow-x-auto font-mono text-xs leading-6 whitespace-pre text-foreground">
                        {project.install.command}
                      </code>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                        {project.install.links.map((link) => (
                          <ActionAnchor
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </ActionAnchor>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div
                  className={cn(
                    "mt-auto flex flex-wrap items-center gap-x-7 gap-y-2",
                    project.install ? "pt-3" : "pt-7",
                  )}
                >
                  {project.links.map((link) => (
                    <ActionAnchor
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </ActionAnchor>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          className={navigationClassName}
          aria-label="Previous project"
          disabled={!emblaApi || activeIndex === 0}
          onClick={() => emblaApi?.scrollPrev(true)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <span
          className="min-w-12 text-center font-mono text-xs text-muted-foreground tabular-nums"
          aria-live="polite"
          aria-atomic="true"
        >
          {activeIndex + 1} / {projects.length}
        </span>
        <button
          type="button"
          className={navigationClassName}
          aria-label="Next project"
          disabled={!emblaApi || activeIndex === projects.length - 1}
          onClick={() => emblaApi?.scrollNext(true)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
