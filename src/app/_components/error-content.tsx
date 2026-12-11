import PageContainer from "@/components/layout/page-container";
import { ActionButton, ActionLink } from "@/components/ui/action-link";

export type ErrorPageProps = Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>;

type ErrorContentProps = Readonly<{
  eyebrow: string;
  heading: string;
  description: string;
  onRetry?: () => void;
}>;

export function ErrorContent({ eyebrow, heading, description, onRetry }: ErrorContentProps) {
  return (
    <PageContainer as="section" className="flex min-h-svh items-center py-20">
      <div className="w-full max-w-145 border-t border-input pt-10">
        <p className="mb-6 font-mono text-[11px] font-semibold tracking-[0.12em] text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-tight font-semibold tracking-[-0.055em]">
          {heading}
        </h1>
        <p className="mt-6 max-w-115 text-sm leading-[1.9] text-muted-foreground">{description}</p>
        <div className="mt-9 flex flex-wrap items-center gap-7">
          {onRetry && <ActionButton onClick={onRetry}>Try again</ActionButton>}
          <ActionLink href="/">Go home</ActionLink>
        </div>
      </div>
    </PageContainer>
  );
}
