import { defineType, defineField } from "sanity";

export const postType = defineType({
    name: "post",
    title: "Blog Posts",
    type: "document",

    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: {
                source: "title",
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "excerpt",
            title: "Excerpt",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "mainImage",
            title: "Featured Image",
            type: "image",
            options: {
                hotspot: true,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "imageAlt",
            title: "Image Alt Text",
            type: "string",
        }),

        defineField({
            name: "category",
            title: "Category",
            type: "string",
            options: {
                list: [
                    { title: "Car Buying Guides", value: "car-buying-guides" },
                    { title: "Imported Cars from Dubai", value: "imported-cars" },
                    { title: "Luxury & Premium Cars", value: "luxury-cars" },
                    { title: "Car Comparisons", value: "car-comparisons" },
                    { title: "Vehicle Import Process", value: "vehicle-import" },
                    { title: "Automotive News", value: "automotive-news" },
                    { title: "Ownership & Maintenance", value: "ownership-maintenance" },
                ],
            },
        }),

        defineField({
            name: "author",
            title: "Author",
            type: "string",
            initialValue: "98 Auto Editorial Team",
        }),

        defineField({
            name: "publishedAt",
            title: "Published Date",
            type: "datetime",
            initialValue: () => new Date().toISOString(),
        }),

        defineField({
            name: "modifiedAt",
            title: "Last Updated",
            type: "datetime",
        }),

        defineField({
            name: "featured",
            title: "Featured Blog",
            type: "boolean",
            initialValue: false,
        }),

        defineField({
            name: "body",
            title: "Content",
            type: "array",
            of: [
                {
                    type: "block",
                    styles: [
                        { title: "Normal", value: "normal" },
                        { title: "Heading 2", value: "h2" },
                        { title: "Heading 3", value: "h3" },
                        { title: "Quote", value: "blockquote" },
                    ],
                    marks: {
                        decorators: [
                            { title: "Bold", value: "strong" },
                            { title: "Italic", value: "em" },
                        ],
                        annotations: [
                            {
                                name: "link",
                                type: "object",
                                title: "Link",
                                fields: [
                                    defineField({
                                        name: "href",
                                        type: "url",
                                        title: "URL",
                                    }),
                                ],
                            },
                        ],
                    },
                },
                {
                    type: "image",
                    options: { hotspot: true },
                    fields: [
                        defineField({
                            name: "alt",
                            type: "string",
                            title: "Alternative Text",
                        }),
                    ],
                },
            ],
        }),

        defineField({
            name: "seo",
            title: "SEO Settings",
            type: "object",
            fields: [
                defineField({
                    name: "metaTitle",
                    title: "Meta Title",
                    type: "string",
                    validation: (Rule) => Rule.max(60),
                }),

                defineField({
                    name: "metaDescription",
                    title: "Meta Description",
                    type: "text",
                    rows: 3,
                    validation: (Rule) => Rule.max(160),
                }),

                defineField({
                    name: "canonicalUrl",
                    title: "Canonical URL",
                    type: "url",
                    description: "Optional canonical URL if this article is republished elsewhere.",
                }),

                defineField({
                    name: "metaRobots",
                    title: "Search Engine Indexing",
                    type: "string",
                    initialValue: "index",
                    options: {
                        list: [
                            { title: "Index and Follow", value: "index" },
                            { title: "No Index and Follow", value: "noindex" },
                        ],
                        layout: "radio",
                    },
                }),
            ],
        }),
    ],

    preview: {
        select: {
            title: "title",
            media: "mainImage",
            subtitle: "category",
        },
    },
});