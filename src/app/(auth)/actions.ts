"use server";

import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import {
  fieldErrors,
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/auth-validation";
import type { FormState } from "@/lib/form-state";
import { allowAttempt, clientIp } from "@/lib/rate-limit";
import { safeNextPath } from "@/lib/safe-redirect";

// Every action checks its input on the server and is rate limited. Messages
// never say whether an email has an account.

const TOO_MANY = "Too many attempts. Wait a few minutes, then try again.";
const TEN_MINUTES = 10 * 60;

function errorCode(error: unknown): string | undefined {
  return isAPIError(error) ? (error.body?.code as string | undefined) : undefined;
}

export async function signUp(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? "") };
  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), values };

  if (!(await allowAttempt("sign-up", await clientIp(), 5, TEN_MINUTES))) {
    return { message: TOO_MANY, values };
  }

  try {
    // A registered email gets the same reply as a new one (see src/lib/auth.ts).
    await auth.api.signUpEmail({
      body: { ...parsed.data, callbackURL: "/account" },
      headers: await headers(),
    });
  } catch (error) {
    const code = errorCode(error);
    if (code === "PASSWORD_COMPROMISED") {
      return {
        fieldErrors: { password: ["This password has appeared in a data breach. Choose another."] },
        values,
      };
    }
    if (code === "PASSWORD_TOO_SHORT" || code === "PASSWORD_TOO_LONG") {
      return { fieldErrors: { password: ["Use 10 to 128 characters."] }, values };
    }
    console.error("Sign-up failed:", code ?? error);
    return { message: "We couldn't create your account. Please try again.", values };
  }

  redirect("/check-email?for=sign-up");
}

export async function signIn(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), values };

  const { email, password } = parsed.data;
  const allowed =
    (await allowAttempt("sign-in-ip", await clientIp(), 20, TEN_MINUTES)) &&
    (await allowAttempt("sign-in-email", email, 8, TEN_MINUTES));
  if (!allowed) return { message: TOO_MANY, values };

  try {
    await auth.api.signInEmail({
      body: { email, password, callbackURL: "/account" },
      headers: await headers(),
    });
  } catch (error) {
    const code = errorCode(error);
    if (code === "EMAIL_NOT_VERIFIED") {
      // Only reached with the right password, so this reveals nothing new.
      return {
        message: "Confirm your email first. We've sent you a new link.",
        values,
      };
    }
    if (code !== "INVALID_EMAIL_OR_PASSWORD") console.error("Sign-in failed:", code ?? error);
    return { message: "Email or password is incorrect.", values };
  }

  redirect(safeNextPath(formData.get("next")));
}

export async function requestPasswordReset(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };
  const parsed = forgotPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), values };

  const { email } = parsed.data;
  const allowed =
    (await allowAttempt("reset-request-ip", await clientIp(), 10, TEN_MINUTES)) &&
    (await allowAttempt("reset-request-email", email, 3, TEN_MINUTES));
  if (!allowed) return { message: TOO_MANY, values };

  try {
    await auth.api.requestPasswordReset({
      body: { email, redirectTo: "/reset-password" },
      headers: await headers(),
    });
  } catch (error) {
    // Same reply either way, so nobody learns whether the email has an account.
    console.error("Password reset request failed:", errorCode(error) ?? error);
  }

  redirect("/check-email?for=reset");
}

export async function resetPassword(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.token) return { message: "This link isn't valid. Ask for a new one." };
    return { fieldErrors: errors };
  }

  if (!(await allowAttempt("reset-password", await clientIp(), 10, TEN_MINUTES))) {
    return { message: TOO_MANY };
  }

  try {
    await auth.api.resetPassword({
      body: { token: parsed.data.token, newPassword: parsed.data.password },
      headers: await headers(),
    });
  } catch (error) {
    const code = errorCode(error);
    if (code === "PASSWORD_COMPROMISED") {
      return {
        fieldErrors: { password: ["This password has appeared in a data breach. Choose another."] },
      };
    }
    if (code === "INVALID_TOKEN") {
      return { message: "This link has expired or was already used. Ask for a new one." };
    }
    console.error("Password reset failed:", code ?? error);
    return { message: "We couldn't change your password. Please try again." };
  }

  redirect("/sign-in?reset=done");
}
