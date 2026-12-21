import type { Product } from "@/db/queries/products";

import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="px-page mt-7 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} sizes="(min-width: 1069px) 285px, 50vw" />
        </li>
      ))}
    </ul>
  );
}
