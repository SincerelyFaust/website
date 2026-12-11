import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type HomeSectionProps = Readonly<{
  id: string;
  headingId: string;
  children: ReactNode;
  className?: string;
}> &
  (
    | Readonly<{ layout: "standalone"; intro?: never }>
    | Readonly<{ layout: "split"; intro: ReactNode }>
  );

/** Standalone bookends and responsive two-column content sections. */
export default function HomeSection({
  id,
  headingId,
  children,
  className,
  layout,
  intro,
}: HomeSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "relative border-t border-border pt-20 pb-20",
        layout === "standalone"
          ? "flex flex-col gap-16 md:gap-24 md:pt-28 md:pb-28"
          : "grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,.84fr)_minmax(0,1.16fr)] md:gap-x-[clamp(2.75rem,10vw,8.75rem)] md:pt-24 md:pb-24",
        className,
      )}
    >
      {layout === "split" ? (
        <>
          <div className="min-w-0">{intro}</div>
          <div className="min-w-0">{children}</div>
        </>
      ) : (
        children
      )}
    </section>
  );
}
