import Image from "next/image";

import type { Collection } from "@/lib/homepage";

/** Full photo with the collection name set over a dark fade at the bottom. */
export function CollectionTile({ collection }: { collection: Collection }) {
  return (
    <article className="relative isolate flex aspect-4/5 items-end overflow-hidden bg-ink text-white md:aspect-3/4">
      <Image
        src={collection.image}
        alt={collection.alt}
        fill
        sizes="(min-width: 735px) 33vw, 100vw"
        placeholder="blur"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/15 via-45% to-transparent" />
      <div className="p-gutter lg:p-8">
        <h3 className="type-title">{collection.name}</h3>
        <p className="type-small lg:type-body mt-1">{collection.line}</p>
      </div>
    </article>
  );
}
