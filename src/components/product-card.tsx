import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/db/queries/products";

type ProductCardProps = {
  product: Product;
  /** Rendered image width, passed to next/image. */
  sizes: string;
};

/**
 * Photo first, then name, category and price. Fills the width it is given.
 * The name is the link and its hit area covers the whole card.
 */
export function ProductCard({ product, sizes }: ProductCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-canvas shadow-card has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
      <div className="overflow-hidden">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={1600}
          height={2000}
          sizes={sizes}
          className="aspect-4/5 w-full object-cover duration-300 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-103"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 md:p-6">
        {product.label && (
          <p className="type-caption mb-1 font-semibold text-accent">{product.label}</p>
        )}
        <h3 className="type-small md:type-body font-semibold">
          <Link
            href={`/products/${product.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        <p className="type-caption md:type-small mt-0.5 text-muted">{product.category}</p>
        <p className="type-small mt-auto flex flex-wrap justify-between gap-x-3 pt-4">
          {product.price}
          {product.stock <= 0 && <span className="text-muted">Out of stock</span>}
        </p>
      </div>
    </article>
  );
}
