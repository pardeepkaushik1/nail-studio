import Link from "next/dist/client/link";
import Image from "next/image";

type GalleryItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

type ServiceItem = {
  title: string;
  // duration: string;
  description: string;
};

type ProductItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

// These are Stitch reference images and sample content. Replace them with the
// nail artist's real work, services and products before the website goes live.

const featuredDesigns: GalleryItem[] = [
  {
    title: "Micro-French Nails",
    description:
      "A soft, clean look with a sheer base and delicate French tips.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    alt: "Micro-French nail design on a sheer milky pink base",
  },
  {
    title: "Pearl Bridal Nails",
    description:
      "A luminous finish with delicate details for a special occasion.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    alt: "Pearl bridal nails with delicate floral nail art",
  },
  {
    title: "Rose-Gold Aura",
    description:
      "A soft blush gradient with fine metallic accents and subtle art.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_ToU7uUhc1jFDqJh8Rp-lujSLbrug3m9eMC5K_l5bg&s=10",
    alt: "Rose-gold aura nail art with botanical details",
  },
];

const services: ServiceItem[] = [
  {
    title: "Gel Nail Extensions",
    // duration: "Duration shared at booking",
    description:
      "Extensions shaped to suit your preferred length, style and everyday routine.",
  },
  {
    title: "Manicure & Nail Care",
    // duration: "Duration shared at booking",
    description:
      "A tidy, considered manicure with gentle nail preparation and a polished finish.",
  },
  {
    title: "Custom Nail Art",
    // duration: "Duration shared at booking",
    description:
      "Personalised colours and details for celebrations, events or everyday wear.",
  },
];

const products: ProductItem[] = [
  {
    title: "Nail Polish",
    description:
      "Explore shades and finishes selected for your nail-care routine.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe9embsuiiR6SscuzdIPplk6OYzxajIa_pnHKVFYIwYw&s",
    alt: "Blush nail polish bottle",
  },
  {
    title: "Cuticle Oil",
    description: "A simple addition to your daily cuticle-care routine.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpNcfr0899cprrEh7g_87yE3D5Sc2ElXLlbCAeKQ9VsSDhBO4WHF7n3xk&s=10",
    alt: "Cuticle oil bottle",
  },
  {
    title: "Press-On Nail Set",
    description:
      "Reusable nail sets in styles that can be tailored to your taste.",
    image:
      "https://m.media-amazon.com/images/I/51034x+fY4L._AC_UF1000,1000_QL80_.jpg",
    alt: "Handmade press-on nail set in a gift box",
  },
  {
    title: "Nail Care Kit",
    description:
      "A handy collection of essentials for maintaining your nails at home.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLi-XCzw-35aaCMRCTPAKYXlLVRZktOJVwJuHgBJvk_Q&s=10",
    alt: "Nail care kit in a blush pouch",
  },
];

