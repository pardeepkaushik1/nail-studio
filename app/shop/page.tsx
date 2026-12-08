"use client";

import { useMemo, useState } from "react";
import { getWhatsAppUrl } from "@/data/business";
import Link from "next/link";
import {
  productCategories as categories,
  products,
  type FilterCategory,
} from "@/data/products";

function ShopPage() {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("All Products");

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All Products") return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <header className="mb-10 max-w-3xl md:mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Little essentials for your nail routine
          </p>
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            Boutique Nail Shop
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-foreground/70 md:text-base">
            Browse the sample collection of nail-care essentials and press-on
            designs. Product availability and pricing will be confirmed before
            an order is placed.
          </p>
        </header>

        <div className="mb-9 flex flex-wrap gap-2" aria-label="Filter products">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-sm transition ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-outline/70 bg-white text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <section
          aria-label="Shop products"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => {
            const whatsappUrl = getWhatsAppUrl(
              `Hello! I would like to enquire about ${product.name}. Please share its price and availability.`,
            );

            return (
              <article
                key={product.slug}
                className="grid h-full grid-cols-[40%_minmax(0,1fr)] grid-rows-[1fr_auto] overflow-hidden rounded-2xl border border-outline/60 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md md:grid-cols-1"
              >
                <Link
                  href={`/shop/${product.slug}`}
                  className="group relative row-span-2 block aspect-square overflow-hidden bg-surface-low p-2 md:row-span-1 md:aspect-[4/3] md:p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-[1.02] md:rounded-xl"
                  />
                </Link>

                <div className="flex min-w-0 flex-col justify-center px-3 py-3 md:px-6 md:py-5">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="group flex flex-1 flex-col"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-primary md:text-xs md:tracking-[0.18em]">
                      {product.category}
                    </span>

                    <h2 className="mt-2 font-display text-base leading-tight text-foreground group-hover:text-primary md:mt-3 md:text-2xl md:leading-8">
                      {product.name}
                    </h2>

                    <p className="mt-2 text-xs leading-5 text-foreground/70 md:mt-3 md:flex-1 md:text-sm md:leading-7">
                      {product.description}
                    </p>
                  </Link>
                </div>

                <div className="col-start-2 px-3 pb-3 md:col-start-1 md:px-6 md:pb-5">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full bg-primary px-2 py-1.5 text-[10px] font-medium text-white transition hover:bg-primary-container md:px-5 md:py-2.5 md:text-sm"
                    >
                      Enquire to Order
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-full bg-primary/70 px-2 py-1.5 text-[10px] font-medium text-white md:px-5 md:py-2.5 md:text-sm"
                    >
                      WhatsApp details pending
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {visibleProducts.length === 0 && (
          <p className="py-16 text-center text-sm text-foreground/60">
            No products found in this category yet.
          </p>
        )}

        <p className="mt-12 rounded-2xl bg-surface-low px-6 py-6 text-sm leading-7 text-foreground/70">
          <strong className="font-semibold text-foreground">
            Please note:
          </strong>{" "}
          These are sample products and reference images from the design mockup,
          not confirmed stock. Replace them with the studio&apos;s real
          products, photos, prices, and availability before publishing the shop.
        </p>
      </div>
    </main>
  );
}

export default ShopPage;
