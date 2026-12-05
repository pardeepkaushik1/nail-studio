import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Appointment | Nail Studio",
  description:
    "	Get in touch with our nail studio to ask questions or request a nail appointment.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}