const studioGallery = [
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    alt: "Minimal nude oval nail design",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    alt: "Glossy dusty rose manicure",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfzMmZBpya2XL82Zu-91ngUbE7cruUM_t4YNhCtEsThw&s=10",
    alt: "Soft blush ombre nail design",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_ToU7uUhc1jFDqJh8Rp-lujSLbrug3m9eMC5K_l5bg&s=10",
    alt: "Pearl bridal nail art",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  linkHref,
  linkText,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  linkHref?: string;
  linkText?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-foreground/70 md:text-base">
          {description}
        </p>
      </div>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="shrink-0 text-sm font-semibold text-primary transition hover:underline"
        >
          {linkText} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
export default function Home() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-outline/40 bg-surface-container px-4 py-2 text-xs font-medium tracking-wide text-primary">
              A PERSONAL NAIL STUDIO
            </span>
            <h1 className="font-display text-4xl leading-tight text-foreground md:text-6xl">
              Beautiful Nails,
              <br />
              Beautiful You.
            </h1>
            <p className="max-w-xl text-base leading-8 text-foreground/70">
              A calm, one-to-one nail studio for thoughtful manicures, custom
              nail art and little details that let your personal style shine.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/nail-designs"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-container"
              >
                Explore Designs
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-outline bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-surface-low"
              >
                Book an Appointment
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-outline/30 bg-surface-container shadow-sm">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqQ9kYCwEe3rjvJYpPHe_AAS6K-pGCgbFdIWtl9-P0zA&s=10"
              alt="Blush nude nail art with rose-gold details"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured nail designs */}
      <section className="border-y border-outline/20 bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Made with detail"
            title="Featured Nail Designs"
            description="A few design inspirations to help you find a look that feels like you."
            linkHref="/nail-designs"
            linkText="View All Designs"
          />
          <div
            aria-label="Featured nail designs"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:auto-rows-auto md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 md:snap-none lg:grid-cols-3"
            tabIndex={0}
          >
            {featuredDesigns.map((item) => (
              <Link
                href="/nail-designs"
                key={item.title}
                className="group w-[75%] shrink-0 snap-start overflow-hidden rounded-xl border border-outline/30 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md md:w-auto md:shrink"
              >
                <div className="overflow-hidden bg-surface-container">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 md:p-5">
                  <h3 className="font-display text-base leading-snug text-foreground transition group-hover:text-primary md:text-xl md:leading-normal">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-foreground/70 md:mt-2 md:text-sm md:leading-6">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <SectionHeading
          eyebrow="Personal appointments"
          title="Popular Services"
          description="Choose a service and get in touch to discuss the style, timing and final price before booking."
          linkHref="/services"
          linkText="See All Services"
        />
        <div
          aria-label="Popular services"
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:auto-rows-auto md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0 md:snap-none"
          tabIndex={0}
        >
          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full w-[85%] shrink-0 snap-start flex-col rounded-xl border border-outline/30 bg-white p-3 shadow-sm md:w-auto md:shrink md:p-6"
            >
              <div className="mb-3 flex flex-col items-start gap-2 md:mb-5 md:flex-row md:items-center md:justify-between md:gap-3">
                <span className="rounded-full bg-blush px-2.5 py-1 text-[11px] font-medium text-primary md:px-3 md:text-xs">
                  Nail Service
                </span>
                {/* <span className="text-[11px] leading-4 text-foreground/60 md:text-xs md:leading-normal">
                  {service.duration}
                </span> */}
              </div>
              <h3 className="font-display text-lg leading-tight text-foreground md:text-2xl md:leading-normal">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-5 text-foreground/70 md:mt-3 md:text-sm md:leading-7">
                {service.description}
              </p>
              <Link
                href="/contact"
                className="mt-3 block border-t border-outline/30 pt-3 text-xs leading-5 font-semibold text-primary hover:underline md:mt-6 md:pt-4 md:text-sm md:leading-normal"
              >
                Enquire about this service →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="border-y border-outline/20 bg-surface-low py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Studio favourites"
            title="Featured Products"
            description="A preview of nail-care products and accessories. Product availability and pricing can be confirmed before ordering."
            linkHref="/shop"
            linkText="Visit the Shop"
          />
          <div
            aria-label="Featured products"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:auto-rows-auto md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 md:snap-none lg:grid-cols-4"
            tabIndex={0}
          >
            {products.map((product) => (
              <article
                key={product.title}
                className="w-[85%] shrink-0 snap-start overflow-hidden rounded-xl border border-outline/30 bg-white shadow-sm md:w-auto md:shrink"
              >
                <div className="overflow-hidden bg-surface-container">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-105 md:aspect-square"
                  />
                </div>
                <div className="p-3 md:p-5">
                  <h3 className="font-display text-base leading-snug text-foreground md:text-xl md:leading-normal">
                    {product.title}
                  </h3>
                  <p className="mt-1 min-h-12 text-xs leading-5 text-foreground/70 md:mt-2 md:min-h-16 md:text-sm md:leading-6">
                    {product.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-block text-xs font-semibold text-primary hover:underline md:mt-4 md:text-sm"
                  >
                    Ask about product →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About the artist */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid items-center gap-8 rounded-2xl border border-outline/30 bg-blush p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-xl border border-outline/30 bg-white">
            <img
              src={featuredDesigns[2].image}
              alt="Detailed nail art created as studio inspiration"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              A little about the studio
            </p>
            <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
              Thoughtful Details. Personal Touch.
            </h2>
            <p className="mt-5 text-sm leading-7 text-foreground/75 md:text-base">
              This is a personal nail studio built around creativity, careful
              preparation and one-to-one appointments. Every set is an
              opportunity to create something that suits your style.
            </p>
            <p className="mt-3 text-sm leading-7 text-foreground/75 md:text-base">
              The artist's introduction, training details and studio story can
              be added here once the final business information is confirmed.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-outline bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-surface-low"
            >
              About the Artist
            </Link>
          </div>
        </div>
      </section>

      {/* Studio gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-20">
        <SectionHeading
          eyebrow="A peek inside the studio"
          title="Fresh from the Studio"
          description="Browse more nail-art inspiration and discover a style for your next appointment."
          linkHref="/nail-designs"
          linkText="Explore the Gallery"
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {studioGallery.map((item, index) => (
            <Link
              href="/nail-designs"
              key={`${item.alt}-${index}`}
              className="group overflow-hidden rounded-xl border border-outline/30 bg-surface-container"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
