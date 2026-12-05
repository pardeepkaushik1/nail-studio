import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-outline bg-surface-low">
      <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-3 md:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display text-2xl text-primary">
              Nail Studio
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-foreground/70 md:mt-4 md:leading-7">
              Beautiful nail designs and carefully selected products, created to
              make every detail special.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground md:mb-4">Quick Links</h3>

            <div className="flex flex-col gap-2 text-sm text-foreground/70 md:gap-3">
              <Link href="/nail-designs">Nail Designs</Link>
              <Link href="/services">Services & Pricing</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Get in Touch</h3>

            <p className="text-sm text-foreground/70">
              Have a question or want to book an appointment?
            </p>

            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-outline pt-5 text-center text-xs text-foreground/60 md:mt-12 md:pt-6">
         © 2026 Nail Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
