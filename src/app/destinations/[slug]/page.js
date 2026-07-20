import React from "react";
import DestinationClientPage from "@/component/ExploreDestination/DestinationClientPage";
import { convertToSlug } from "@/component/utils";

// Complete array map mirroring your application datasets
const staticDestinations = [
  "Ladakh", "Spiti Valley", "Andaman", "Tawang", "Himachal Pradesh", "Manali", 
  "Kerala", "Uttarakhand", "Rajasthan", "Meghalaya", "Kashmir", "Spain with Ibiza", 
  "Japan", "Vietnam", "Bali", "Thailand", "Sri Lanka", "Nepal", "Bhutan", 
  "Europe", "Maldives", "Singapore", "Almaty", "Egypt", "Northern Lights", 
  "Georgia", "Cambodia", "Malaysia", "Baku", "Oman", "Philippines", "Dubai"
];

// MUST BE EXPORTED: Instructs Next.js on static routes layout parameters for `output: export`
export async function generateStaticParams() {
  return staticDestinations.map((name) => ({
    slug: convertToSlug(name),
  }));
}

// Next.js Server dynamic router node container
export default async function Page({ params }) {
  const { slug } = await params;

  return <DestinationClientPage destinationName={slug} />;
}