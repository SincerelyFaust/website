import type { ComponentProps } from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";

type ActionLinkProps = ComponentProps<typeof Link>;
type ActionAnchorProps = ComponentProps<"a">;
type ActionButtonProps = ComponentProps<"button">;

const actionClassName =
  "inline-flex min-h-11 items-center border-b border-muted-foreground/60 px-0.5 text-sm font-medium tracking-[-0.02em] transition-colors motion-reduce:transition-none hover:border-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4";

export function ActionAnchor({ className, ...props }: ActionAnchorProps) {
  return <a {...props} className={cn(actionClassName, className)} />;
}

export function ActionLink({ className, ...props }: ActionLinkProps) {
  return <Link {...props} className={cn(actionClassName, className)} />;
}

export function ActionButton({ className, type = "button", ...props }: ActionButtonProps) {
  return <button type={type} {...props} className={cn(actionClassName, className)} />;
}
