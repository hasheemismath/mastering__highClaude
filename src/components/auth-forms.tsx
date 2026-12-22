"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  requestPasswordReset,
  resetPassword,
  signIn,
  signUp,
} from "@/app/(auth)/actions";
import { changePassword } from "@/app/account/actions";
import type { FormState } from "@/lib/form-state";

import { buttonClass } from "./button-link";
import { TextField } from "./text-field";

const linkClass = "font-semibold text-accent underline-offset-3 hover:underline";

function FormMessage({ state }: { state: FormState }) {
  return (
    <p
      role="status"
      className={`type-small empty:hidden ${state?.ok ? "text-positive" : "font-semibold text-accent"}`}
    >
      {state?.message}
    </p>
  );
}

function SubmitButton({ pending, label, busy }: { pending: boolean; label: string; busy: string }) {
  return (
    <button aria-disabled={pending} className={`${buttonClass("primary")} w-full`}>
      {pending ? busy : label}
    </button>
  );
}

function useAuthForm(action: (state: FormState, data: FormData) => Promise<FormState>) {
  const [state, formAction, pending] = useActionState(action, null);
  // Ignore a second submit while the first is still running.
  const onSubmit = (event: React.FormEvent) => pending && event.preventDefault();
  return { state, formAction, pending, onSubmit };
}

export function SignInForm({ next, notice }: { next: string; notice?: string }) {
  const { state, formAction, pending, onSubmit } = useAuthForm(signIn);

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-6 grid gap-5">
      {notice && <p className="type-small text-positive">{notice}</p>}
      <input type="hidden" name="next" value={next} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        defaultValue={state?.values?.email}
        errors={state?.fieldErrors?.email}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        errors={state?.fieldErrors?.password}
      />
      <FormMessage state={state} />
      <SubmitButton pending={pending} label="Sign in" busy={"Signing in\u2026"} />
      <p className="type-small flex flex-wrap justify-between gap-x-4 gap-y-2">
        <Link href="/forgot-password" className={linkClass}>
          Forgot password?
        </Link>
        <Link href="/sign-up" className={linkClass}>
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function SignUpForm() {
  const { state, formAction, pending, onSubmit } = useAuthForm(signUp);

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-6 grid gap-5">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        required
        maxLength={100}
        defaultValue={state?.values?.name}
        errors={state?.fieldErrors?.name}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        defaultValue={state?.values?.email}
        errors={state?.fieldErrors?.email}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={10}
        maxLength={128}
        hint="At least 10 characters. A few unrelated words make a strong password."
        errors={state?.fieldErrors?.password}
      />
      <FormMessage state={state} />
      <SubmitButton pending={pending} label="Create account" busy={"Creating account\u2026"} />
      <p className="type-small">
        Already have an account?{" "}
        <Link href="/sign-in" className={linkClass}>
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const { state, formAction, pending, onSubmit } = useAuthForm(requestPasswordReset);

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-6 grid gap-5">
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        defaultValue={state?.values?.email}
        errors={state?.fieldErrors?.email}
      />
      <FormMessage state={state} />
      <SubmitButton pending={pending} label="Send reset link" busy={"Sending\u2026"} />
      <p className="type-small">
        Remembered it?{" "}
        <Link href="/sign-in" className={linkClass}>
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const { state, formAction, pending, onSubmit } = useAuthForm(resetPassword);

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-6 grid gap-5">
      <input type="hidden" name="token" value={token} />
      <TextField
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={10}
        maxLength={128}
        hint="At least 10 characters. You'll be signed out on all devices."
        errors={state?.fieldErrors?.password}
      />
      <FormMessage state={state} />
      {state?.message && !state.ok && (
        <p className="type-small -mt-3">
          <Link href="/forgot-password" className={linkClass}>
            Ask for a new link
          </Link>
        </p>
      )}
      <SubmitButton pending={pending} label="Change password" busy={"Saving\u2026"} />
    </form>
  );
}

export function ChangePasswordForm() {
  const { state, formAction, pending, onSubmit } = useAuthForm(changePassword);

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-4 grid gap-5">
      <TextField
        label="Current password"
        name="currentPassword"
        type="password"
        autoComplete="current-password"
        required
        errors={state?.fieldErrors?.currentPassword}
      />
      <TextField
        label="New password"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        required
        minLength={10}
        maxLength={128}
        hint="At least 10 characters. Your other devices will be signed out."
        errors={state?.fieldErrors?.newPassword}
      />
      <FormMessage state={state} />
      <SubmitButton pending={pending} label="Change password" busy={"Saving\u2026"} />
    </form>
  );
}
