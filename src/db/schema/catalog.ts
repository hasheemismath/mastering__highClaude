import { relations, sql } from "drizzle-orm";
import { check, boolean, index, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export type ProductDetail = { term: string; detail: string };

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
});

export const products = pgTable(
  "products",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    /** US cents, so $88 is 8800. */
    priceCents: integer("price_cents").notNull(),
    label: text("label"),
    weightGrams: integer("weight_grams"),
    isActive: boolean("is_active").default(true).notNull(),
    details: jsonb("details").$type<ProductDetail[]>().default([]).notNull(),
    /** Image paths are served from public/, for example /products/hoodie.jpg. */
    imagePath: text("image_path").notNull(),
    imageAlt: text("image_alt").notNull(),
    detailImagePath: text("detail_image_path").notNull(),
    detailImageAlt: text("detail_image_alt").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("products_category_id_idx").on(table.categoryId),
    check("products_price_cents_check", sql`${table.priceCents} >= 0`),
  ],
);

/** One row per product. A product without a row counts as out of stock. */
export const stock = pgTable(
  "stock",
  {
    productId: integer("product_id")
      .primaryKey()
      .references(() => products.id, { onDelete: "cascade" }),
    quantity: integer("quantity").default(0).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [check("stock_quantity_check", sql`${table.quantity} >= 0`)],
);

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  stock: one(stock),
}));

export const stockRelations = relations(stock, ({ one }) => ({
  product: one(products, {
    fields: [stock.productId],
    references: [products.id],
  }),
}));
