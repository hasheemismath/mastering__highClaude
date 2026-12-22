import type { Metadata } from "next";

import { SignUpForm } from "@/components/auth-forms";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
  return (
    <>
      <h1 className="type-title">Create an account.</h1>
      <p className="type-body mt-2 text-muted">We&rsquo;ll email you a link to confirm it&rsquo;s you.</p>
      <SignUpForm />
    </>
  );
}
