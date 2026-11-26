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

export function formatDate(date?: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatCategory(category?: string) {
  if (!category) return "Automotive";

  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}