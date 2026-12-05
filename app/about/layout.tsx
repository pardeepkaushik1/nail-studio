import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Nail Studio",
  description: "	Learn about our nail artist, creative journey, and passion for beautiful nail designs.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
