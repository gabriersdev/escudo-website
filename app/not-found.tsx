import {redirect} from "next/navigation";
import {Metadata} from "next";
import {dictionary} from "@/resources/dictionary";
import {appConfigs} from "@/resources/resources";

export const metadata: Metadata = {
  title: `${dictionary.notFound.metadataTitle} | ${appConfigs["app-name"]}`,
  description: dictionary.notFound.metadataDescription,
}

export default function NotFound() {
  redirect("/ooops");
}
