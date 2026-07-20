import Image from "next/image";
import Hero from "@/component/Hero";
import ExploreDestinations from "@/component/ExploreDestinations";
import MiddleBanner from "@/component/MiddleBanner";
import UpcomingGroupTrips from "@/component/UpcomingGroupTrips";
import AutoSlider from "@/component/AutoSlider";
import ConfidenceBanner from "@/component/ConfidenceBanner";
export default function Home() {
  return (
    <div >
   <Hero />
   <ExploreDestinations />
   <MiddleBanner />
   <UpcomingGroupTrips />
   <AutoSlider />
   <ConfidenceBanner />
    </div>
  );
}
