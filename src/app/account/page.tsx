import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ChangePasswordForm } from "@/components/auth-forms";
import { buttonClass } from "@/components/button-link";
import { requireUser } from "@/lib/session";

import { signOut, signOutEverywhere } from "./actions";

export const metadata: Metadata = { title: "Your account" };

const card = "rounded-card bg-canvas p-6 shadow-card md:p-8";

export default function AccountPage() {
  return (
    <main className="px-page min-h-[70svh] bg-surface pt-12 pb-16 lg:pt-20">
      <h1 className="type-display">Your account.</h1>
      {/* Everything about the shopper loads behind this boundary, after the session check. */}
      <Suspense fallback={<p className="type-lede mt-2 text-muted">Loading your account&hellip;</p>}>
        <AccountContents />
      </Suspense>
    </main>
  );
}

async function AccountContents() {
  const user = await requireUser("/account");

  return (
    <>
      <p className="type-lede mt-2 text-muted">Hello, {user.name}.</p>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
        <div className="grid gap-5">
          <section aria-labelledby="details-heading" className={card}>
            <h2 id="details-heading" className="type-section">
              Details
            </h2>
            <dl className="type-body mt-4 grid gap-3">
              <div>
                <dt className="type-small text-muted">Name</dt>
                <dd className="break-words">{user.name}</dd>
              </div>
              <div>
                <dt className="type-small text-muted">Email</dt>
                <dd className="break-words">{user.email}</dd>
              </div>
            </dl>
            {user.role === "admin" && (
              <p className="type-small mt-4">
                <Link href="/admin" className="font-semibold text-accent underline-offset-3 hover:underline">
                  Go to admin
                </Link>
              </p>
            )}
          </section>

          <section aria-labelledby="sign-out-heading" className={card}>
            <h2 id="sign-out-heading" className="type-section">
              Sign out
            </h2>
            <p className="type-body mt-2 text-muted">
              Lost a phone or used a shared computer? Sign out everywhere.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <form action={signOut}>
                <button className={buttonClass("primary")}>Sign out</button>
              </form>
              <form action={signOutEverywhere}>
                <button className={buttonClass("secondary")}>Sign out everywhere</button>
              </form>
            </div>
          </section>
        </div>

        <section aria-labelledby="password-heading" className={card}>
          <h2 id="password-heading" className="type-section">
            Change password
          </h2>
          <ChangePasswordForm />
        </section>
      </div>
    </>
  );
}
