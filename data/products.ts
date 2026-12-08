// Shared data for the shop, product detail pages, and nail-design gallery.
export type ProductCategory = "Nail Polish" | "Nail Care" | "Press-On Nails";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  priceLabel: string;
  features: string[];
  goodToKnow: string;
};



// These are sample products from the Stitch design, not confirmed inventory.
// Replace the names, photos, descriptions, and prices with the owner's real products.
export const products: Product[] = [
  {
    slug: "velvet-blush-polish",
    name: "Velvet Blush Polish",
    category: "Nail Polish",
    description:
      "A sheer blush-toned lacquer with a soft, glossy finish for an understated everyday look.",
    longDescription:
      "A soft blush shade designed to complement an everyday look. Ask the studio to confirm the available shade, bottle size, and current availability before ordering.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT62lasdEy7UcCy5geporoFdb3RaJeUVom7Ixgm-nQozw&s",
    imageAlt: "Velvet blush nail polish bottle",
    priceLabel: "Price on request",
    features: ["Sheer blush-inspired shade", "Glossy-look finish", "Everyday colour concept"],
    goodToKnow: "Shade and availability must be confirmed with the studio before an order is placed.",
  },
  {
    slug: "rose-cuticle-elixir",
    name: "Rose Cuticle Elixir",
    category: "Nail Care",
    description:
      "A cuticle-care oil concept with a botanical-inspired finish for your nail-care routine.",
    longDescription:
      "A botanical-inspired cuticle-care product concept for a simple at-home nail-care routine. Contact the studio for product ingredients, size, and availability.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn-Z5Zbw63zfi2ULitvHoBBoc31k_A6NRsKEZ6BKPUDg&s",
    imageAlt: "Rose cuticle elixir dropper bottle",
    priceLabel: "Price on request",
    features: ["Cuticle-care product concept", "Botanical-inspired presentation", "For an at-home care routine"],
    goodToKnow: "Check the ingredient list and suitability with the seller before use.",
  },
  {
    slug: "blush-french-press-ons",
    name: "Blush French Press-Ons",
    category: "Press-On Nails",
    description:
      "A reusable press-on nail set concept with a soft blush base and French-inspired tips.",
    longDescription:
      "A soft blush base paired with a French-inspired tip. Confirm available nail shapes, sizing, set contents, and application instructions with the studio before ordering.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW2PC0BgIJvit1Ya_vwC8Xz2qpYW0NqIo2f7XUa77p2g&s",
    imageAlt: "Blush French press-on nail set",
    priceLabel: "Price on request",
    features: ["Blush base with French-inspired tips", "Reusable set concept", "Shape and sizing to be confirmed"],
    goodToKnow: "Sizing and the exact set contents should be confirmed before purchase.",
  },
  {
    slug: "atelier-care-kit",
    name: "Atelier Care Kit",
    category: "Nail Care",
    description:
      "A curated nail-care kit concept for keeping natural nails neat between appointments.",
    longDescription:
      "A curated kit concept for maintaining a neat nail-care routine between studio visits. Ask the studio which tools and products are included in the actual kit.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGwS2dsjr4EmHX9Nf9fEIVFtR1xvS3RFF2s2wTKJBEVQ&s=10",
    imageAlt: "Atelier nail care kit",
    priceLabel: "Price on request",
    features: ["Nail-care kit concept", "Designed for between-visit care", "Contents to be confirmed"],
    goodToKnow: "The final kit contents and availability may vary; confirm these with the studio.",
  },
  {
    slug: "bridal-pearl-press-ons",
    name: "Bridal Pearl Press-Ons",
    category: "Press-On Nails",
    description:
      "An occasion-inspired press-on set concept with a pearl-like sheen and delicate detailing.",
    longDescription:
      "An occasion-inspired press-on design concept with a soft pearl-like look. Contact the studio to confirm sizing, customisation options, and availability.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-mDFcjdFR2S7xDo5fnu81IAwiWdDMG89JP-W1d7qs3A&s=10",
    imageAlt: "Bridal pearl press-on nail set",
    priceLabel: "Price on request",
    features: ["Pearl-inspired finish", "Delicate occasion styling", "Custom sizing to be confirmed"],
    goodToKnow: "Lead time, sizing, and customisation should be confirmed before ordering.",
  },
];



export const productCategories = [
  "All Products",
  "Nail Polish",
  "Nail Care",
  "Press-On Nails",
] as const;

export type FilterCategory = (typeof productCategories)[number];

export type NailDesignCategory =
  | "French Nails"
  | "Bridal Nails"
  | "Minimal Nails"
  | "Gel Nails"
  | "Acrylic Nails"
  | "Creative Nail Art";

export type NailDesign = {
  id: number;
  title: string;
  category: NailDesignCategory;
  image: string;
  imageAlt: string;
};

export const nailDesignCategories = [
  "All Designs",
  "French Nails",
  "Bridal Nails",
  "Minimal Nails",
  "Gel Nails",
  "Acrylic Nails",
  "Creative Nail Art",
] as const;

export type NailDesignFilterCategory =
  (typeof nailDesignCategories)[number];



// These are Stitch reference images. Replace them with the artist's real work
// before the website is published.
export const nailDesigns: NailDesign[] = [
  {
    id: 1,
    title: "Sheer Micro-French",
    category: "French Nails",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Sheer micro French almond nail design",
  },
  {
    id: 2,
    title: "Ivory Pearl Bridal",
    category: "Bridal Nails",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Ivory pearl bridal nail design",
  },
  {
    id: 3,
    title: "Rose-Gold Line",
    category: "Minimal Nails",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Minimalist rose gold line oval nail design",
  },
  {
    id: 4,
    title: "Dusty Rose Gloss",
    category: "Gel Nails",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Dusty rose gloss soft gel nail design",
  },
  {
    id: 5,
    title: "Blush Ombré",
    category: "Acrylic Nails",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Blush ombre ballerina acrylic nail design",
  },
  {
    id: 6,
    title: "Rose-Gold Aura Swirl",
    category: "Creative Nail Art",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Rose gold aura swirl creative nail art design",
  },
];
