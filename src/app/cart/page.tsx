import type { Metadata } from "next";
import { Suspense } from "react";

import { ButtonLink } from "@/components/button-link";
import { CartItem } from "@/components/cart-item";
import { getCartProducts } from "@/db/queries/products";
import { readCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format-price";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <main className="px-page min-h-[70svh] bg-surface pt-12 pb-16 lg:pt-20">
      <h1 className="type-display">Your cart.</h1>
      <Suspense fallback={<p className="type-lede mt-2 text-muted">Loading your cart&hellip;</p>}>
        <CartContents />
      </Suspense>
    </main>
  );
}

async function CartContents() {
  const cart = await readCart();
  const products = await getCartProducts(Object.keys(cart));

  if (products.length === 0) {
    return (
      <>
        <p className="type-lede mt-2 text-muted">Nothing in here yet.</p>
        <div className="mt-6">
          <ButtonLink href="/#new">Shop new arrivals</ButtonLink>
        </div>
      </>
    );
  }

  // Stock may have dropped since a product was added, so never count more than is left.
  const items = products.map((product) => ({
    product,
    wanted: cart[product.slug],
    quantity: Math.min(cart[product.slug], product.stock),
  }));
  const count = items.reduce((total, { quantity }) => total + quantity, 0);
  const subtotal = items.reduce(
    (total, { product, quantity }) => total + product.priceCents * quantity,
    0,
  );

  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <ul className="divide-y divide-line rounded-card bg-canvas px-4 shadow-card md:px-6">
        {items.map((item) => (
          <li key={item.product.slug}>
            <CartItem {...item} />
          </li>
        ))}
      </ul>

      <section
        aria-labelledby="summary-heading"
        className="rounded-card bg-canvas p-6 shadow-card lg:sticky lg:top-[calc(var(--spacing-header)+1.25rem)]"
      >
        <h2 id="summary-heading" className="type-section">
          Summary
        </h2>
        <dl className="type-body mt-4 flex justify-between gap-4" aria-live="polite">
          <dt>
            Subtotal{" "}
            <span className="text-muted">
              ({count} {count === 1 ? "item" : "items"})
            </span>
          </dt>
          <dd className="font-semibold">{formatPrice(subtotal)}</dd>
        </dl>
      </section>
    </div>
  );
}
