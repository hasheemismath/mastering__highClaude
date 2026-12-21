import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] flex-col items-center justify-center bg-surface px-gutter text-center">
      <h1 className="type-display">We can&rsquo;t find that page.</h1>
      <p className="type-lede mt-2">It may have moved, or the product is no longer sold.</p>
      <div className="mt-6">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
      </div>
    </main>
  );
}
