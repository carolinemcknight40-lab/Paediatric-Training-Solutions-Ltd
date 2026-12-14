import type { Metadata } from "next";

// Resolve canonical URLs for the current deployment instead of a retired project.
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = new URL(
  process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000"),
);

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return { title, description, alternates: { canonical: path } };
}
