"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Nail Designs", href: "/nail-designs" },
  { name: "Services", href: "/services" },
  { name: "Shop", href: "/shop" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="w-full border-b border-outline bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link href="/" className="font-display text-2xl text-primary">
          Nail Studio
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg border border-outline px-3 py-2 text-sm md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? "Close ✕" : "Menu ☰"}
        </button>

        {/* Desktop booking button */}
        <a
          href="https://wa.me/910000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-primary px-5 py-3 text-sm text-white transition-colors hover:bg-primary-container md:inline-flex"
        >
          Book Appointment
        </a>
      </nav>
      {isMenuOpen && (
        <div className="border-t border-outline bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-foreground hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm text-white transition-colors hover:bg-primary-container"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
