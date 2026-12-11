import { cn } from "@/lib/utils";

type SectionRuleProps = Readonly<{
  orientation?: "horizontal" | "vertical";
  className?: string;
}>;

/** Decorative hairline used in section eyebrows and social navigation. */
export default function SectionRule({ orientation = "horizontal", className }: SectionRuleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block shrink-0 bg-input",
        orientation === "horizontal" ? "h-px w-6" : "h-3 w-px",
        className,
      )}
    />
  );
}
