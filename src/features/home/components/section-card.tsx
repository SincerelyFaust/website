import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionCardProps = Readonly<{
  meta: Readonly<{ primary: string; secondary: string; hideSecondaryOnSmallScreens?: boolean }>;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}>;

/** Common surface and metadata treatment for homepage content cards. */
export default function SectionCard({
  meta,
  title,
  description,
  children,
  className,
}: SectionCardProps) {
  return (
    <article
      className={cn(
        "min-w-0 rounded-md border border-surface-border bg-card p-5 text-card-foreground sm:p-7",
        className,
      )}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-medium tracking-[0.075em] text-muted-foreground">
        <span className="font-semibold text-card-foreground">{meta.primary}</span>
        <span className={cn(meta.hideSecondaryOnSmallScreens && "hidden min-[401px]:inline")}>
          {meta.secondary}
        </span>
      </div>
      <h3 className="mb-3 text-[clamp(1.375rem,2.4vw,1.75rem)] leading-[1.25] font-semibold tracking-[-0.04em]">
        {title}
      </h3>
      {description && <p className="text-sm leading-[1.85] text-muted-foreground">{description}</p>}
      {children}
    </article>
  );
}
