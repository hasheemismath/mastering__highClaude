import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/components/auth-forms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="type-title">Forgot your password?</h1>
      <p className="type-body mt-2 text-muted">
        Enter your email and we&rsquo;ll send you a link to choose a new one.
      </p>
      <ForgotPasswordForm />
    </>
  );
}
