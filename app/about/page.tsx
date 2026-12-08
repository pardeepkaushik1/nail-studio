import React from 'react'

import Link from "next/link";

const studioValues = [
  {
    number: "01",
    title: "Thoughtful Design",
    description:
      "From soft everyday shades to detailed occasion nails, each design begins with your ideas, preferences, and inspiration.",
  },
  {
    number: "02",
    title: "Careful Preparation",
    description:
      "Every appointment should feel considered and unhurried, with attention given to preparation, comfort, and the finish.",
  },
  {
    number: "03",
    title: "A Personal Experience",
    description:
      "This is an independent nail studio, so appointments are personal. We can discuss the look you have in mind before booking.",
  },
];

 function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10 md:py-20">
        <section className="mb-16 grid grid-cols-1 items-center gap-10 lg:mb-20 lg:grid-cols-12 lg:gap-14">
          <div className="mx-auto w-[95%] md:w-full lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-outline/60 bg-surface-low shadow-sm">
              {/* This Stitch image is a temporary visual. Replace it with the artist's real photo before launch. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnTcDICZSbgrWdOFErQp0PVdmtl-Z80I6IlSlEDY8j8g&s=10"
                alt="Nail artist in a softly lit studio setting"
                className="aspect-[3/4] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <span className="inline-flex self-start rounded-full border border-outline/60 bg-surface-container px-4 py-2 text-xs font-medium tracking-wide text-primary">
              Independent Nail Artist
            </span>

            <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
              Nail art, made personal.
            </h1>

            <p className="max-w-prose text-base leading-8 text-foreground/75">
              What began as a love for colour, detail, and creative expression
              has grown into a personal nail-art studio. After completing nail
              design training, the focus is on creating looks that feel
              individual, considered, and suited to each client.
            </p>

            <p className="max-w-prose text-sm leading-8 text-foreground/70 md:text-base">
              Whether you have a clear reference in mind or would like help
              choosing a style, the process starts with a conversation. Share
              your preferred shape, colours, and occasion, and we can discuss
              the right design for you.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/nail-designs"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-container"
              >
                Explore Nail Designs
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-outline bg-white px-7 text-sm font-medium text-primary transition-colors hover:bg-surface-low"
              >
                Request an Appointment
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-outline/50 bg-surface-low p-6 md:p-10 lg:p-12">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              The studio approach
            </p>
            <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
              Craft, care & attention to detail
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground/70 md:text-base">
              A few things that guide the experience, from the first design
              conversation to the finished set.
            </p>
          </div>

          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
            {studioValues.map((value) => (
              <article
                key={value.number}
                className="flex h-full w-[86%] shrink-0 snap-start flex-col rounded-2xl border border-outline/50 bg-white p-4 md:w-auto md:shrink md:p-7"
              >
                <span className="mb-4 text-xs font-semibold tracking-[0.2em] text-rose-gold md:mb-7">
                  {value.number}
                </span>
                <h3 className="font-display text-xl text-foreground md:text-2xl">
                  {value.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-foreground/70 md:mt-4 md:text-sm md:leading-7">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}


export default AboutPage