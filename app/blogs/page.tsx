import type { Metadata } from "next";

import BlogsListing, {
  type BlogPost,
} from "@/components/blogs/BlogsListing";

import { sanityClient } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import BlogHero from "@/components/blogs/BlogHero";
import FeaturedBlog from "@/components/blogs/FeaturedBlog";
import BlogGrid from "@/components/blogs/BlogGrid";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://98auto.com";

export const metadata: Metadata = {
  title: "Automotive Insights & Car Buying Guides | 98 Auto",
  description:
    "Explore automotive insights, Dubai car imports, luxury car guides, vehicle comparisons and expert advice from 98 Auto.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "The 98 Auto Journal",
    description:
      "Automotive insights, buying guides and inspiration for your next drive.",
    url: `${SITE_URL}/blogs`,
    siteName: "98 Auto",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The 98 Auto Journal",
    description:
      "Automotive insights, buying guides and inspiration for your next drive.",
  },
};

// Cache the Sanity query
async function getBlogPosts(): Promise<BlogPost[]> {
  "use cache";

  return sanityClient.fetch(allPostsQuery);
}

export default async function BlogsPage() {
  const posts = await getBlogPosts();

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  const pageUrl = `${SITE_URL}/blogs`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "The 98 Auto Journal",
    description:
      "Automotive insights, car buying guides, Dubai car imports, luxury vehicles and expert automotive advice from 98 Auto.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "BlogPosting",
          "@id": `${pageUrl}/${post.slug}#article`,
          headline: post.title,
          url: `${pageUrl}/${post.slug}`,
          ...(post.excerpt && {
            description: post.excerpt,
          }),
          ...(post.publishedAt && {
            datePublished: post.publishedAt,
          }),
        },
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            collectionSchema,
            breadcrumbSchema,
          ]).replace(/</g, "\\u003c"),
        }}
      />

      <main className="min-h-screen bg-[#faf8f6]">
        {/* Hero */}
        <BlogHero />

        {/* Articles */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
          {posts.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff4d12]">
                Coming soon
              </p>

              <h2 className="mt-5 text-3xl font-medium tracking-tight text-[#171614]">
                Something worth reading is on its way.
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-500">
                Check back soon for the latest from 98 Auto.
              </p>
            </div>
          ) : (
            <>
              {/* Featured article */}
              {featuredPost && (
                <FeaturedBlog post={featuredPost} />
              )}

              {/* Remaining articles */}
              <BlogGrid posts={remainingPosts} />
            </>
          )}
        </section>
      </main>
    </>
  );
}