import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCart } from "@/components/add-to-cart";
import { ProductDetails } from "@/components/product-details";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { StockStatus } from "@/components/stock-status";
import { getProductBySlug, getProductSlugs, getRecommendations } from "@/db/queries/products";

// Finish the page before responding, so unknown products return a real 404 status.
export const ensureStatic = "navigation";

const imageSizes = "(min-width: 1069px) 50vw, 100vw";

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const recommendations = await getRecommendations(product.slug);

  return (
    <main className="grid grid-cols-[minmax(0,1fr)] gap-tile-gap">
      {/* Small screens read photo, information, close-up. Wide screens stack the
          photos on the left and keep the information in view on the right. */}
      <article className="grid gap-tile-gap bg-canvas lg:grid-cols-2">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={1600}
          height={2000}
          sizes={imageSizes}
          preload
          fetchPriority="high"
          className="aspect-4/5 w-full object-cover md:max-lg:aspect-square"
        />

        <div className="bg-surface lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="flex flex-col justify-center px-gutter py-12 md:px-16 lg:sticky lg:top-header lg:min-h-[calc(100svh-var(--spacing-header))] lg:px-20">
            <nav aria-label="Breadcrumb" className="type-small text-muted">
              <ol className="flex flex-wrap gap-x-2">
                <li>
                  <Link href="/" className="underline-offset-3 hover:text-ink hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>

            {product.label && (
              <p className="type-small mt-8 font-semibold text-accent">{product.label}</p>
            )}
            <h1 className={`type-display ${product.label ? "mt-1" : "mt-8"}`}>{product.name}</h1>
            <p className="type-lede mt-3 font-semibold">{product.price}</p>
            <p className="type-body mt-5 max-w-md">{product.description}</p>

            <div className="mt-6 mb-8">
              <StockStatus stock={product.stock} />
              {product.stock > 0 && (
                <div className="mt-5">
                  <AddToCart slug={product.slug} />
                </div>
              )}
            </div>
            <ProductDetails
              items={[{ term: "Category", detail: product.category }, ...product.details]}
            />
          </div>
        </div>

        <Image
          src={product.detailImage.src}
          alt={product.detailImage.alt}
          width={1600}
          height={2000}
          sizes={imageSizes}
          className="aspect-4/5 w-full object-cover md:max-lg:aspect-square"
        />
      </article>

      <section
        aria-labelledby="recommendations-heading"
        className="bg-surface pt-16 pb-16 lg:pt-20"
      >
        <SectionHeading
          id="recommendations-heading"
          title="You may also like."
          line="More to go with it."
        />
        <ProductGrid products={recommendations} />
      </section>
    </main>
  );
}
