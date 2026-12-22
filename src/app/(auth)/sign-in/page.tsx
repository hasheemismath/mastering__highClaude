import type { Metadata } from "next";
import { Suspense } from "react";

import { SignInForm } from "@/components/auth-forms";
import { safeNextPath } from "@/lib/safe-redirect";

export const metadata: Metadata = { title: "Sign in" };

const notices: Record<string, string> = {
  done: "Your password has been changed. Sign in with the new one.",
  everywhere: "You've been signed out on all devices.",
};

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <>
      <h1 className="type-title">Sign in.</h1>
      {/* Without the address details, the form still works and goes to the account page. */}
      <Suspense fallback={<SignInForm next="/account" />}>
        <SignInWithParams searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SignInWithParams({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const params = await searchParams;
  const notice = notices[String(params.reset ?? params["signed-out"] ?? "")];
  return <SignInForm next={safeNextPath(params.next)} notice={notice} />;
}
