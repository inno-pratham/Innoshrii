import { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/caseStudiesData";
import { CAPABILITIES } from "@/lib/capabilitiesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://innoshri.com";

  // Static enterprise routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/capabilities`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/security-compliance`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Product deep-dive routes
  const productSlugs = ["wea", "eam", "cbm", "oex", "growth"];
  const productRoutes: MetadataRoute.Sitemap = productSlugs.map((slug) => ({
    url: `${baseUrl}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Capabilities slug routes
  const capabilityRoutes: MetadataRoute.Sitemap = CAPABILITIES.map((c) => ({
    url: `${baseUrl}/capabilities/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Case study slug routes
  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Careers application dynamic routes
  const careerSlugs = [
    "senior-ai-ml-engineer",
    "senior-full-stack-engineer",
    "dcim-bms-solutions-architect"
  ];
  const careerRoutes: MetadataRoute.Sitemap = careerSlugs.map((slug) => ({
    url: `${baseUrl}/apply?slug=${slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...capabilityRoutes,
    ...caseStudyRoutes,
    ...careerRoutes,
  ];
}
