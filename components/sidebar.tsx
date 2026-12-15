"use client";

import {useState} from 'react';
import Link from 'next/link';
import {NewsletterForm} from './newsletter';
import {appConfigs} from "@/resources/resources";
import {dictionary} from "@/resources/dictionary";
import Image from "next/image";
import resourcesContent from "@/resources/resources-content";
import type {GalleryPreviewItem} from "@/libs/gallery";
import {TemporaryDisplay} from "@/components/temporary-display";

const SIDEBAR_GALLERY_ASPECTS = [
  "aspect-2/3",
  "aspect-square",
  "aspect-2/3",
  "aspect-square",
  "aspect-square",
  "aspect-2/3",
];

type SidebarProps = {
  features?: { title: string; date: string; readTime: string; slug: string; description: string }[];
  topics?: { name: string; count: number }[];
  gallery?: GalleryPreviewItem[];
  author?: { name: string; bio: string; avatar: string | null; slug: string };
  hideAbout?: boolean;
  hideGallery?: boolean;
};

function SidebarAbout({author}: { author?: SidebarProps['author'] }) {
  return (
    <section>
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-6 border-b border-gray-100 pb-2">
        {author ? dictionary.sidebar.aboutAuthor : dictionary.sidebar.about}
      </h3>
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 aspect-square rounded-full flex items-center justify-center overflow-hidden relative shrink-0 bg-transparent">
          {author?.avatar ? (
            <Image src={author.avatar} alt={author.name} width={500} height={500} className="w-full h-full object-contain"/>
          ) : (
            <Image src={"/logo-bloco.png"} alt={"Logo do projeto"} width={500} height={500} className="w-full h-full object-contain"/>
          )}
        </div>
        <div>
          <h4 className="font-bold text-lg leading-tight">{author ? author.name : appConfigs["app-name"]}</h4>
          <p className="text-sm text-gray-500">{author ? dictionary.sidebar.author : dictionary.sidebar.thoughts}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
        {author ? author.bio : dictionary.sidebar.signUp}
      </p>
      {!author && <NewsletterForm variant="compact"/>}
    </section>
  );
}

