"use client";

import React, {useCallback, useState} from "react";
import Image from "next/image";
import {useSearchParams} from "next/navigation";
import type {GalleryEntry} from "@/libs/gallery";
import {dictionary} from "@/resources/dictionary";
import {ImageLightbox} from "./image-lightbox";
import Link from "next/link";

type GalleryGridProps = {
  items: GalleryEntry[];
};

export function GalleryGrid({items}: GalleryGridProps) {
  const searchParams = useSearchParams();
  const initialPostSlug = searchParams.get("post");
  
  const [activeEntry, setActiveEntry] = useState<GalleryEntry | null>(() => {
    if (!initialPostSlug) return null;
    return items.find((item) => item.slug === initialPostSlug) ?? null;
  });
  
  const [slideIndex, setSlideIndex] = useState<number | null>(() => {
    if (!initialPostSlug) return null;
    return items.some((item) => item.slug === initialPostSlug) ? 0 : null;
  });
  
  function openGallery(entry: GalleryEntry) {
    setActiveEntry(entry);
    setSlideIndex(0);
  }
  
  const handleSelectIndex = useCallback((nextIndex: number | null) => {
    setSlideIndex(nextIndex);
    if (nextIndex === null) {
      setActiveEntry(null);
      if (typeof window !== "undefined" && window.location.search.includes("post=")) {
        window.history.replaceState(null, "", "/gallery");
      }
    }
  }, []);
  
  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-md border border-gray-100">
        <p className="text-gray-500 text-base">{dictionary.gallery.empty}</p>
      </div>
    );
  }
  
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 mb-16">
        {items.map((entry) => {
          const slideLabel =
            entry.slideCount === 1
              ? dictionary.gallery.slideCountSingle.replace("{{count}}", "1")
              : dictionary.gallery.slideCountPlural.replace("{{count}}", entry.slideCount.toString());
          
          return (
            <article key={entry.slug} className="group flex flex-col">
              <button
                type="button"
                onClick={() => openGallery(entry)}
                className="text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
              >
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                  <Image
                    src={entry.cover}
                    alt={entry.altContext || entry.title}
                    width={540}
                    height={675}
                    loading="lazy"
                    className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
                  />
                </div>
                
                <div className="mt-3 flex flex-col justify-between gap-2">
                  <div className="flex items-center text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    <span className="text-blue-600">{entry.date}</span>
                    <span className={"px-1"}></span>
                    <span className="text-gray-600">{entry.topic}</span>
                  </div>
                  
                  <h2 className="font-bold font-inter text-md leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-3">
                    {entry.title}
                  </h2>
                  
                  <div className={"mt-2"}>
                    <Link
                      href={entry.slug}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="px-4.5 py-2 border border-gray-300 hover:border-gray-400 rounded-full font-semibold transition-colors"
                    >
                      Ler artigo
                    </Link>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>
      
      <ImageLightbox
        images={activeEntry?.images ?? []}
        selectedIndex={slideIndex}
        onSelectIndex={handleSelectIndex}
        altContext={activeEntry?.altContext || activeEntry?.title}
      />
    </>
  );
}
