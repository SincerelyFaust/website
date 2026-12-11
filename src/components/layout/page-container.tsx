import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageContainerProps = Readonly<{
  as?: "div" | "section";
  className?: string;
  children: ReactNode;
}>;

/** Shared page width and responsive horizontal gutters. */
export default function PageContainer({
  as: Container = "div",
  className,
  children,
}: PageContainerProps) {
  return (
    <Container
      className={cn(
        "mx-auto w-[calc(100%-2.5rem)] max-w-280 sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)]",
        className,
      )}
    >
      {children}
    </Container>
  );
}
