import Image from "next/image";

import editorialRun from "@/assets/photos/editorial-run.jpg";
import heroFleece from "@/assets/photos/hero-fleece.jpg";
import { ButtonLink } from "@/components/button-link";
import { CollectionTile } from "@/components/collection-tile";
import { ProductCard } from "@/components/product-card";
import { ProductDetails } from "@/components/product-details";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { getProductBySlug, getProductsBySlugs } from "@/db/queries/products";
import { collections, essentialSlugs, featuredSlug, newArrivalSlugs } from "@/lib/homepage";

export default async function Home() {
  const [newArrivals, featuredProduct, essentials] = await Promise.all([
    getProductsBySlugs(newArrivalSlugs),
    getProductBySlug(featuredSlug),
    getProductsBySlugs(essentialSlugs),
  ]);

  return (
    <main className="grid grid-cols-[minmax(0,1fr)] gap-tile-gap">
      <section
        aria-labelledby="hero-heading"
        className="on-dark relative isolate flex min-h-[min(44rem,calc(100svh-var(--spacing-header)))] items-end lg:items-center bg-ink text-white"
      >
        <Image
          src={heroFleece}
          alt="Woman in a grey and orange fleece looking out across a field"
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          placeholder="blur"
          className="-z-20 object-cover object-[42%_50%]"
        />
        {/* The subject faces the open field, so wide screens put the copy there. */}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/60 via-40% to-transparent to-75% lg:bg-linear-to-l lg:from-black/70 lg:via-black/45 lg:to-65%" />
        <div className="px-page w-full pb-12 lg:pb-0 lg:pl-[62%]">
          <h1 id="hero-heading" className="type-display">
            Made for the long way round.
          </h1>
          <p className="type-lede mt-2 max-w-md">
            Warm layers and easy shapes for training, travel and everything between.
          </p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            <ButtonLink href="/#new">Shop new arrivals</ButtonLink>
            <ButtonLink href="/#collections" variant="onImage">
              See collections
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="new" aria-labelledby="new-heading" className="bg-surface pt-16 pb-12 lg:pt-20">
        <SectionHeading id="new-heading" title="New arrivals." line="Fresh for the season." />
        <ul
          tabIndex={0}
          aria-labelledby="new-heading"
          className="px-page mt-2 flex snap-x gap-3 overflow-x-auto py-5 [scrollbar-width:thin] md:gap-5"
        >
          {newArrivals.map((product) => (
            <li key={product.slug} className="w-60 shrink-0 snap-start lg:w-78">
              <ProductCard product={product} sizes="(min-width: 1069px) 312px, 240px" />
            </li>
          ))}
        </ul>
      </section>

      <section id="collections" aria-labelledby="collections-heading" className="pt-16 lg:pt-20">
        <SectionHeading
          id="collections-heading"
          title="Collections."
          line="Find your starting point."
        />
        <ul className="mt-7 grid gap-tile-gap md:grid-cols-3 md:px-tile-gap">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <CollectionTile collection={collection} />
            </li>
          ))}
        </ul>
      </section>

      {featuredProduct && (
        <section id="crew" aria-labelledby="crew-heading" className="bg-surface">
          <div className="grid lg:grid-cols-2">
            <Image
              src={featuredProduct.image.src}
              alt={featuredProduct.image.alt}
              width={1600}
              height={2000}
              sizes="(min-width: 1069px) 50vw, 100vw"
              className="aspect-square h-full w-full object-cover md:max-lg:aspect-3/2"
            />
            <div className="flex flex-col justify-center px-gutter py-14 md:px-16 lg:px-20">
              <p className="type-small font-semibold text-accent">In focus</p>
              <h2 id="crew-heading" className="type-display mt-2">
                {featuredProduct.name}.
              </h2>
              <p className="type-lede mt-3 max-w-md">
                {featuredProduct.description}
              </p>
              <div className="mt-8 grid gap-8 md:grid-cols-[10rem_1fr] md:items-center">
                <Image
                  src={featuredProduct.detailImage.src}
                  alt={featuredProduct.detailImage.alt}
                  width={1600}
                  height={2000}
                  sizes="(min-width: 735px) 160px, 100vw"
                  className="aspect-3/2 w-full rounded-card object-cover md:aspect-4/5"
                />
                <ProductDetails
                  items={[...featuredProduct.details, { term: "Price", detail: featuredProduct.price }]}
                />
              </div>
              <div className="mt-8">
                <ButtonLink href={`/products/${featuredProduct.slug}`}>View details</ButtonLink>
              </div>
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby="editorial-heading"
        className="on-dark relative isolate flex min-h-[32rem] items-center bg-ink text-white lg:min-h-[43rem]"
      >
        <Image
          src={editorialRun}
          alt="Person leaping down a grassy hillside in low evening light"
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-20 object-cover object-[52%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 to-black/10 md:bg-linear-to-r" />
        <div className="px-page w-full self-end pb-12 md:self-center md:pb-0">
          <h2 id="editorial-heading" className="type-display max-w-md">
            Go before you&rsquo;re ready.
          </h2>
          <p className="type-lede mt-2 max-w-xs">The rest you can figure out on the way down.</p>
          <div className="mt-6">
            <ButtonLink href="/#essentials" variant="onImage">
              Pack the essentials
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        id="essentials"
        aria-labelledby="essentials-heading"
        className="bg-surface pt-16 pb-16 lg:pt-20"
      >
        <SectionHeading id="essentials-heading" title="Essentials." line="The pieces you reach for." />
        <ProductGrid products={essentials} />
      </section>
    </main>
  );
}
