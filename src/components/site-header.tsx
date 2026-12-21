"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { navLinks } from "@/lib/navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 h-header ${
        open ? "bg-canvas nav:bg-canvas/80" : "bg-canvas/80"
      } nav:backdrop-blur-xl nav:backdrop-saturate-150 ${open ? "" : "backdrop-blur-xl backdrop-saturate-150"}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        // Close when keyboard focus moves on to the page behind the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="mx-auto flex h-full max-w-nav items-center justify-between px-gutter">
        <Link href="/" onClick={close} className="type-body font-semibold">
          Atlet
        </Link>

        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="type-caption flex h-header items-center text-ink/80 transition-colors hover:text-ink motion-reduce:transition-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 flex size-11 items-center justify-center nav:hidden"
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            aria-hidden="true"
            className="size-[1.125rem]"
          >
            <path d={open ? "M3.5 3.5l11 11M14.5 3.5l-11 11" : "M2 6h14M2 12h14"} />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--spacing-header))] overflow-y-auto overscroll-contain bg-canvas px-10 pt-6 nav:hidden"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={close} className="type-title block py-2">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