function SidebarFeatures({features}: { features: NonNullable<SidebarProps['features']> }) {
  if (features.length === 0) return null;
  
  return (
    <section>
      <div>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-6 border-b border-gray-100 pb-2">
          {dictionary.sidebar.features}
        </h3>
        <div className="space-y-6">
          {features
            .toSpliced(3)
            .map((feature, i) => (
              <div key={i} className="group cursor-pointer">
                <Link href={`/${feature.slug}`}>
                  <h4 className="font-bold font-inter text-md leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-3">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wide flex items-center">
                    <span>{feature.date}</span>
                    <span className="mx-2 text-gray-300">•</span>
                    <span className="text-gray-400">{feature.readTime}</span>
                  </div>
                </Link>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

function SidebarTopics({topics}: { topics: NonNullable<SidebarProps['topics']> }) {
  if (topics.length === 0) return null;
  
  return (
    <section>
      <div>
        <div className={"pb-2 mb-6 border-b border-gray-100"}>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide">
            {dictionary.sidebar.topics}
          </h3>
        </div>
        <div className="space-y-3">
          {topics
            .toSorted((a, b) =>
              b.count - a.count ||
              a.name.localeCompare(b.name)
            )
            .toSpliced(5)
            .map((topic, i) => (
              <div key={i} className="group cursor-pointer hover:bg-gray-50 p-2 rounded -mx-2 transition-colors">
                <Link
                  href={`/topic/${topic.name.toLowerCase().replace(' ', '-')}`}
                  className="font-semibold text-sm group-hover:text-blue-600 transition-colors w-full"
                >
                  <div className={"flex items-center justify-between"}>
                    {topic.name}
                    
                    <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full text-nowrap">
                      {topic.count} {topic.count === 1 ? dictionary.sidebar.post : dictionary.sidebar.posts}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

function SidebarResources() {
  return (
    <section>
      <div>
        <div className={"pb-2 mb-6 border-b border-gray-100"}>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide">
            {dictionary.sidebar.resources}
          </h3>
        </div>
        <div className="space-y-3">
          {
            resourcesContent
              .toSorted((a, b) => a[0].localeCompare(b[0]))
              .map((rc, index) => (
                <div
                  key={index}
                  className="group cursor-pointer hover:bg-gray-50 p-2 rounded -mx-2 transition-colors"
                >
                  <Link
                    href={rc[1]}
                    rel={"noreferrer noopener"}
                    target={"_blank"}
                    className="font-semibold text-sm group-hover:text-blue-600 transition-colors w-full"
                  >
                    <div className={"flex items-center justify-between"}>
                      <span className={"line-clamp-1"}>{rc[0]}</span>
                    </div>
                  </Link>
                </div>
              ))
          }
        </div>
      </div>
    </section>
  )
}

function SidebarGallery({gallery}: { gallery: GalleryPreviewItem[] }) {
  if (gallery.length === 0) return null;
  
  const previewItems = gallery.slice(0, 6);
  
  return (
    <section>
      <div>
        <div className={"pb-2 mb-6 border-b border-gray-100"}>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide">
            {dictionary.sidebar.gallery}
          </h3>
        </div>
        
        <div className="space-y-4">
          <div className="columns-2 gap-4">
            {previewItems.map((item, index) => (
              <Link
                key={item.slug}
                href={`/gallery?post=${encodeURIComponent(item.slug)}`}
                title={item.title}
                className="block break-inside-avoid"
              >
                <Image
                  src={item.cover}
                  alt={item.altContext || item.title}
                  width={400}
                  height={600}
                  loading="lazy"
                  className={`mb-4 w-full rounded-lg object-cover ${SIDEBAR_GALLERY_ASPECTS[index] ?? "aspect-square"}`}
                />
              </Link>
            ))}
            
            <div>
              <Link
                href="/gallery"
                className="flex w-full min-w-0 max-w-full items-center justify-center rounded-md px-4 py-3 text-white bg-linear-to-t from-blue-600 to-blue-500 shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-size-[100%_150%] sm:mb-0 sm:w-auto"
              >
                <span className="block min-w-0 truncate">
                  {dictionary.sidebar.checkGallery}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SidebarWrappedBanner() {
  const [isHovered, setIsHovered] = useState(false);
  const [shouldLoadCelebration, setShouldLoadCelebration] = useState(false);
  
  function handleMouseEnter() {
    setShouldLoadCelebration(true);
    setIsHovered(true);
  }
  
  function handleMouseLeave() {
    setIsHovered(false);
  }
  
  return (
    <TemporaryDisplay
      startsAt="2026-12-15T00:00:00"
      expiresAt="2027-01-15T23:59:59"
    >
    <Link
      href={"https://2026.escudo.sabara.app.br"}
      className="relative overflow-hidden aspect-video rounded-lg bg-cover bg-no-repeat bg-center"
      style={{backgroundImage: "url('/opengraph-wrapped.png')"}}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {shouldLoadCelebration && (
        <Image
          src="/success-celebration.gif"
          alt=""
          fill
          unoptimized
          sizes="(min-width: 1024px) 280px, 100vw"
          aria-hidden="true"
          className={`pointer-events-none select-none object-cover transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </Link>
    </TemporaryDisplay>
  );
}

export function Sidebar({
                          features = [],
                          topics = [],
                          gallery = [],
                          author,
                          hideAbout = false,
                          hideGallery = false,
                        }: SidebarProps) {
  return (
    <aside className="w-full lg:w-80 shrink-0 lg:pl-10 lg:border-l border-gray-100 mt-16 lg:mt-0 flex flex-col gap-12">
      <SidebarWrappedBanner/>
      
      {!hideAbout && <SidebarAbout author={author}/>}
      <SidebarFeatures features={features}/>
      <SidebarResources/>
      <SidebarTopics topics={topics}/>
      {!hideGallery && <SidebarGallery gallery={gallery}/>}
    </aside>
  );
}
