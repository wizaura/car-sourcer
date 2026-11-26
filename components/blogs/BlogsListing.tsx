
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

export type BlogPost = {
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
  featured?: boolean;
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

export default function BlogsListing({
  posts,
}: {
  posts: BlogPost[];
}) {
  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <main className="min-h-screen bg-[#faf8f6]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171614] px-5 pb-20 pt-36 text-white sm:px-8 sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#ff4d12]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ff4d12]">
            The 98 Auto Journal
          </p>

          <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-7xl lg:text-[88px]">
            A little more insight.
            <br />
            <span className="text-white/45">A better drive.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
            <p className="max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Stories, perspectives and practical advice to help you
              discover the right car and make every decision with confidence.
            </p>

            <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
              Automotive / Lifestyle / Insights
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        {posts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4d12]">
              Coming soon
            </p>

            <h2 className="mt-5 text-3xl font-medium text-[#171614]">
              Something worth reading is on its way.
            </h2>

            <p className="mt-4 text-sm text-neutral-500">
              Check back soon for the latest from 98 Auto.
            </p>
          </div>
        ) : (
          <>
            {/* Featured article */}
            <div className="mb-20">
              <div className="mb-8 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171614]">
                  Latest story
                </p>

                <span className="text-xs text-neutral-400">
                  01 / Featured
                </span>
              </div>

              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="group grid overflow-hidden rounded-2xl bg-white md:grid-cols-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200 md:aspect-auto md:min-h-[480px]">
                  {featuredPost.mainImage?.asset?._ref && (
                    <Image
                      src={urlFor(featuredPost.mainImage)
                        .width(1200)
                        .height(1000)
                        .fit("crop")
                        .url()}
                      alt={featuredPost.imageAlt || featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.17em]">
                    <span className="text-[#ff4d12]">
                      {formatCategory(featuredPost.category)}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-neutral-300" />

                    <span className="text-neutral-400">
                      {formatDate(featuredPost.publishedAt)}
                    </span>
                  </div>

                  <h2 className="mt-6 text-3xl font-medium leading-tight tracking-tight text-[#171614] transition-colors group-hover:text-[#ff4d12] sm:text-4xl lg:text-5xl">
                    {featuredPost.title}
                  </h2>

                  {featuredPost.excerpt && (
                    <p className="mt-5 line-clamp-4 text-sm leading-7 text-neutral-500 sm:text-base">
                      {featuredPost.excerpt}
                    </p>
                  )}

                  <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-[#171614]">
                    Read the story

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff4d12] text-white transition-transform group-hover:translate-x-1">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* All articles */}
            {remainingPosts.length > 0 && (
              <div>
                <div className="mb-9 flex items-center justify-between border-b border-neutral-200 pb-5">
                  <h2 className="text-2xl font-medium tracking-tight text-[#171614] sm:text-3xl">
                    More to explore
                  </h2>

                  <span className="text-xs text-neutral-400">
                    {remainingPosts.length} articles
                  </span>
                </div>

                <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingPosts.map((post) => (
                    <article key={post._id}>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="group block"
                      >
                        <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-neutral-200">
                          {post.mainImage?.asset?._ref && (
                            <Image
                              src={urlFor(post.mainImage)
                                .width(900)
                                .height(675)
                                .fit("crop")
                                .url()}
                              alt={post.imageAlt || post.title}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em]">
                          <span className="text-[#ff4d12]">
                            {formatCategory(post.category)}
                          </span>

                          <span className="h-1 w-1 rounded-full bg-neutral-300" />

                          <span className="text-neutral-400">
                            {formatDate(post.publishedAt)}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight text-[#171614] transition-colors group-hover:text-[#ff4d12]">
                          {post.title}
                        </h3>

                        {post.excerpt && (
                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-500">
                            {post.excerpt}
                          </p>
                        )}

                        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171614]">
                          Read article

                          <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </span>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}