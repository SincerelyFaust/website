import { ErrorContent } from "./_components/error-content";

export default function NotFoundPage() {
  return (
    <ErrorContent
      eyebrow="404 / NOT FOUND"
      heading="This page doesn't exist."
      description="The page you were looking for has moved or is no longer available."
    />
  );
}
