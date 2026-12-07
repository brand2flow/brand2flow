import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/workspaces", "/sign-in", "/sign-up"],
    },
    sitemap: new URL(
      "/sitemap.xml",
      process.env.SITE_URL || "http://localhost:4001",
    ).href,
  };
}
