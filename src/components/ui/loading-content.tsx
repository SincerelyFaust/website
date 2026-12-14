"use client";

import { type ComponentProps, useState } from "react";

import { cn } from "@/lib/utils";

/** Reveal new content only after a loading state, not on cached mounts or refreshes. */
export function useContentReveal(loading: boolean) {
  const [hasLoadedFromPlaceholder, setHasLoadedFromPlaceholder] = useState(loading);
  if (loading && !hasLoadedFromPlaceholder) setHasLoadedFromPlaceholder(true);

  return !loading && hasLoadedFromPlaceholder ? "motion-safe:animate-content-reveal" : undefined;
}

type LoadingContentProps = ComponentProps<"div"> & { loading: boolean };

export function LoadingContent({ loading, className, ...props }: LoadingContentProps) {
  const reveal = useContentReveal(loading);

  return <div {...props} aria-busy={loading} className={cn(className, reveal)} />;
}
