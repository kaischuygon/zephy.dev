import type { CollectionEntry } from "astro:content";

/** Drafts are listed and rendered under `astro dev` only; production builds leave them out. */
export const showDrafts = import.meta.env.DEV;

export function isVisiblePost(post: CollectionEntry<"blog">): boolean {
    return showDrafts || !post.data.isDraft;
}
