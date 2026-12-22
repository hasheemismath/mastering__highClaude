import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Check your email" };

// Worded so it's true whether or not the email has an account.
const messages: Record<string, string> = {
  "sign-up": "We've sent you an email with the next step. The link works for 1 hour.",
  reset: "If there's an account for that email, we've sent a link to choose a new password. It works for 1 hour.",
};

export default function CheckEmailPage({ searchParams }: PageProps<"/check-email">) {
  return (
    <>
      <h1 className="type-title">Check your email.</h1>
      <Suspense fallback={<Message />}>
        <MessageFor searchParams={searchParams} />
      </Suspense>
      <p className="type-small mt-6 text-muted">
        Nothing there? Check your spam folder, or{" "}
        <Link href="/sign-in" className="font-semibold text-accent underline-offset-3 hover:underline">
          go back to sign in
        </Link>
        .
      </p>
    </>
  );
}

async function MessageFor({ searchParams }: Pick<PageProps<"/check-email">, "searchParams">) {
  const { for: reason } = await searchParams;
  return <Message text={messages[String(reason)]} />;
}

function Message({ text = "We've sent you an email with the next step." }: { text?: string }) {
  return <p className="type-body mt-2 text-muted">{text}</p>;
}
