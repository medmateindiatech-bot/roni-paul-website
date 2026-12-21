import type { MetadataRoute } from "next";
import { PHOTOS } from "./media";
import { NOTES } from "./notes";
import { IMG, SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  /* Image sitemap: every photo of Roni, at its plain file URL, so Google Images can find them all. */
  const photos = PHOTOS.map(p => `${SITE_URL}${p.src}`);
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: photos },
    { url: `${SITE_URL}/photos`, lastModified: now, changeFrequency: "monthly", priority: 0.8, images: photos },
    { url: `${SITE_URL}/notes`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/facts`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/facts/pharmacists-by-state`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/speaking`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/press`, lastModified: now, changeFrequency: "monthly", priority: 0.7, images: [`${SITE_URL}${IMG.headshot}`] },
    ...NOTES.map(n => ({ url: `${SITE_URL}/notes/${n.slug}`, lastModified: new Date(n.updated || n.date), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
