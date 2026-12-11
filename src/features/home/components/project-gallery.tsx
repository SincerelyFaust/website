"use client";

import { useState } from "react";

import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";

import { ActionAnchor } from "@/components/ui/action-link";

import { cn } from "@/lib/utils";

import { projects } from "../data/projects";
import { useSwipe } from "../hooks/use-swipe";
import SectionCard from "./section-card";

/** One project at a time, with swipe gestures and numbered navigation. */
export default function ProjectGallery() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  function moveProject(direction: -1 | 1): void {
    setActiveIndex((index) => Math.max(0, Math.min(projects.length - 1, index + direction)));
  }

  const swipe = useSwipe<HTMLDivElement>({
    onSwipe: (direction) => moveProject(direction === "left" ? 1 : -1),
  });

  if (projects.length === 0) return null;

  const navigationClassName =
    "flex size-11 cursor-pointer items-center justify-center rounded border border-input text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div
      className="min-w-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Open source projects"
    >
      <div className="grid touch-pan-y touch-pinch-zoom" {...swipe}>
        {projects.map((project, index) => (
          <div
            key={project.name}
            className={cn("col-start-1 row-start-1 min-w-0", index !== activeIndex && "invisible")}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
            inert={index !== activeIndex}
          >
            <SectionCard
              className="flex h-full flex-col"
              meta={
                <>
                  <span>{project.category}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {project.kind}
                  </span>
                </>
              }
            >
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
            </SectionCard>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          className={navigationClassName}
          aria-label="Previous project"
          disabled={activeIndex === 0}
          onClick={() => moveProject(-1)}
        >
          <CaretLeftIcon className="size-4" aria-hidden="true" />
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
          disabled={activeIndex === projects.length - 1}
          onClick={() => moveProject(1)}
        >
          <CaretRightIcon className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
