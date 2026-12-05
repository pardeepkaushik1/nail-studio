import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nail Designs | Nail Studio",
  description:
    "Explore our collection of elegant, creative, and trendy nail art designs for every occasion.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}