
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";
import type { BlogPost } from "./BlogsListing";

type BlogArticlePost = BlogPost & {
  body?: any[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
  };
};

function formatDate(date?: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function formatCategory(category?: string) {
  if (!category) return "Automotive";

  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 text-[16px] leading-[1.9] text-neutral-600">
        {children}
      </p>
    ),

    h2: ({ children }) => (
      <h2 className="mb-5 mt-14 text-3xl font-semibold leading-tight tracking-tight text-[#171614] sm:text-4xl">
        {children}
      </h2>
    ),

    h3: ({ children }) => (
      <h3 className="mb-4 mt-10 text-2xl font-semibold tracking-tight text-[#171614]">
        {children}
      </h3>
    ),

    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-[3px] border-[#ff4d12] bg-white py-6 pl-6 pr-5 text-xl font-medium leading-relaxed text-[#171614] sm:pl-8">
        {children}
      </blockquote>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="mb-7 ml-6 list-disc space-y-3 text-[16px] leading-8 text-neutral-600 marker:text-[#ff4d12]">
        {children}
      </ul>
    ),

    number: ({ children }) => (
      <ol className="mb-7 ml-6 list-decimal space-y-3 text-[16px] leading-8 text-neutral-600 marker:font-semibold marker:text-[#ff4d12]">
        {children}
      </ol>
    ),
  },

  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[#171614]">
        {children}
      </strong>
    ),

    em: ({ children }) => <em className="italic">{children}</em>,

    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[#ff4d12] underline decoration-[#ff4d12]/30 underline-offset-4 transition-colors hover:text-[#171614]"
      >
        {children}
      </a>
    ),
  },

  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;

      return (
        <figure className="my-10">
          <Image
            src={urlFor(value).width(1200).fit("max").url()}
            alt={value.alt || "98 Auto automotive article image"}
            width={1200}
            height={800}
            className="h-auto w-full rounded-2xl object-cover"
          />

          {value.caption && (
            <figcaption className="mt-3 text-center text-xs text-neutral-400">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default function BlogArticle({
  post,
}: {
  post: BlogArticlePost;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seo?.metaDescription || post.excerpt,
    image: post.mainImage?.asset?._ref
      ? [urlFor(post.mainImage).width(1200).height(630).url()]
      : undefined,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author || "98 Auto Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "98 Auto",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `/blogs/${post.slug}`,
    },
  };

  return (
    <main className="min-h-screen bg-[#faf8f6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Article header */}
      <section className="bg-[#171614] px-5 pb-16 pt-32 text-white sm:px-8 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/blogs"
            className="mb-12 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-white/50 transition-colors hover:text-[#ff4d12]"
          >
            <ArrowLeft size={15} />
            Back to journal
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]">
            <span className="text-[#ff4d12]">
              {formatCategory(post.category)}
            </span>

            <span className="h-1 w-1 rounded-full bg-white/30" />

            <span className="text-white/45">
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              {post.excerpt}
            </p>
          )}

          <div className="mt-9 flex items-center gap-3 border-t border-white/15 pt-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4d12] text-xs font-bold text-white">
              98
            </div>

            <div>
              <p className="text-xs font-medium text-white">
                {post.author || "98 Auto Editorial Team"}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-wider text-white/40">
                Editorial
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      {post.mainImage?.asset?._ref && (
        <section className="mx-auto -mt-1 max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-200">
            <Image
              src={urlFor(post.mainImage)
                .width(1800)
                .height(1012)
                .fit("crop")
                .url()}
              alt={post.imageAlt || post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </section>
      )}

      {/* Article content */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
          <article className="mx-auto w-full max-w-3xl">
            {post.body?.length ? (
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            ) : (
              <p className="text-neutral-500">
                Article content will be available soon.
              </p>
            )}

            <div className="mt-16 border-t border-neutral-200 pt-8">
              <Link
                href="/blogs"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[#171614]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 transition-colors group-hover:border-[#ff4d12] group-hover:bg-[#ff4d12] group-hover:text-white">
                  <ArrowLeft size={16} />
                </span>
                Back to all articles
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="h-fit border-t border-neutral-200 pt-8 lg:sticky lg:top-28 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff4d12]">
              The 98 Auto Journal
            </p>

            <h2 className="mt-4 text-2xl font-medium leading-tight tracking-tight text-[#171614]">
              Your next journey starts with the right choice.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Discover carefully sourced vehicles and let us help you
              find the car that fits your next destination.
            </p>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171614] transition-colors hover:text-[#ff4d12]"
            >
              Talk to our team
              <ArrowUpRight size={15} />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}