import "server-only";

import { createHash, randomUUID } from "node:crypto";

import { sql } from "drizzle-orm";
import { headers } from "next/headers";

import { db } from "@/db";
import { rateLimit } from "@/db/schema";

// Better Auth limits requests to /api/auth, but not calls our Server Actions
// make through auth.api. This limits those. It shares Better Auth's rate_limit
// table, with keys starting "action:" so they never mix with its own.

/** The visitor's IP address, as set by Next.js or the hosting platform. */
export async function clientIp(): Promise<string> {
  const forwarded = (await headers()).get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

/**
 * Counts one attempt and returns false once there have been more than `max`
 * attempts in `windowSeconds`. `subject` (an IP, email or user id) is hashed,
 * so emails aren't stored in plain text.
 */
export async function allowAttempt(
  action: string,
  subject: string,
  max: number,
  windowSeconds: number,
): Promise<boolean> {
  const hashed = createHash("sha256").update(subject.trim().toLowerCase()).digest("hex");
  const key = `action:${action}:${hashed}`;
  const now = Date.now();
  const windowStart = now - windowSeconds * 1000;
  const expired = sql`${rateLimit.lastRequest} < ${windowStart}`;

  // One statement, so two requests at the same moment can't both slip through.
  // Here last_request holds the start of the current window.
  const [row] = await db
    .insert(rateLimit)
    .values({ id: randomUUID(), key, count: 1, lastRequest: now })
    .onConflictDoUpdate({
      target: rateLimit.key,
      set: {
        count: sql`case when ${expired} then 1 else ${rateLimit.count} + 1 end`,
        lastRequest: sql`case when ${expired} then ${now} else ${rateLimit.lastRequest} end`,
      },
    })
    .returning({ count: rateLimit.count });

  return row.count <= max;
}
