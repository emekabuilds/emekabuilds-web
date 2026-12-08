import type { MetadataRoute } from "next";

const BASE_URL = "https://emekabuilds-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/ai-automation",
    "/software-engineering",
    "/ai-products",
    "/work",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" || route === "/ai-automation" ? 1 : 0.8,
  }));
}
