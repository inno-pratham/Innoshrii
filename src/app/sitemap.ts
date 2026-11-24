import { MetadataRoute } from "next";
import { pool } from "@/lib/db";
import { CASE_STUDIES } from "@/lib/caseStudiesData";
import { CAPABILITIES } from "@/lib/capabilitiesData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://innoshri.com";

  // Static high-priority enterprise routes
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

  // Dynamic job posting routes from PostgreSQL
  let jobRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await pool.query(
      `SELECT id, slug, updated_at FROM job_openings WHERE status = 'Active'`
    );
    jobRoutes = res.rows.map((job) => ({
      url: `${baseUrl}/apply?slug=${job.slug || job.id}&id=${job.id}`,
      lastModified: job.updated_at ? new Date(job.updated_at) : new Date(),
      changeFrequency: "daily",
      priority: 0.75,
    }));
  } catch (error) {
    console.error("Failed to append job openings to sitemap:", error);
  }

  return [
    ...staticRoutes,
    ...productRoutes,
    ...capabilityRoutes,
    ...caseStudyRoutes,
    ...jobRoutes,
  ];
}
