import { getCollection, type CollectionEntry } from "astro:content";

const dateFormat = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function youtubeId(url = "") {
  return url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1];
}

function toPost(entry: CollectionEntry<"noticias">) {
  const { title, summary, author, date, image, externalImage, video } = entry.data;
  const youtube = youtubeId(video);
  const words = entry.body?.split(/\s+/).length ?? 0;
  return {
    entry,
    slug: entry.id,
    title,
    summary,
    author,
    date: dateFormat.format(date),
    iso: date.toISOString().slice(0, 10),
    image: image ?? externalImage ?? (youtube && `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg`),
    video,
    youtube,
    minutes: Math.max(1, Math.round(words / 200)),
  };
}

export type Post = ReturnType<typeof toPost>;

/** Todas las noticias, de la más reciente a la más antigua. */
export async function getPosts(): Promise<Post[]> {
  const posts = (await getCollection("noticias")).map(toPost);
  return posts.sort((a, b) => b.iso.localeCompare(a.iso) || a.slug.localeCompare(b.slug));
}
