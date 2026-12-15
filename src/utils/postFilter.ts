import type { CollectionEntry } from "astro:content";
import { isListed } from "./publication.js";

export default function postFilter({ data }: CollectionEntry<"blog">) {
  return import.meta.env.DEV ? !data.draft && !data.unlisted : isListed(data);
}
