import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { user } from "@/db/schema";

// Makes an existing, verified account an admin. Sign-up never creates admins.
// Run with `npm run auth:make-admin -- you@example.com`.

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("Give the account's email: npm run auth:make-admin -- you@example.com");
    process.exit(1);
  }

  const updated = await db
    .update(user)
    .set({ role: "admin" })
    .where(and(eq(user.email, email), eq(user.emailVerified, true)))
    .returning({ email: user.email });

  if (updated.length === 0) {
    console.error(`No verified account uses ${email}. Sign up and confirm the email first.`);
    process.exit(1);
  }

  console.log(`${email} is now an admin. They may need to sign in again.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
