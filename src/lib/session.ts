import "server-only";

import { io } from "next/cache";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";

import { auth, DEFAULT_ROLE } from "@/lib/auth";

// The Data Access Layer for sign-in. Pages, Server Actions and future order
// code ask "who is this?" and "may they do this?" only through these functions.
// Never call them inside `use cache`: a cached result is shared by every visitor.

/** Only what pages need. Never the session token, IP address or password data. */
export type CurrentUser = { id: string; name: string; email: string; role: string };

/** The signed-in user, or null. Reads the session once per request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Use the cookie store, not the raw Cookie header: after a Server Action
  // replaces the session (such as a password change), the page is re-rendered
  // in the same request, and only the store has the new session cookie.
  const requestHeaders = new Headers(await headers());
  requestHeaders.set("cookie", (await cookies()).toString());
  // Looking up the session uses random values, which Next.js rejects while
  // prerendering. This waits for a real request first.
  await io();
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) return null;

  const { id, name, email, role } = session.user;
  return { id, name, email, role: role ?? DEFAULT_ROLE };
});

/** The signed-in user. Sends signed-out visitors to sign in, then back to `returnTo`. */
export async function requireUser(returnTo: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/** An admin. Everyone else sees "not found", so admin pages aren't revealed. */
export async function requireAdmin(returnTo: string): Promise<CurrentUser> {
  const user = await requireUser(returnTo);
  if (user.role !== "admin") notFound();
  return user;
}
