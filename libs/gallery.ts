import {getPosts} from "@/libs/mdx";
import {buildGallerySlideUrls, galleryCollections, GalleryCollection} from "@/resources/gallery";

export type GalleryEntry = {
  slug: string;
  title: string;
  description: string;
  date: string;
  topic: string;
  cover: string;
  images: string[];
  altContext: string;
  slideCount: number;
};

export type GalleryPreviewItem = {
  slug: string;
  title: string;
  cover: string;
  altContext: string;
};

function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [result[i], result[randomIndex]] = [result[randomIndex], result[i]];
  }
  return result;
}

export function getGalleryEntries(options?: {shuffle?: boolean}): GalleryEntry[] {
  const posts = getPosts();
  const collectionMap = new Map<string, GalleryCollection>(
    galleryCollections.map((item) => [item.postSlug, item])
  );

  const entries: GalleryEntry[] = [];

  for (const post of posts) {
    const collection = collectionMap.get(post.slug);
    if (!collection) continue;

    const images = buildGallerySlideUrls(collection);
    if (images.length === 0) continue;

    entries.push({
      slug: post.slug,
      title: post.metadata.title,
      description: post.metadata.description,
      date: post.metadata.date,
      topic: post.metadata.topic || "General",
      cover: images[0],
      images,
      altContext: collection.altContext,
      slideCount: images.length,
    });
  }

  return options?.shuffle ? shuffleArray(entries) : entries;
}

export function getRandomGalleryCovers(limit = 6): GalleryPreviewItem[] {
  const entries = getGalleryEntries({shuffle: true});

  return entries.slice(0, limit).map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    cover: entry.cover,
    altContext: entry.altContext,
  }));
}
