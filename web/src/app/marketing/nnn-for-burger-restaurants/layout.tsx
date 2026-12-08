import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.saveonlease.com/marketing/nnn-for-burger-restaurants" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
