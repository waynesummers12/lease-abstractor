import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.saveonlease.com/marketing/cam-fee-meaning" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
