import { ActionLink } from "@/components/ui/action-link";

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
    <section className="mx-auto flex min-h-svh w-[calc(100%-2.5rem)] max-w-280 items-center py-20 sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)]">
      <div className="w-full max-w-145 border-t border-zinc-300 pt-10 dark:border-zinc-700">
        <p className="mb-6 font-mono text-[11px] font-semibold tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
          {eyebrow}
        </p>
        <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-tight font-semibold tracking-[-0.055em]">
          {heading}
        </h1>
        <p className="mt-6 max-w-115 text-sm leading-[1.9] text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-7">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-11 cursor-pointer items-center border-b border-zinc-400 px-0.5 text-sm font-medium transition-colors hover:border-zinc-950 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-zinc-600 dark:hover:border-zinc-100 dark:hover:text-zinc-300"
            >
              Try again
            </button>
          )}
          <ActionLink href="/">Go home</ActionLink>
        </div>
      </div>
    </section>
  );
}
