import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "shop | Nail Studio",
  description:
    "Explore our collection of nail care products and beauty essentials.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}