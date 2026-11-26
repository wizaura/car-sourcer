
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import BlogArticle from "@/components/blogs/BlogArticle";
import { sanityClient } from "@/sanity/lib/client";
import { postBySlugQuery, staticBlogSlugsQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

const SITE_URL = "https://98auto.com";
const SITE_NAME = "98 Auto";

type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: {
    asset?: {
      _ref: string;
    };
  };
  imageAlt?: string;
  category?: string;
  author?: string;
  publishedAt?: string;
  body?: any[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
  };
};

// Cached Sanity query
async function getPost(slug: string): Promise<BlogPost | null> {
  "use cache";

  return sanityClient.fetch(postBySlugQuery, { slug });
}

// Generate static paths for published posts
export async function generateStaticParams() {
  const posts: Pick<BlogPost, "slug">[] = await sanityClient.fetch(
    staticBlogSlugsQuery
  );

  if (posts.length === 0) {
    return [{ slug: "__no_published_posts__" }];
  }

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// SEO Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | 98 Auto",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = post.seo?.metaTitle || `${post.title} | ${SITE_NAME}`;

  const description =
    post.seo?.metaDescription || post.excerpt || "";

  const canonicalUrl = `${SITE_URL}/blogs/${post.slug}`;

  const image = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      authors: [post.author || "98 Auto Editorial Team"],
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: post.imageAlt || post.title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },

    keywords: post.seo?.focusKeyword
      ? [post.seo.focusKeyword]
      : undefined,
  };
}

// Main route: keep synchronous and wrap dynamic content in Suspense
export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BlogArticleSkeleton />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

// Dynamic article content
async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blogs/${post.slug}`;

  const imageUrl = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;

  const authorName = post.author || "98 Auto Editorial Team";

  // Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },

    headline: post.title,
    description: post.seo?.metaDescription || post.excerpt,

    image: imageUrl ? [imageUrl] : undefined,

    datePublished: post.publishedAt,
    dateModified: post.publishedAt,

    author: {
      "@type": "Organization",
      name: authorName,
    },

    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },

    articleSection: post.category,
    inLanguage: "en",
  };

  // Breadcrumb Schema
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
        item: `${SITE_URL}/blogs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleSchema,
            breadcrumbSchema,
            organizationSchema,
          ]).replace(/</g, "\\u003c"),
        }}
      />

      <BlogArticle post={post} />
    </>
  );
}

// Loading fallback
function BlogArticleSkeleton() {
  return (
    <main className="min-h-screen animate-pulse bg-[#faf8f6]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-8 h-4 w-32 rounded bg-neutral-200" />
        <div className="mb-5 h-12 max-w-3xl rounded bg-neutral-200" />
        <div className="mb-10 h-5 max-w-xl rounded bg-neutral-200" />
        <div className="aspect-[16/9] w-full rounded-2xl bg-neutral-200" />
      </div>
    </main>
  );
}
