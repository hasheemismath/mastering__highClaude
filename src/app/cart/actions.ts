"use server";

import { z } from "zod";

import { getCartProducts } from "@/db/queries/products";
import { readCart, writeCart } from "@/lib/cart";

const slugSchema = z.string().min(1).max(200);
const changeSchema = z.enum(["1", "-1"]).transform(Number);

export type AddToCartResult = { ok: boolean; message: string };

export async function addToCart(
  _previous: AddToCartResult | null,
  formData: FormData,
): Promise<AddToCartResult> {
  const slug = slugSchema.safeParse(formData.get("slug"));
  const [product] = slug.success ? await getCartProducts([slug.data]) : [];
  if (!product) return { ok: false, message: "This product is no longer sold." };
  if (product.stock <= 0) return { ok: false, message: "This product is out of stock." };

  const cart = await readCart();
  const inCart = cart[product.slug] ?? 0;
  if (inCart >= product.stock) {
    return { ok: false, message: `You already have all ${product.stock} we have left.` };
  }

  await writeCart({ ...cart, [product.slug]: inCart + 1 });
  return { ok: true, message: "Added to your cart." };
}

/** Adds or takes away one, staying between 1 and the number in stock. */
export async function changeQuantity(formData: FormData) {
  const slug = slugSchema.parse(formData.get("slug"));
  const change = changeSchema.parse(formData.get("change"));

  const cart = await readCart();
  const [product] = await getCartProducts([slug]);
  if (!cart[slug] || !product || product.stock <= 0) return;

  const current = Math.min(cart[slug], product.stock);
  const quantity = Math.min(Math.max(current + change, 1), product.stock);
  await writeCart({ ...cart, [slug]: quantity });
}

export async function removeFromCart(formData: FormData) {
  const slug = slugSchema.parse(formData.get("slug"));
  const cart = await readCart();
  delete cart[slug];
  await writeCart(cart);
}
