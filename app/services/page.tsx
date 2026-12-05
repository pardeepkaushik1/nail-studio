import React from 'react'

import { getWhatsAppUrl } from "@/data/business";

const services = [
  {
    name: "Gel Nail Extensions",
    description:
      "Lightweight gel extensions shaped to your preferred length and silhouette, finished with a smooth glossy look.",
    detail: "Custom length & shape",
  },
  {
    name: "Acrylic Nail Extensions",
    description:
      "Structured extensions for clients who prefer added length, defined shapes, and a durable base for nail art.",
    detail: "Structured extensions",
  },
  {
    name: "Custom Nail Art",
    description:
      "Personalised details such as soft gradients, florals, chrome effects, minimal linework, and other designs.",
    detail: "Personalised designs",
  },
  {
    name: "French Manicure",
    description:
      "A timeless manicure with a soft base and carefully finished tips, from classic French to modern variations.",
    detail: "Classic & modern styles",
  },
  {
    name: "Bridal Nail Designs",
    description:
      "A look planned around your outfit and occasion, with delicate details for engagement, wedding, or celebrations.",
    detail: "Occasion-ready sets",
  },
  {
    name: "Refill & Nail Maintenance",
    description:
      "Maintenance for existing extensions, including tidy-up and refresh options depending on your current set.",
    detail: "Maintenance & refresh",
  },
];

function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <header className="mb-12 max-w-3xl md:mb-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Thoughtful details, made for you
          </p>
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            Studio Services
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-foreground/70 md:text-base">
            From everyday manicures to occasion-ready nail art, explore the
            services that can be tailored to your preferred style.
          </p>
        </header>

        <section
          aria-label="Available nail services"
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service, index) => {
            const whatsappUrl = getWhatsAppUrl(
              `Hello! I would like to enquire about ${service.name}. Please share the details and availability.`,
            );

            return (
              <article
                key={service.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-outline/60 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md md:p-7"
              >
                <div>
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-rose-gold">
                      SERVICE {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-blush px-3 py-1 text-xs text-primary">
                      {service.detail}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl leading-snug text-foreground md:text-3xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-foreground/70">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-outline/50 pt-5">
                  <p className="mb-4 text-sm text-foreground/60">
                    Price and appointment duration confirmed during enquiry.
                  </p>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition hover:bg-primary-container"
                    >
                      Enquire on WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-full bg-primary/70 px-5 py-3 text-sm font-medium text-white"
                      title="Add the studio WhatsApp number in data/business.ts"
                    >
                      WhatsApp details pending
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <aside className="mt-12 rounded-2xl bg-surface-low px-6 py-7 md:mt-16 md:px-9 md:py-9">
          <h2 className="font-display text-2xl text-foreground md:text-3xl">
            Not sure which service to choose?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/70">
            Share a reference photo and tell the studio about your preferred
            length, shape, and occasion. The right service and final quote can
            then be confirmed with you.
          </p>
        </aside>
      </div>
    </main>
  );
}


export default ServicesPage