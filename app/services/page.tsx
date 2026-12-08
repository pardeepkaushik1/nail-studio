import React from 'react'

import { getWhatsAppUrl } from "@/data/business";

const services = [
  {
    name: "Gel Nail Extensions",
    description:
      "Lightweight gel extensions shaped to your preferred length and silhouette, finished with a smooth glossy look.",
    mobileDescription: "Glossy gel extensions in your chosen shape.",
    detail: "Custom length & shape",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6v4H9zM8 7h8l1 13H7L8 7Z" />
        <path d="M10 11h4M10 14h4" />
      </svg>
    ),
  },
  {
    name: "Acrylic Nail Extensions",
    description:
      "Structured extensions for clients who prefer added length, defined shapes, and a durable base for nail art.",
    mobileDescription: "Durable extensions for length and nail art.",
    detail: "Structured extensions",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 3c-1 4-2 8-2 12a6 6 0 0 0 12 0c0-4-1-8-2-12H8Z" />
        <path d="M8 7h8" />
      </svg>
    ),
  },
  {
    name: "Custom Nail Art",
    description:
      "Personalised details such as soft gradients, florals, chrome effects, minimal linework, and other designs.",
    mobileDescription: "Personalised florals, chrome, gradients and more.",
    detail: "Personalised designs",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v5M12 17v5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54M2 12h5m10 0h5M4.93 19.07l3.54-3.54m7.06-7.06 3.54-3.54" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    name: "French Manicure",
    description:
      "A timeless manicure with a soft base and carefully finished tips, from classic French to modern variations.",
    mobileDescription: "Classic or modern French tips.",
    detail: "Classic & modern styles",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 3c-1 4-2 8-2 12a6 6 0 0 0 12 0c0-4-1-8-2-12H8Z" />
        <path d="M7 15c2 2 8 2 10 0" />
      </svg>
    ),
  },
  {
    name: "Bridal Nail Designs",
    description:
      "A look planned around your outfit and occasion, with delicate details for engagement, wedding, or celebrations.",
    mobileDescription: "Elegant designs for weddings and celebrations.",
    detail: "Occasion-ready sets",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.5c1.2 2.8 2.2 3.8 5 5-2.8 1.2-3.8 2.2-5 5-1.2-2.8-2.2-3.8-5-5 2.8-1.2 3.8-2.2 5-5Z" />
        <path d="M19 14c.6 1.4 1.1 1.9 2.5 2.5-1.4.6-1.9 1.1-2.5 2.5-.6-1.4-1.1-1.9-2.5-2.5 1.4-.6 1.9-1.1 2.5-2.5Z" />
      </svg>
    ),
  },
  {
    name: "Refill & Nail Maintenance",
    description:
      "Maintenance for existing extensions, including tidy-up and refresh options depending on your current set.",
    mobileDescription: "Refresh and maintain your existing set.",
    detail: "Maintenance & refresh",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M5.5 9A7 7 0 0 1 17 5l3 2M4 17l3 2a7 7 0 0 0 11.5-4" />
      </svg>
    ),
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
          className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-2 md:gap-5 xl:grid-cols-3"
        >
          {services.map((service, index) => {
            const whatsappUrl = getWhatsAppUrl(
              `Hello! I would like to enquire about ${service.name}. Please share the details and availability.`,
            );

            return (
              <article
                key={service.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-outline/60 bg-white p-3 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md md:p-7"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between md:mb-7">
                    <span className="text-[9px] font-semibold tracking-[0.12em] text-rose-gold md:text-xs md:tracking-[0.2em]">
                      SERVICE {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="hidden rounded-full bg-blush px-3 py-1 text-xs text-primary md:inline">
                      {service.detail}
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-blush p-1.5 text-primary md:hidden">
                      {service.icon}
                    </span>
                  </div>

                  <h2 className="font-display text-base leading-tight text-foreground md:text-3xl md:leading-snug">
                    {service.name}
                  </h2>
                  <span className="mt-1 inline-flex rounded-full bg-blush px-2 py-1 text-[9px] leading-tight text-primary md:mt-2 md:hidden">
                    {service.detail}
                  </span>
                  <p className="mt-2 text-xs leading-5 text-foreground/70 md:hidden">
                    {service.mobileDescription}
                  </p>
                  <p className="mt-4 hidden text-sm leading-7 text-foreground/70 md:block">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-outline/50 pt-3 md:mt-8 md:pt-5">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full bg-primary px-1 py-1.5 text-[9px] font-medium text-white transition hover:bg-primary-container md:px-5 md:py-3 md:text-sm"
                    >
                      Enquire
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-full bg-primary/70 px-1 py-1.5 text-[9px] font-medium text-white md:px-5 md:py-3 md:text-sm"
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