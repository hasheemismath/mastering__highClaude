"use client";

import Link from "next/link";
import { useActionState } from "react";

import { addToCart } from "@/app/cart/actions";

import { buttonClass } from "./button-link";

export function AddToCart({ slug }: { slug: string }) {
  const [result, action, pending] = useActionState(addToCart, null);

  return (
    <form
      action={action}
      // A double click should add one, not two.
      onSubmit={(event) => pending && event.preventDefault()}
      className="flex flex-wrap items-center gap-x-4 gap-y-3"
    >
      <input type="hidden" name="slug" value={slug} />
      <button aria-disabled={pending} className={buttonClass("primary")}>
        {pending ? "Adding\u2026" : "Add to cart"}
      </button>
      <p role="status" className="type-small">
        {result && !pending && (
          <>
            {result.message}{" "}
            <Link href="/cart" className="font-semibold text-accent underline-offset-3 hover:underline">
              View cart
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
