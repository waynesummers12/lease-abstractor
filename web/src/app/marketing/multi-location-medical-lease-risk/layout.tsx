import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.saveonlease.com/marketing/multi-location-medical-lease-risk" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
