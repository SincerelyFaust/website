"use client";

import type { ReactNode } from "react";

import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

type StatusMessageProps = Readonly<{
  title: string;
  description?: string;
  compact?: boolean;
  className?: string;
  onRetry: () => void;
  retryLabel?: string;
  children?: ReactNode;
}>;

export function StatusMessage({
  title,
  description,
  compact = false,
  className,
  onRetry,
  retryLabel = "Try again",
  children,
}: StatusMessageProps) {
  if (compact) {
    return (
      <div
        className={cn(
          "flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-muted-foreground",
          className,
        )}
      >
        <p role="status">{title}</p>
        <span aria-hidden="true">·</span>
        <Button
          type="button"
          variant="link"
          className="h-auto rounded-sm p-0 underline"
          onClick={onRetry}
        >
          {retryLabel}
        </Button>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center px-5 py-10 text-center sm:px-8 sm:py-14",
        className,
      )}
    >
      <WarningCircleIcon className="mb-4 size-9 text-muted-foreground" aria-hidden="true" />
      <div className="max-w-md" role="status">
        <p className="text-xl font-semibold tracking-tight">{title}</p>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Button type="button" size="lg" className="h-10.5 gap-2 px-4.75 text-sm" onClick={onRetry}>
          <ArrowClockwiseIcon className="size-4" aria-hidden="true" />
          {retryLabel}
        </Button>
        {children}
      </div>
    </div>
  );
}
