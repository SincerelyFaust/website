"use client";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <ErrorContent
      eyebrow="ERROR / SOMETHING WENT WRONG"
      heading="Something went wrong."
      description="This page couldn't be displayed right now. Please try again."
      onRetry={reset}
    />
  );
}
