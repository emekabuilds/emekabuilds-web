import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

const BASE_URL = "https://emekabuilds-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/ai-automation",
    "/software-engineering",
    "/ai-products",
    "/work",
    "/about",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" || route === "/ai-automation" ? 1 : 0.8,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...caseStudyEntries];
}
