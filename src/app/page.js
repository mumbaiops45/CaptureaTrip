import Image from "next/image";
import Hero from "@/component/Hero";
import ExploreDestinations from "@/component/ExploreDestinations";
import MiddleBanner from "@/component/MiddleBanner";
import UpcomingGroupTrips from "@/component/UpcomingGroupTrips";
import TrendingDestinations from "@/component/TrendingDestinations";
import AutoSlider from "@/component/AutoSlider";
import ConfidenceBanner from "@/component/ConfidenceBanner";
import TravelMomentsCarousel from "@/component/TravelMomentsCarousel";
import TravelBestie from "@/component/TravelBestie";
import ReviewCarousel from "@/component/ReviewCarousel";
import FAQSection from "@/component/FAQSection";
import BlogCarousel from "@/component/BlogCarousel";

export default function Home() {
  return (
    <div>
      <Hero />
      <ExploreDestinations />
      <MiddleBanner />
      <UpcomingGroupTrips />
      <AutoSlider />
      <ConfidenceBanner />
      <TrendingDestinations />
      <TravelMomentsCarousel />
      <TravelBestie />
      <ReviewCarousel />
      <FAQSection />
      <BlogCarousel />
      <MiddleBanner
        imgSrc="/cat-care-website-new.webp"
        objectFit="object-contain"
        altText="cat-care-website-new.webp"
      />
    </div>
  );
}