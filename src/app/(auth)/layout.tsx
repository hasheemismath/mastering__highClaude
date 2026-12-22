import type { ReactNode } from "react";

// Sign-in pages share one narrow card. This layout reads no session: pages and
// actions check that themselves.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-[70svh] bg-surface px-gutter pt-12 pb-16 lg:pt-20">
      <div className="mx-auto max-w-md rounded-card bg-canvas p-6 shadow-card md:p-10">
        {children}
      </div>
    </main>
  );
}
