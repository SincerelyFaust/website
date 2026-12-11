import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CardLabelProps = Readonly<{ children: ReactNode; className?: string }>;

export default function CardLabel({ children, className }: CardLabelProps) {
  return (
    <p
      className={cn(
        "mb-3 font-mono text-[10px] font-medium tracking-[0.075em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
