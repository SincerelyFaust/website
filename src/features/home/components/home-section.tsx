import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type HomeSectionProps = Readonly<{
  id: string;
  headingId: string;
  children: ReactNode;
  variant?: "default" | "contact";
}>;

/** Shared structure for the four homepage sections. */
export default function HomeSection({
  id,
  headingId,
  children,
  variant = "default",
}: HomeSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "mx-auto grid w-[calc(100%-2.5rem)] max-w-280 grid-cols-1 border-t border-border sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)]",
        variant === "contact"
          ? "gap-16 pt-20 pb-12 md:gap-24 md:pt-28 md:pb-16"
          : "gap-8 py-20 md:grid-cols-[.84fr_1.16fr] md:gap-x-[clamp(2.75rem,10vw,8.75rem)] md:py-24",
      )}
    >
      {children}
    </section>
  );
}
