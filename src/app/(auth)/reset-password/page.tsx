import type { Metadata } from "next";
import { Suspense } from "react";

import { ResetPasswordForm } from "@/components/auth-forms";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Choose a new password",
  // The address holds a one-time token: never send it on to other sites.
  referrer: "no-referrer",
};

export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <>
      <h1 className="type-title">Choose a new password.</h1>
      <Suspense fallback={<p className="type-body mt-2 text-muted">Checking your link&hellip;</p>}>
        <ResetWithToken searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ResetWithToken({ searchParams }: Pick<PageProps<"/reset-password">, "searchParams">) {
  const { token, error } = await searchParams;

  // Better Auth sends people here with ?error=INVALID_TOKEN for expired or used links.
  if (typeof token !== "string" || error) {
    return (
      <>
        <p className="type-body mt-2 text-muted">
          This link has expired or was already used. Links work once, for 1 hour.
        </p>
        <div className="mt-6">
          <ButtonLink href="/forgot-password">Ask for a new link</ButtonLink>
        </div>
      </>
    );
  }

  return <ResetPasswordForm token={token} />;
}
