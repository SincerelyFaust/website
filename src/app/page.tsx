import Home from "@/features/home";

import { personStructuredData } from "@/lib/seo";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Home />
    </>
  );
}
