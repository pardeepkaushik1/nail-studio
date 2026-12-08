"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { getWhatsAppUrl } from "@/data/business";

type AppointmentForm = {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
};

const services = [
  "Gel Nail Extensions",
  "Acrylic Nail Extensions",
  "French Manicure",
  "Bridal Nail Designs",
  "Custom Nail Art",
  "Refill & Nail Maintenance",
];

const initialForm: AppointmentForm = {
  name: "",
  phone: "",
  service: services[0],
  preferredDate: "",
  message: "",
};

 function ContactPage() {
  const [form, setForm] = useState<AppointmentForm>(initialForm);
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<"form" | "studio">(
    "form",
  );

  function updateField<K extends keyof AppointmentForm>(
    field: K,
    value: AppointmentForm[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setNoticeIsError(false);

    const message = [
      "Hello! I would like to request a nail appointment.",
      "",
      `Name: ${form.name}`,
      `My WhatsApp/contact number: ${form.phone}`,
      `Preferred service: ${form.service}`,
      `Preferred date: ${form.preferredDate || "Flexible"}`,
      `Design notes: ${form.message.trim() || "Not provided"}`,
      "",
      "Please let me know the available slots and estimated price.",
    ].join("\n");

    const whatsappUrl = getWhatsAppUrl(message);

    if (!whatsappUrl) {
      setNotice(
        "The studio WhatsApp number has not been added yet. The form is ready, but the owner must add the real number in data/business.ts before requests can be sent.",
      );
      setNoticeIsError(true);
      return;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setNotice(
      "WhatsApp has opened with your appointment request. Send the message there to complete your enquiry.",
    );
  }

  function openWhatsAppChat() {
    const whatsappUrl = getWhatsAppUrl(
      "Hello! I would like to ask about nail services and appointment availability.",
    );

    if (!whatsappUrl) {
      setNotice(
        "The studio WhatsApp number has not been added yet. Add the real number in data/business.ts before using this button.",
      );
      setNoticeIsError(true);
      return;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const nextTab = activeMobileTab === "form" ? "studio" : "form";
    setActiveMobileTab(nextTab);
    document.getElementById(`contact-${nextTab}-tab`)?.focus();
  }

  const inputClassName =
    "w-full rounded-xl border border-outline bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/15";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <header className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Let&apos;s plan your next set
          </p>
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            Book & get in touch
          </h1>
          <p className="mt-5 text-sm leading-7 text-foreground/70 md:text-base">
            Share a few details about the appointment you have in mind. Your
            request will be prepared as a WhatsApp message, where the studio can
            confirm availability, pricing, and the final appointment.
          </p>
        </header>

        <div
          role="tablist"
          aria-label="Contact sections"
          onKeyDown={handleTabKeyDown}
          className="mb-6 grid grid-cols-2 rounded-xl border border-outline/50 bg-surface-low p-1 lg:hidden"
        >
          <button
            id="contact-form-tab"
            type="button"
            role="tab"
            aria-selected={activeMobileTab === "form"}
            aria-controls="contact-form-panel"
            tabIndex={activeMobileTab === "form" ? 0 : -1}
            onClick={() => setActiveMobileTab("form")}
            className={`rounded-lg px-4 py-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              activeMobileTab === "form"
                ? "bg-white text-primary shadow-sm"
                : "text-foreground/70"
            }`}
          >
            Form
          </button>
          <button
            id="contact-studio-tab"
            type="button"
            role="tab"
            aria-selected={activeMobileTab === "studio"}
            aria-controls="contact-studio-panel"
            tabIndex={activeMobileTab === "studio" ? 0 : -1}
            onClick={() => setActiveMobileTab("studio")}
            className={`rounded-lg px-4 py-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              activeMobileTab === "studio"
                ? "bg-white text-primary shadow-sm"
                : "text-foreground/70"
            }`}
          >
            Studio detail
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <aside
            id="contact-studio-panel"
            role="tabpanel"
            aria-labelledby="contact-studio-tab"
            tabIndex={0}
            className={`${
              activeMobileTab === "studio" ? "flex" : "hidden"
            } flex-col gap-6 lg:col-span-5 lg:flex`}
          >
            <section className="rounded-2xl border border-outline/50 bg-surface-low p-6 md:p-8">
              <h2 className="font-display text-2xl text-foreground md:text-3xl">
                Studio details
              </h2>

              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Studio location
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-foreground/70">
                      Location details will be shared by the studio when your
                      appointment is discussed.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="12" cy="12" r="9" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Appointment hours
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-foreground/70">
                      By appointment. Available days and time slots are
                      confirmed directly with the artist.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={openWhatsAppChat}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tertiary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-tertiary/90"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.1-3.2A8.5 8.5 0 1 1 20 11.5Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.5c.4 2.4 2.1 4.1 4.5 4.5l1-1 2 1c-.3 1.2-1.2 2-2.5 2-3.6-.4-6.6-3.4-7-7 0-1.3.8-2.2 2-2.5l1 2-1 1Z" />
                </svg>
                Chat on WhatsApp
              </button>
            </section>

            <p className="rounded-2xl border border-outline/50 bg-white p-6 text-sm leading-7 text-foreground/70">
              <strong className="font-semibold text-foreground">
                Please note:
              </strong>{" "}
              Submitting this form does not confirm a booking. The artist will
              respond to discuss availability and confirm the appointment.
            </p>
          </aside>

          <section
            id="contact-form-panel"
            role="tabpanel"
            aria-labelledby="contact-form-tab"
            tabIndex={0}
            className={`${
              activeMobileTab === "form" ? "block" : "hidden"
            } rounded-2xl border border-outline/50 bg-white p-6 shadow-sm md:p-9 lg:col-span-7 lg:block`}
          >
            <div className="mb-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Appointment enquiry
              </p>
              <h2 className="font-display text-2xl text-foreground md:text-3xl">
                Request an appointment
              </h2>
              <p className="mt-3 text-sm leading-7 text-foreground/70">
                Complete the details below. We&apos;ll prepare a message with
                your preferences for WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Your name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateField("name", event.target.value)}
                    placeholder="Enter your name"
                    className={inputClassName}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Your contact number
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={form.phone}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateField("phone", event.target.value)}
                    placeholder="Enter your phone number"
                    className={inputClassName}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Preferred service
                  <select
                    name="service"
                    value={form.service}
                    onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                      updateField("service", event.target.value)}
                    className={inputClassName}
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Preferred date
                  <input
                    type="date"
                    name="preferredDate"
                    value={form.preferredDate}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateField("preferredDate", event.target.value)
                    }
                    className={inputClassName}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                Design notes or message
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
                    updateField("message", event.target.value)}
                  placeholder="Tell us about the nail shape, colours, occasion, or design you have in mind..."
                  className={`${inputClassName} resize-y`}
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-tertiary px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-tertiary/90"
              >
                Prepare WhatsApp Request
              </button>

              {notice && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl px-4 py-3 text-sm leading-6 ${
                    noticeIsError
                      ? "border border-primary/20 bg-blush text-primary"
                      : "border border-tertiary/20 bg-tertiary/10 text-foreground"
                  }`}
                >
                  {notice}
                </p>
              )}
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}


export default ContactPage