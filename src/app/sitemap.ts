import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/why-us",
    "/services",
    "/products",
    "/clients",
    "/blogs",
    "/insights",
    "/faqs",
    "/enterprise-software",
    "/artificial-intelligence",
    "/cybersecurity",
    "/engineering",
    "/innovation",
    "/company",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: now,
    changeFrequency:
      route === "" || route === "/blogs" || route === "/services"
        ? "weekly"
        : "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/services" || route === "/why-us" || route === "/products"
        ? 0.9
        : 0.8,
  }));
}
