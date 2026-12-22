import Image from "next/image";
import Link from "next/link";

import { changeQuantity, removeFromCart } from "@/app/cart/actions";
import type { CartProduct } from "@/db/queries/products";
import { formatPrice } from "@/lib/format-price";

type CartItemProps = {
  product: CartProduct;
  /** Quantity the shopper asked for. */
  wanted: number;
  /** Quantity that can be bought: `wanted`, or less if stock has run low. */
  quantity: number;
};

export function CartItem({ product, wanted, quantity }: CartItemProps) {
  const { slug, name, stock } = product;

  return (
    <article className="flex gap-4 py-4 md:gap-6 md:py-6">
      <Image
        src={product.image.src}
        alt={product.image.alt}
        width={1600}
        height={2000}
        sizes="(min-width: 735px) 128px, 96px"
        className="aspect-4/5 w-24 shrink-0 self-start rounded-xl object-cover md:w-32"
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap justify-between gap-x-4">
          <h2 className="type-body font-semibold">
            <Link href={`/products/${slug}`} className="underline-offset-3 hover:underline">
              {name}
            </Link>
          </h2>
          {quantity > 0 && (
            <p className="type-body font-semibold">{formatPrice(product.priceCents * quantity)}</p>
          )}
        </div>
        <p className="type-small mt-0.5 text-muted">
          {product.category} &middot; {product.price}
          {quantity > 1 && " each"}
        </p>
        {quantity < wanted && (
          <p className="type-small mt-2 font-semibold text-accent">
            {quantity === 0
              ? "Out of stock. Not included in your subtotal."
              : `Only ${stock} left, so we lowered your quantity.`}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-3">
          {quantity > 0 && (
            <form
              action={changeQuantity}
              className="type-small -ml-3 flex items-center md:type-body"
            >
              <input type="hidden" name="slug" value={slug} />
              <button
                name="change"
                value="-1"
                disabled={quantity <= 1}
                aria-label={`Remove one ${name}`}
                className="size-11 rounded-full hover:bg-surface disabled:text-line disabled:hover:bg-transparent"
              >
                &minus;
              </button>
              <span className="min-w-6 text-center tabular-nums">
                <span className="sr-only">Quantity: </span>
                {quantity}
              </span>
              <button
                name="change"
                value="1"
                disabled={quantity >= stock}
                aria-label={`Add one ${name}`}
                className="size-11 rounded-full hover:bg-surface disabled:text-line disabled:hover:bg-transparent"
              >
                +
              </button>
            </form>
          )}
          <form action={removeFromCart}>
            <input type="hidden" name="slug" value={slug} />
            <button
              aria-label={`Remove ${name} from cart`}
              className="type-small min-h-11 text-muted underline-offset-3 hover:text-ink hover:underline"
            >
              Remove
            </button>
          </form>
        </div>
      </div>
    </article>
  );
}
