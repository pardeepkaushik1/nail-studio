import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "	Services & Pricing | Nail Studio",
  description:
    "	Discover our nail art services, available treatments, and pricing details.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}