import React from "react";
import {Metadata} from "next";
import Link from "next/link";
import Base from "@/components/base";
import {appConfigs} from "@/resources/resources";
import {PageHeading} from "@/components/page-heading";
import RenderVariousPosts from "@/components/render-various-posts";
import {dictionary} from "@/resources/dictionary";

export const metadata: Metadata = {
  title: `${dictionary.notFound.metadataTitle} | ${appConfigs["app-name"]}`,
  description: dictionary.notFound.metadataDescription,
}

export default function NotFound() {
  return (
    <Base>
      <PageHeading
        title={dictionary.notFound.title}
        description={dictionary.notFound.error}
      />
      
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-2 text-blue-700">
        {dictionary.notFound.possibility}{" "}
        <b>{dictionary.notFound.contentUnavailable}</b>{" "}
        {dictionary.notFound.contentMoved}{" "}
        <Link href={"/"} className={"underline"}><b>{dictionary.notFound.continueExploring}</b></Link>.
      </h2>
      
      <section className={"mt-12"}>
        {
          Array.from({length: 15}, (_, i) => i + 1).map((i, _, self) => {
            return (
              <span className={"block"} key={i}>
                {Math.round(self.length / 2) === i ? dictionary.notFound.error : "."}
              </span>
            )
          })
        }
      </section>
      
      <section className={"mt-16 mb-12"}>
        <span className="font-medium text-blue-700">
          {dictionary.notFound.latestPosts}
        </span>
        
        <RenderVariousPosts/>
      </section>
    </Base>
  )
}
