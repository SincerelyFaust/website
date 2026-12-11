import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionCardProps = Readonly<{
  meta: ReactNode;
  children: ReactNode;
  className?: string;
}>;

/** Common surface and metadata treatment for homepage content cards. */
export default function SectionCard({ meta, children, className }: SectionCardProps) {
  return (
    <article
      className={cn(
        "min-w-0 rounded-md border border-surface-border bg-card p-5 text-card-foreground sm:p-7",
        className,
      )}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-medium tracking-[0.075em] text-muted-foreground">
        {meta}
      </div>
      {children}
    </article>
  );
}
