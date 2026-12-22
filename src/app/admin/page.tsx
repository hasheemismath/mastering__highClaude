import { Suspense } from "react";

import { requireAdmin } from "@/lib/session";

// Locked to admins. The whole page, heading included, waits for the check, so
// nobody else sees anything. There's no page title for the same reason.
// Admin screens come later; each one must call requireAdmin() itself, and so
// must every admin Server Action.

export default function AdminPage() {
  return (
    <main className="px-page min-h-[70svh] bg-surface pt-12 pb-16 lg:pt-20">
      <Suspense fallback={null}>
        <AdminContents />
      </Suspense>
    </main>
  );
}

async function AdminContents() {
  const admin = await requireAdmin("/admin");

  return (
    <>
      <h1 className="type-display">Admin.</h1>
      <p className="type-lede mt-2 text-muted">
        Signed in as {admin.email}. Store management screens will live here.
      </p>
    </>
  );
}
