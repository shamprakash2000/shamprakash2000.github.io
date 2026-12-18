import data from "@/data/data";

import { BASE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...data.projects.map((p) => ({
      url: `${BASE_URL}/projects/${p.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: p.featured ? 0.8 : 0.6,
    })),
  ];
}
