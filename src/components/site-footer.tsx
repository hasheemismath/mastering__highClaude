import Link from "next/link";

import { navLinks } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="type-caption bg-surface text-muted">
      <div className="mx-auto max-w-nav px-gutter">
        <div className="flex flex-col gap-3 border-t border-line py-5 md:flex-row md:items-center md:justify-between">
          <p>Atlet Store. Sample photography from Unsplash.</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1.5 hover:text-ink hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
