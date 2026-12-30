import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { canonicalUrl } from "@/lib/site";

const HOME = canonicalUrl("/");

/**
 * Retired program URL. A TanStack `redirect()` (the /home pattern) answers 307,
 * and the static crawl used for S3 skips non-200 routes — which would leave the
 * old HTML in the bucket. This 200 page overwrites that object and sends
 * visitors to the homepage. CloudFront already 301s the unslashed path here.
 */
export const Route = createFileRoute("/hearing-heroes")({
  head: () => ({
    meta: [
      { title: "Columbia Basin Hearing Center" },
      { name: "robots", content: "noindex, follow" },
      { httpEquiv: "refresh", content: "0;url=/" },
    ],
    links: [{ rel: "canonical", href: HOME }],
  }),
  component: RetiredProgramRedirect,
});

function RetiredProgramRedirect() {
  useEffect(() => {
    window.location.replace("/");
  }, []);

  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-lg text-muted-foreground">This page is no longer available.</p>
      <p className="mt-6">
        <a
          href="/"
          className="text-base font-semibold text-primary underline-offset-4 hover:underline"
        >
          Continue to the homepage
        </a>
      </p>
      <script dangerouslySetInnerHTML={{ __html: 'window.location.replace("/")' }} />
    </main>
  );
}
