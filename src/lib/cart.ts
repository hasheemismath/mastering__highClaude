import { cookies } from "next/headers";
import { z } from "zod";

// The cart is a cookie of product slugs and quantities. Prices and stock are
// never stored in it: they are read from the database each time.

const CART_COOKIE = "cart";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

const cartSchema = z.record(z.string(), z.number().int().positive());

/** Quantity by product slug, in the order the products were added. */
export type Cart = z.infer<typeof cartSchema>;

/** Returns an empty cart if the cookie is missing or has been tampered with. */
export async function readCart(): Promise<Cart> {
  const value = (await cookies()).get(CART_COOKIE)?.value;
  if (!value) return {};
  try {
    return cartSchema.parse(JSON.parse(value));
  } catch {
    return {};
  }
}

/** Only works in Server Functions and Route Handlers. */
export async function writeCart(cart: Cart) {
  (await cookies()).set(CART_COOKIE, JSON.stringify(cart), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: THIRTY_DAYS,
  });
}
