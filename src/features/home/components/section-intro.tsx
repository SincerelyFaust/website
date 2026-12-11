import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionIntroProps = Readonly<{
  number?: string;
  label: string;
  headingId: string;
  children: ReactNode;
  as?: "h1" | "h2";
  size?: "default" | "large";
  description?: ReactNode;
  actions?: ReactNode;
}>;

/** Shared editorial heading, optional description, and actions. */
export default function SectionIntro({
  number,
  label,
  headingId,
  children,
  as: Heading = "h2",
  size = "default",
  description,
  actions,
}: SectionIntroProps) {
  const large = size === "large";

  return (
    <div className={cn("flex min-w-0 flex-col items-start", large ? "max-w-200 gap-6" : "gap-5")}>
      <p className="flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.095em] text-muted-foreground">
        {number}
        <span aria-hidden="true" className="h-px w-6 shrink-0 bg-input" />
        {label}
      </p>
      <Heading
        id={headingId}
        className={cn(
          "font-semibold",
          large
            ? "text-[clamp(2.5rem,7.5vw,4.375rem)] leading-[1.09] tracking-[-0.055em] md:text-[clamp(2.5rem,4.85vw,4.375rem)]"
            : "text-[clamp(2.25rem,3.4vw,3.125rem)] leading-[1.17] tracking-[-0.048em]",
        )}
      >
        {children}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-muted-foreground",
            large
              ? "max-w-160 text-[15px] leading-[1.9] sm:text-base"
              : "max-w-75 text-sm leading-[1.85]",
          )}
        >
          {description}
        </p>
      )}
      {actions && <div className="flex flex-wrap items-center gap-x-8 gap-y-3">{actions}</div>}
    </div>
  );
}
