import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";
import {
  type BlogPost,
  formatCategory,
  formatDate,
} from "./blogTypes";

export default function FeaturedBlog({
  post,
}: {
  post: BlogPost;
}) {
  const imageUrl = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1400).height(1100).fit("crop").url()
    : null;

  return (
    <section className="mb-8 sm:mb-12">
      {/* Section heading */}
      <div className="mb-8 flex items-center justify-between border-b border-[#e9e4df] pb-5">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#ff4d12]" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171614]">
            Editor's selection
          </p>
        </div>

        <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-neutral-400">
          Featured story
        </span>
      </div>

      {/* Featured card */}
      <Link
        href={`/blogs/${post.slug}`}
        className="group grid overflow-hidden rounded-2xl border border-[#ece7e2] bg-white transition-all duration-300 hover:shadow-[0_20px_60px_rgba(35,24,17,0.08)] md:grid-cols-2"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e4df] md:aspect-auto md:min-h-[500px]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.imageAlt || post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-neutral-400">
                98 Auto
              </span>
            </div>
          )}

          <span className="absolute left-5 top-5 rounded-full bg-[#171614]/80 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            Featured
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14 xl:p-16">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-[#ff4d12]">
              {formatCategory(post.category)}
            </span>

            <span className="h-1 w-1 rounded-full bg-neutral-300" />

            <span className="text-neutral-400">
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <h2 className="mt-7 text-3xl font-medium leading-[1.12] tracking-[-0.04em] text-[#171614] transition-colors duration-300 group-hover:text-[#ff4d12] sm:text-4xl lg:text-[46px]">
            {post.title}
          </h2>

          {post.excerpt && (
            <p className="mt-6 line-clamp-4 text-sm leading-7 text-[#77716c] sm:text-base sm:leading-8">
              {post.excerpt}
            </p>
          )}

          <div className="mt-10 flex items-center justify-between border-t border-[#eee9e4] pt-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#171614]">
              Read the story
            </span>

            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff4d12] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#171614]">
              <ArrowUpRight size={19} />
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}