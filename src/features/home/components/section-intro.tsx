import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionIntroProps = Readonly<{
  number: string;
  label: string;
  headingId: string;
  children: ReactNode;
  size?: "default" | "large";
}>;

/** Repeated homepage heading treatment, with a larger contact heading. */
export default function SectionIntro({
  number,
  label,
  headingId,
  children,
  size = "default",
}: SectionIntroProps) {
  return (
    <div>
      <p className="mb-6 flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.095em] text-zinc-600 dark:text-zinc-400">
        {number} <span className="inline-block h-px w-6 bg-zinc-300 dark:bg-zinc-700" /> {label}
      </p>
      <h2
        id={headingId}
        className={cn(
          "leading-[1.17] font-semibold tracking-[-0.048em]",
          size === "large"
            ? "text-[clamp(3rem,8vw,4.5rem)] md:text-[clamp(3rem,5vw,4.5rem)]"
            : "text-[clamp(2.25rem,3.4vw,3.125rem)]",
        )}
      >
        {children}
      </h2>
    </div>
  );
}
