import { inArray } from "drizzle-orm";

import { db } from "@/db";
import { categories, products, stock } from "@/db/schema";

// Sample catalog. Run with `npm run db:seed`. Rows that already exist are left
// alone, so running it again never overwrites edited prices or stock.

const sampleCategories = [
  { slug: "women", name: "Women" },
  { slug: "men", name: "Men" },
  { slug: "unisex", name: "Unisex" },
  { slug: "accessories", name: "Accessories" },
];

type SampleProduct = Omit<typeof products.$inferInsert, "categoryId"> & {
  /** Category slug. */
  category: string;
  quantity: number;
};

// Recommendations follow this order.
const sampleProducts: SampleProduct[] = [
  {
    slug: "everyday-crew",
    name: "The Everyday Crew",
    category: "unisex",
    priceCents: 8800,
    quantity: 24,
    description: "One sweatshirt, done properly. Soft inside, structured outside, better with every wear.",
    details: [
      { term: "Color", detail: "Oat" },
      { term: "Fabric", detail: "Heavyweight brushed cotton" },
      { term: "Fit", detail: "Relaxed, with a dropped shoulder" },
    ],
    imagePath: "/products/crew-worn.jpg",
    imageAlt: "Person pulling an oat-coloured crew-neck sweatshirt over their head",
    detailImagePath: "/products/crew-fabric.jpg",
    detailImageAlt: "Close view of the oat cotton fabric and ribbed cuff",
  },
  {
    slug: "warm-up-hoodie",
    name: "Warm-Up Hoodie",
    category: "men",
    priceCents: 9800,
    label: "New",
    quantity: 18,
    description: "A roomy hoodie for the walk there and the walk back. The hood holds its shape and the pocket holds everything else.",
    details: [
      { term: "Color", detail: "Blush" },
      { term: "Fabric", detail: "Brushed cotton fleece" },
      { term: "Fit", detail: "Relaxed" },
    ],
    imagePath: "/products/hoodie.jpg",
    imageAlt: "Man in a plain blush hoodie leaning against a concrete pillar",
    detailImagePath: "/products/hoodie-detail.jpg",
    detailImageAlt: "Close view of the hoodie's drawcord and front pocket",
  },
  {
    slug: "contour-legging",
    name: "Contour Legging",
    category: "women",
    priceCents: 8400,
    label: "New",
    quantity: 32,
    description: "Full length, high waist, nothing extra. Made to stay put from the first stretch to the last.",
    details: [
      { term: "Color", detail: "Black" },
      { term: "Fabric", detail: "Four-way stretch knit" },
      { term: "Fit", detail: "Close, high waist" },
    ],
    imagePath: "/products/legging.jpg",
    imageAlt: "Full-length black leggings seen from behind",
    detailImagePath: "/products/legging-detail.jpg",
    detailImageAlt: "Close view of the legging's lower leg",
  },
  {
    slug: "canvas-daypack",
    name: "Canvas Daypack",
    category: "accessories",
    priceCents: 12000,
    quantity: 3,
    description: "A slim pack for full days. It opens wide, sits flat and wears in rather than out.",
    details: [
      { term: "Color", detail: "Rust" },
      { term: "Fabric", detail: "Cotton canvas" },
      { term: "Carry", detail: "Padded straps and two top handles" },
    ],
    imagePath: "/products/backpack.jpg",
    imageAlt: "Woman wearing a rust-coloured backpack",
    detailImagePath: "/products/backpack-detail.jpg",
    detailImageAlt: "Close view of the backpack's handles and zip pocket",
  },
  {
    slug: "linen-cap",
    name: "Linen Cap",
    category: "accessories",
    priceCents: 3800,
    label: "New",
    quantity: 41,
    description: "A light, breathable cap with a soft crown and a brim that keeps its curve.",
    details: [
      { term: "Color", detail: "Natural" },
      { term: "Fabric", detail: "Woven linen" },
      { term: "Fit", detail: "Adjustable" },
    ],
    imagePath: "/products/linen-cap.jpg",
    imageAlt: "Natural linen baseball cap on a dark background",
    detailImagePath: "/products/linen-cap-detail.jpg",
    detailImageAlt: "Close view of the cap's linen weave",
  },
  {
    slug: "fitted-tee",
    name: "Fitted Training Tee",
    category: "men",
    priceCents: 4200,
    quantity: 27,
    description: "Cut close through the shoulders and easy at the waist, so it moves when you do.",
    details: [
      { term: "Color", detail: "Black" },
      { term: "Fabric", detail: "Cotton with a little stretch" },
      { term: "Fit", detail: "Fitted" },
    ],
    imagePath: "/products/tee-black.jpg",
    imageAlt: "Man in a fitted black T-shirt",
    detailImagePath: "/products/tee-black-detail.jpg",
    detailImageAlt: "Close view of the T-shirt's crew neck and shoulders",
  },
  {
    slug: "insulated-bottle",
    name: "Insulated Bottle",
    category: "accessories",
    priceCents: 3400,
    quantity: 56,
    description: "Double walls, a screw cap and a matte finish that is easy to grip.",
    details: [
      { term: "Color", detail: "Forest" },
      { term: "Material", detail: "Stainless steel" },
      { term: "Capacity", detail: "500 ml" },
    ],
    imagePath: "/products/bottle.jpg",
    imageAlt: "Matte green insulated bottle",
    detailImagePath: "/products/bottle-detail.jpg",
    detailImageAlt: "Close view of the bottle's cap and matte finish",
  },
  {
    slug: "everyday-tee",
    name: "Everyday Tee",
    category: "unisex",
    priceCents: 3600,
    quantity: 64,
    description: "The one you reach for first. Soft, simple and easy to layer.",
    details: [
      { term: "Color", detail: "White" },
      { term: "Fabric", detail: "Midweight cotton jersey" },
      { term: "Fit", detail: "Regular, with a V-neck" },
    ],
    imagePath: "/products/tee-white.jpg",
    imageAlt: "White T-shirt laid flat beside white shoes",
    detailImagePath: "/products/tee-white-detail.jpg",
    detailImageAlt: "Close view of the T-shirt's V-neck",
  },
  {
    slug: "contour-capri",
    name: "Contour Capri",
    category: "women",
    priceCents: 6800,
    quantity: 4,
    description: "The Contour Legging, cropped below the knee for warmer days.",
    details: [
      { term: "Color", detail: "Black" },
      { term: "Fabric", detail: "Four-way stretch knit" },
      { term: "Fit", detail: "Close, high waist" },
    ],
    imagePath: "/products/capri.jpg",
    imageAlt: "Black capri leggings worn with white trainers",
    detailImagePath: "/products/capri-detail.jpg",
    detailImageAlt: "Close view of the capri's hem below the knee",
  },
  {
    slug: "court-cap",
    name: "Court Cap",
    category: "accessories",
    priceCents: 3200,
    quantity: 22,
    description: "A structured cap with a flat brim and a clean front.",
    details: [
      { term: "Color", detail: "White" },
      { term: "Fabric", detail: "Cotton twill" },
      { term: "Fit", detail: "Adjustable" },
    ],
    imagePath: "/products/cap-white.jpg",
    imageAlt: "White structured cap on a grey background",
    detailImagePath: "/products/cap-white-detail.jpg",
    detailImageAlt: "Close view of the cap's front panel and brim",
  },
  {
    slug: "steel-bottle",
    name: "Steel Bottle",
    category: "accessories",
    priceCents: 2800,
    quantity: 0,
    description: "A light, single-wall bottle with a looped cap that clips to anything.",
    details: [
      { term: "Color", detail: "Brushed steel" },
      { term: "Material", detail: "Stainless steel" },
      { term: "Capacity", detail: "750 ml" },
    ],
    imagePath: "/products/bottle-steel.jpg",
    imageAlt: "Brushed steel bottle on a blue-grey background",
    detailImagePath: "/products/bottle-steel-detail.jpg",
    detailImageAlt: "Close view of the bottle's looped cap",
  },
];

async function seed() {
  await db.transaction(async (tx) => {
    await tx.insert(categories).values(sampleCategories).onConflictDoNothing();
    const categoryRows = await tx.select().from(categories);
    const categoryIds = new Map(categoryRows.map(({ slug, id }) => [slug, id]));

    const newProducts = await tx
      .insert(products)
      .values(
        sampleProducts.map(({ category, ...product }) => {
          const categoryId = categoryIds.get(category);
          if (!categoryId) throw new Error(`Unknown category: ${category}`);
          return { ...product, categoryId };
        }),
      )
      .onConflictDoNothing()
      .returning({ slug: products.slug });

    const productRows = await tx
      .select({ id: products.id, slug: products.slug })
      .from(products)
      .where(inArray(products.slug, sampleProducts.map(({ slug }) => slug)));
    const quantities = new Map(sampleProducts.map(({ slug, quantity }) => [slug, quantity]));

    await tx
      .insert(stock)
      .values(productRows.map(({ id, slug }) => ({ productId: id, quantity: quantities.get(slug) })))
      .onConflictDoNothing();

    console.log(`Added ${newProducts.length} of ${sampleProducts.length} sample products.`);
  });
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$client.end());
