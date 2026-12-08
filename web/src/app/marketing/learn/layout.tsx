import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commercial Lease Guides | CAM, NNN and Annual Statements",
  description: "Browse practical guides to CAM charges, NNN expenses, annual reconciliations, lease review rights, and the records to check before drawing conclusions.",
  alternates: { canonical: "https://www.saveonlease.com/marketing/learn" },
};

export default function LearnLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
