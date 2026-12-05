"use client";

import Link from "next/link";
import { useState } from "react";

type DesignCategory =
  | "French Nails"
  | "Bridal Nails"
  | "Minimal Nails"
  | "Gel Nails"
  | "Acrylic Nails"
  | "Creative Nail Art";

type NailDesign = {
  id: number;
  title: string;
  category: DesignCategory;
  priceLabel: string;
  description: string;
  image: string;
  imageAlt: string;
};

const categories = [
  "All Designs",
  "French Nails",
  "Bridal Nails",
  "Minimal Nails",
  "Gel Nails",
  "Acrylic Nails",
  "Creative Nail Art",
] as const;

type CategoryFilter = (typeof categories)[number];

// These are Stitch reference images. Replace them with the artist's real work
// before the website is published.
const nailDesigns: NailDesign[] = [
  {
    id: 1,
    title: "Sheer Micro-French",
    category: "French Nails",
    priceLabel: "Price on request",
    description:
      "Whisper-thin ivory smile line over a translucent rosy-nude builder base.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Sheer micro French almond nail design",
  },
  {
    id: 2,
    title: "Ivory Pearl Bridal",
    category: "Bridal Nails",
    priceLabel: "Price on request",
    description:
      "Soft glazed pearl finish with delicate hand-painted micro-florals.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Ivory pearl bridal nail design",
  },
  {
    id: 3,
    title: "Rose-Gold Line",
    category: "Minimal Nails",
    priceLabel: "Price on request",
    description:
      "Clean sheer-nude oval nails accented with a single metallic rose-gold thread.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Minimalist rose gold line oval nail design",
  },
  {
    id: 4,
    title: "Dusty Rose Gloss",
    category: "Gel Nails",
    priceLabel: "Price on request",
    description:
      "High-shine soft gel extensions in a universally flattering dusty blush tone.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Dusty rose gloss soft gel nail design",
  },
  {
    id: 5,
    title: "Blush Ombré",
    category: "Acrylic Nails",
    priceLabel: "Price on request",
    description:
      "Seamless baby-boomer fade from warm blush to milky ivory with subtle shimmer.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    imageAlt: "Blush ombre ballerina acrylic nail design",
  },
  {
    id: 6,
    title: "Rose-Gold Aura Swirl",
    category: "Creative Nail Art",
    priceLabel: "Price on request",
    description:
      "Hand-painted botanicals layered over a dreamy blush airbrush aura.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    imageAlt: "Rose gold aura swirl creative nail art design",
  },
];

export default function NailDesignsPage() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All Designs");

  const filteredDesigns =
    activeCategory === "All Designs"
      ? nailDesigns
      : nailDesigns.filter((design) => design.category === activeCategory);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10 md:py-16">
      {/* Page introduction */}
      <header className="mb-10 flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          The design collection
        </p>
        <h1 className="font-display text-4xl leading-tight text-foreground md:text-5xl">
          Nail Designs Gallery
        </h1>
        <p className="max-w-xl text-base leading-7 text-foreground/70 md:text-lg">
          Browse the nail design collection. Each look can be customized to
          your preferred nail length, shape, and shade.
        </p>
      </header>

      {/* Category filters */}
      <div
        aria-label="Filter nail designs by category"
        className="mb-10 flex flex-wrap items-center gap-2.5"
        role="group"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm transition-colors duration-200 ${
                isActive
                  ? "border-primary bg-primary text-white shadow-sm"
                  : "border-outline bg-white text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Design cards */}
      {filteredDesigns.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDesigns.map((design) => (
            <article
              key={design.id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-outline/70 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-low">
                {/* Remote Stitch reference image; replace with real portfolio photo later. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={design.image}
                  alt={design.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {design.category}
                  </span>
                  <span className="whitespace-nowrap text-sm font-medium text-foreground">
                    {design.priceLabel}
                  </span>
                </div>

                <h2 className="font-display text-2xl text-foreground">
                  {design.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-foreground/70">
                  {design.description}
                </p>

                <Link
                  href={{
                    pathname: "/contact",
                    query: { design: design.title },
                  }}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-container"
                >
                  Book This Design <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-surface-low p-8 text-center text-foreground/70">
          No designs found in this category yet.
        </p>
      )}

      <div className="mt-14 rounded-2xl bg-surface-low px-6 py-8 text-center md:px-10">
        <h2 className="font-display text-2xl text-foreground md:text-3xl">
          Have a design in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-foreground/70">
          Share your inspiration photo and preferred nail shape. We can discuss
          a custom design and its price before confirming your appointment.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
        >
          Ask About a Custom Design
        </Link>
      </div>
    </main>
  );
}
