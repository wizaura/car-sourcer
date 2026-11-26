import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";
import {
  type BlogPost,
  formatCategory,
  formatDate,
} from "./blogTypes";

export default function BlogGrid({
  posts,
}: {
  posts: BlogPost[];
}) {
  if (!posts.length) return null;

  return (
    <section id="latest-stories" className="scroll-mt-28">
      {/* Heading */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#e9e4df] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff4d12]">
            The journal
          </p>

          <h2 className="text-3xl font-medium tracking-[-0.045em] text-[#171614] sm:text-4xl">
            More to explore<span className="text-[#ff4d12]">.</span>
          </h2>
        </div>

        <span className="text-xs text-neutral-400">
          {posts.length} {posts.length === 1 ? "article" : "articles"}
        </span>
      </div>

      {/* Article grid */}
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        {posts.map((post, index) => {
          const imageUrl = post.mainImage?.asset?._ref
            ? urlFor(post.mainImage)
                .width(900)
                .height(675)
                .fit("crop")
                .url()
            : null;

          return (
            <article key={post._id}>
              <Link
                href={`/blogs/${post.slug}`}
                className="group block"
              >
                {/* Image */}
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-[#e9e4df]">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={post.imageAlt || post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-xs uppercase tracking-widest text-neutral-400">
                        98 Auto
                      </span>
                    </div>
                  )}

                  <span className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#171614] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.15em]">
                  <span className="text-[#ff4d12]">
                    {formatCategory(post.category)}
                  </span>

                  <span className="h-1 w-1 rounded-full bg-neutral-300" />

                  <span className="text-neutral-400">
                    {formatDate(post.publishedAt)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-4 text-xl font-medium leading-snug tracking-[-0.025em] text-[#171614] transition-colors duration-300 group-hover:text-[#ff4d12] sm:text-[22px]">
                  {post.title}
                </h3>

                {/* Excerpt */}
                {post.excerpt && (
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#77716c]">
                    {post.excerpt}
                  </p>
                )}

                {/* Read link */}
                <div className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171614]">
                  Read article

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}