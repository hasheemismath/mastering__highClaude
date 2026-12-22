"use server";

import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { changePasswordSchema, fieldErrors } from "@/lib/auth-validation";
import type { FormState } from "@/lib/form-state";
import { allowAttempt } from "@/lib/rate-limit";
import { requireUser } from "@/lib/session";

// Anyone can call a Server Action directly, so each one checks the session itself.

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/");
}

/** Signs out every device, including this one. */
export async function signOutEverywhere() {
  await requireUser("/account");
  const requestHeaders = await headers();
  await auth.api.revokeOtherSessions({ headers: requestHeaders });
  await auth.api.signOut({ headers: requestHeaders });
  redirect("/sign-in?signed-out=everywhere");
}

export async function changePassword(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("/account");
  const parsed = changePasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  if (!(await allowAttempt("change-password", user.id, 5, 15 * 60))) {
    return { message: "Too many attempts. Wait a few minutes, then try again." };
  }

  try {
    await auth.api.changePassword({
      body: { ...parsed.data, revokeOtherSessions: true },
      headers: await headers(),
    });
  } catch (error) {
    const code = isAPIError(error) ? (error.body?.code as string | undefined) : undefined;
    if (code === "INVALID_PASSWORD") {
      return { fieldErrors: { currentPassword: ["Your current password is incorrect."] } };
    }
    if (code === "PASSWORD_COMPROMISED") {
      return {
        fieldErrors: { newPassword: ["This password has appeared in a data breach. Choose another."] },
      };
    }
    console.error("Password change failed:", code ?? error);
    return { message: "We couldn't change your password. Please try again." };
  }

  return { ok: true, message: "Password changed. Your other devices are signed out." };
}
