import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin, haveIBeenPwned } from "better-auth/plugins";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { env } from "@/env";
import { sendEmail } from "@/lib/email";

const ONE_HOUR = 60 * 60;

export const DEFAULT_ROLE = "customer";

// Email and password sign-in, with verified emails, breached-password checks,
// rate limits and a customer/admin role. Pages and actions read the session
// through src/lib/session.ts, not from here.
export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg", schema }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 10,
    maxPasswordLength: 128,
    resetPasswordTokenExpiresIn: ONE_HOUR,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your Atlet password",
        text: `Choose a new password here (the link works once, for 1 hour):\n${url}\n\nIf you didn't ask for this, you can ignore this email.`,
      });
    },
    // Signing up with a registered email looks exactly like a new sign-up, so
    // nobody can find out who has an account. The owner gets this email instead.
    onExistingUserSignUp: async ({ user }) => {
      await sendEmail({
        to: user.email,
        subject: "You already have an Atlet account",
        text: `Someone tried to create an account with this email. If it was you, sign in or reset your password at ${env.BETTER_AUTH_URL}/forgot-password.`,
      });
    },
    // Must match the fields the admin plugin adds, or the fake reply would differ.
    customSyntheticUser: ({ coreFields, additionalFields, id }) => ({
      ...coreFields,
      role: DEFAULT_ROLE,
      banned: false,
      banReason: null,
      banExpires: null,
      ...additionalFields,
      id,
    }),
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: ONE_HOUR,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Confirm your email for Atlet",
        text: `Confirm your email to finish creating your account (the link works for 1 hour):\n${url}`,
      });
    },
  },

  // On in development too, so it can be tested. Stored in the database so the
  // limits hold when the site runs on more than one server.
  rateLimit: { enabled: true, storage: "database" },

  plugins: [
    haveIBeenPwned(),
    admin({ defaultRole: DEFAULT_ROLE, adminRoles: ["admin"] }),
    nextCookies(), // Must stay last.
  ],
});
