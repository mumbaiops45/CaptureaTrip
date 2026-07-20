import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllTripSlugs, getTripBySlug } from "@/data/trips";
import EnquiryBar from "./EnquiryBar";
import TripTabs from "./TripTabs";

// Pre-render one page per trip at build time.
export function generateStaticParams() {
  return getAllTripSlugs().map((slug) => ({ slug }));
}

// Set to false if you want unknown slugs to 404 instead of rendering on demand.
export const dynamicParams = true;

export function generateMetadata({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip) return {};
  return {
    title: `${trip.title} | ${trip.duration}`,
    description: trip.notes.slice(0, 150),
  };
}

export default function TripPage({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip) notFound();

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Hero */}
      <div className="relative h-[38vh] min-h-[280px] w-full overflow-hidden">
        <Image
          src={trip.heroImage}
          alt={trip.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 pb-6 max-w-6xl mx-auto w-full">
          <p className="text-primary-200 text-sm font-medium mb-1">
            {trip.destination}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold text-white">
            {trip.title}
          </h1>
          <p className="text-white/80 text-sm mt-1">{trip.duration}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 -mt-8 relative z-10 space-y-6">
        {/* Horizontal enquiry bar */}
        <EnquiryBar trip={trip} />

        {/* Two column layout: tabs (left, smaller) + content (right, larger) */}
        <div className="pt-4">
          <TripTabs trip={trip} />
        </div>
      </div>
    </main>
  );
}