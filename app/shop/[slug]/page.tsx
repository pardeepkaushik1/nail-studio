import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWhatsAppUrl } from "@/data/business";
import { products } from "@/data/products";
generateStaticParams();
import type { Metadata } from "next";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Nail Studio",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | Nail Studio`,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  const whatsappUrl = getWhatsAppUrl(
    `Hello! I am interested in ${product.name}. Please share its current price, availability, and ordering details.`,
  );

  const relatedProducts = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-primary transition hover:underline"
        >
          <span aria-hidden="true">←</span> Back to Boutique Shop
        </Link>

        <section className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-2xl bg-surface-low p-4 md:p-6">
            <div className="aspect-square overflow-hidden rounded-xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              {product.category}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-lg font-medium text-primary">
              {product.priceLabel}
            </p>
            <p className="mt-6 text-sm leading-8 text-foreground/70 md:text-base">
              {product.longDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-white transition hover:bg-primary-container"
                >
                  Enquire to Order on WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Add the studio WhatsApp number in data/business.ts"
                  className="cursor-not-allowed rounded-full bg-primary/70 px-7 py-3.5 text-sm font-medium text-white"
                >
                  WhatsApp details pending
                </button>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-primary px-7 py-3.5 text-sm font-medium text-primary transition hover:bg-primary/5"
              >
                Ask a Question
              </Link>
            </div>

            <div className="mt-10 border-t border-outline/60 pt-7">
              <h2 className="font-display text-2xl">Product Details</h2>
              <ul className="mt-4 space-y-3">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm leading-6 text-foreground/75"
                  >
                    <span className="text-primary" aria-hidden="true">
                      ✦
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-surface-low px-5 py-4 text-sm leading-7 text-foreground/70">
                <strong className="font-semibold text-foreground">
                  Good to know:{" "}
                </strong>
                {product.goodToKnow}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20 border-t border-outline/60 pt-12">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Discover more
              </p>
              <h2 className="mt-2 font-display text-3xl text-foreground">
                You may also like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all products
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/shop/${item.slug}`}
                className="group flex overflow-hidden rounded-2xl border border-outline/60 bg-white transition hover:-translate-y-1 hover:shadow-md md:block"
              >
                <div className="aspect-square w-2/5 shrink-0 overflow-hidden bg-surface-low p-2 md:aspect-[4/3] md:w-auto md:p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-[1.02] md:rounded-xl"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center p-3 md:block md:p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-primary md:text-xs md:tracking-[0.16em]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base leading-tight text-foreground group-hover:text-primary md:mt-2 md:text-xl md:leading-normal">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-foreground/60 md:mt-2 md:text-sm">
                    {item.priceLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <p className="mt-14 text-xs leading-6 text-foreground/55">
          Product information and images are temporary design samples. Confirm
          actual product details, stock, pricing, and instructions with the
          studio before publishing this page.
        </p>
      </div>
    </main>
  );
}
