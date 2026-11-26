import type { MetadataRoute } from "next";

import { sanityClient } from "@/sanity/lib/client";
import { sitemapPostsQuery } from "@/sanity/lib/queries";

const SITE_URL = "https://98auto.com";

type SitemapPost = {
  slug: string;
  publishedAt?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts: SitemapPost[] = await sanityClient.fetch(
    sitemapPostsQuery,
    {},
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.publishedAt
      ? new Date(post.publishedAt)
      : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}