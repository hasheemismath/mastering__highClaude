import { and, asc, desc, eq, gt, inArray, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag, io } from "next/cache";

import { db } from "@/db";
import { categories, products, stock } from "@/db/schema";
import { formatPrice } from "@/lib/format-price";

// Cached for display only, except the cart. Anything that sells stock must read it uncached.
// The product page needs cached reads, and "minutes" is the shortest preset it accepts.

function selectProducts() {
  return db
    .select({
      slug: products.slug,
      name: products.name,
      category: categories.name,
      priceCents: products.priceCents,
      label: products.label,
      stock: sql<number>`coalesce(${stock.quantity}, 0)`,
      description: products.description,
      details: products.details,
      image: { src: products.imagePath, alt: products.imageAlt },
      detailImage: { src: products.detailImagePath, alt: products.detailImageAlt },
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(stock, eq(stock.productId, products.id))
    .$dynamic();
}

type ProductRow = Awaited<ReturnType<typeof selectProducts>>[number];

function toProduct({ priceCents, ...row }: ProductRow) {
  return { ...row, price: formatPrice(priceCents) };
}

/** A product as the storefront shows it. */
export type Product = ReturnType<typeof toProduct>;

export async function getProductSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const rows = await db.select({ slug: products.slug }).from(products).orderBy(asc(products.id));
  return rows.map(({ slug }) => slug);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const [row] = await selectProducts().where(eq(products.slug, slug));
  return row ? toProduct(row) : null;
}

/** Products in the order given. Slugs that don't exist are skipped. */
export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const rows = await selectProducts().where(inArray(products.slug, slugs));
  return rows.map(toProduct).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));
}

/** Live prices and stock for the cart, in the order given. Never cached. */
export async function getCartProducts(slugs: string[]) {
  if (slugs.length === 0) return [];
  // Opening a database connection uses random values, which Next.js rejects
  // while prerendering. This waits for a real request first.
  await io();
  const rows = await selectProducts().where(inArray(products.slug, slugs));
  return rows
    .map((row) => ({ ...toProduct(row), priceCents: row.priceCents }))
    .sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));
}

export type CartProduct = Awaited<ReturnType<typeof getCartProducts>>[number];

/** In-stock products to show beside this one: same category first, then the rest. */
export async function getRecommendations(slug: string, limit = 4): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const [current] = await db
    .select({ categoryId: products.categoryId })
    .from(products)
    .where(eq(products.slug, slug));
  if (!current) return [];

  const rows = await selectProducts()
    .where(and(ne(products.slug, slug), gt(stock.quantity, 0)))
    .orderBy(desc(eq(products.categoryId, current.categoryId)), asc(products.id))
    .limit(limit);
  return rows.map(toProduct);
}
