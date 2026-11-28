import { type CollectionEntry, getCollection } from "astro:content";
import type { Language } from "./site";

export function getBlogPosts(language: Language) {
  return getCollection("blog", (post) => post.id.startsWith(`${language}/`));
}

export function blogSlug(post: CollectionEntry<"blog">) {
  return post.id.slice(post.id.indexOf("/") + 1);
}

export async function getBlogPaths(language: Language) {
  const alternateLanguage = language === "pl" ? "en" : "pl";
  const [posts, translations] = await Promise.all([
    getBlogPosts(language),
    getBlogPosts(alternateLanguage),
  ]);
  const translatedSlugs = new Set(translations.map(blogSlug));
  return posts.map((post) => {
    const slug = blogSlug(post);
    return {
      params: { slug },
      props: {
        post,
        alternateSlug: translatedSlugs.has(slug) ? slug : undefined,
      },
    };
  });
}
