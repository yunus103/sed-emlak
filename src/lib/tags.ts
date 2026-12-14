import { turkishSlugify } from "@/sanity/lib/slugify";

type TaggedPost = { _id: string; seoTags?: string[] | null };

export type TagGroup<T> = { slug: string; name: string; posts: T[] };

export function tagSlug(tag: string) {
  return turkishSlugify(tag);
}

// Tags with different spelling but the same slug ("İstanbul" / "istanbul") collapse into one page.
export function groupPostsByTag<T extends TaggedPost>(posts: T[]): Map<string, TagGroup<T>> {
  const groups = new Map<string, TagGroup<T>>();
  for (const post of posts) {
    for (const tag of post.seoTags ?? []) {
      const slug = tagSlug(tag);
      if (!slug) continue;
      const group = groups.get(slug) ?? { slug, name: tag.trim(), posts: [] };
      if (!group.posts.some((p) => p._id === post._id)) group.posts.push(post);
      groups.set(slug, group);
    }
  }
  return groups;
}

// Single-post tag pages are thin content; keep them crawlable but out of the index.
export const MIN_POSTS_TO_INDEX_TAG = 2;
