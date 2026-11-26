import { defineQuery } from "next-sanity";

export const allPostsQuery = defineQuery(`
  *[
    _type == "post" &&
    defined(slug.current) &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    !(_id in path("drafts.**"))
  ] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    imageAlt,
    category,
    author,
    publishedAt,
    featured
  }
`);

export const featuredPostsQuery = defineQuery(`
  *[
    _type == "post" &&
    featured == true &&
    defined(slug.current) &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    !(_id in path("drafts.**"))
  ] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    imageAlt,
    category,
    author,
    publishedAt
  }
`);

export const postBySlugQuery = defineQuery(`
  *[
    _type == "post" &&
    slug.current == $slug &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    !(_id in path("drafts.**"))
  ][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    imageAlt,
    category,
    author,
    publishedAt,
    modifiedAt,
    body,
    seo {
      metaTitle,
      metaDescription,
      focusKeyword,
      canonicalUrl,
      metaRobots
    }
  }
`);

export const staticBlogSlugsQuery = defineQuery(`
  *[
    _type == "post" &&
    defined(slug.current) &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    !(_id in path("drafts.**"))
  ] | order(publishedAt desc) {
    "slug": slug.current
  }
`);

export const sitemapPostsQuery = defineQuery(`
  *[
    _type == "post" &&
    defined(slug.current) &&
    defined(publishedAt) &&
    publishedAt <= now() &&
    !(_id in path("drafts.**"))
  ] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt
  }
`);