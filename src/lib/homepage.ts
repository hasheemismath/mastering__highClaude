import type { StaticImageData } from "next/image";

import collectionMen from "@/assets/photos/collection-men.jpg";
import collectionTraining from "@/assets/photos/collection-training.jpg";
import collectionWomen from "@/assets/photos/collection-women.jpg";

// Homepage content chosen by hand. Products are listed by slug and loaded from the database.

export const featuredSlug = "everyday-crew";

export const newArrivalSlugs = [
  "warm-up-hoodie",
  "contour-legging",
  "canvas-daypack",
  "linen-cap",
  "fitted-tee",
  "insulated-bottle",
];

export const essentialSlugs = ["everyday-tee", "contour-capri", "court-cap", "steel-bottle"];

/** Editorial tiles. These are not product categories. */
export type Collection = {
  slug: string;
  name: string;
  line: string;
  image: StaticImageData;
  alt: string;
};

export const collections: Collection[] = [
  { slug: "women", name: "Women", line: "Layers that move with you.", image: collectionWomen, alt: "Woman in a pale hoodie and black headscarf looking out over green hills" },
  { slug: "men", name: "Men", line: "Easy shapes, solid fabrics.", image: collectionMen, alt: "Man in a light grey zip hoodie at sunset" },
  { slug: "training", name: "Training", line: "Support where it counts.", image: collectionTraining, alt: "Woman in a rose sports bra and matching leggings" },
];
