import type { Metadata } from "next";

export const siteUrl = new URL("https://paediatric-two.vercel.app");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return { title, description, alternates: { canonical: path } };
}
