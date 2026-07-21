import React from "react";
import DestinationClientPage from "@/component/ExploreDestination/DestinationClientPage";
import { getAllDestinationSlugs } from "@/data/trips";

export async function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;

  return <DestinationClientPage destinationName={slug} />;
}