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
    image: "/images/velvet-blush-polish.png",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrA63k178064tqfXqIKFVmb7DESbKNG03AiFmkjxzIvMIieo--RpNdTwqkL9Hy66fmrOMGqycmvfd6hpzmOsDbeKKkeBoE3rkMOrPwvspwrp5H0havIh7vk6-cEG_qx4dvg-g8bRk",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrAjrmZqhxAXo2TDseQ-1WlCN9ZHbnuQcMTQ-9ov7h0zYYkgI7Dao4tGK7UXIFX7V-nK2BpSU4BqOuzh4i8fDJSAoLFXtc_qsYm01RDF6-Qa42nnkUixdHYWGG3fJaQTP0lVPRDfZ",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrAXg3e-tmItW0epk9EvrY4Py812Iimz0hS2GacO9FyXlUIGk-lJBo3o-WJIW1fsDfdp7Wd8Y5T10mCPT3aq1fvsvQITPypMoNMuE8oTAHExEiusZndib270ZzHAwLkAeTx_sKg9S",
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
      "https://lh3.googleusercontent.com/aida/ALJJyrCraaQ0Mq3fkCBaJS3Q9Iy3HQj8fTrTiEzD6gc0cVziTrrrOihhkZvkV2pAgpTZcWsZQg12fRje5TvOjdrHIui4Vb1fPrCSU6kRlqmCgBAXNG7FP25BLBPBCjcKQpF9SO-7Pisfi",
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
