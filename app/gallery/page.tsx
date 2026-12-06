import React, {Suspense} from "react";
import {Metadata} from "next";
import Base from "@/components/base";
import {AppSidebar} from "@/components/app-sidebar";
import {PageHeading} from "@/components/page-heading";
import {GalleryGrid} from "@/components/gallery-grid";
import {getGalleryEntries} from "@/libs/gallery";
import {appConfigs} from "@/resources/resources";
import {dictionary} from "@/resources/dictionary";

export const metadata: Metadata = {
  title: `${dictionary.gallery.title} | ${appConfigs["app-name"]}`,
  description: dictionary.gallery.description.replace(
    "{{count}}",
    getGalleryEntries().length.toString()
  ),
};

export default function GalleryPage() {
  const galleryEntries = getGalleryEntries();

  return (
    <Base>
      <div className="flex flex-col lg:flex-row">
        <div className="w-full lg:flex-1 lg:pr-16">
          <PageHeading
            title={dictionary.gallery.title}
            description={dictionary.gallery.description.replace(
              "{{count}}",
              galleryEntries.length.toString()
            )}
          />

          <Suspense fallback={null}>
            <GalleryGrid items={galleryEntries}/>
          </Suspense>
        </div>

        <AppSidebar hideGallery={true}/>
      </div>
    </Base>
  );
}
