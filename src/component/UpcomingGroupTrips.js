"use client";
import { useState, useRef } from "react";
import { Hourglass, CalendarDays, Sparkles, ArrowRight } from "lucide-react";

const tags = [
  "All",
  "Spain with Ibiza",
  "Leh",
  "Greece",
  "Spiti Valley",
  "Meghalaya",
  "Kedarnath",
  "Almaty",
  "Bhutan",
];

const trips = [
  {
    tag: "Spain with Ibiza",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "9 nights / 10 days",
    title: "Spain with Ibiza & La Tomatina",
    price: "179,999",
    original: "189,999",
    off: "10,000 Off",
    dates: ["Aug 20"],
    goodies: false,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "6 nights / 7 days",
    title: "Zanskar Valley 6N 7D",
    price: "24,999",
    original: "27,999",
    off: "3,000 Off",
    dates: ["Jul 24", "Aug 7", "Aug 21", "Sep 4", "Sep 18"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "6 nights / 7 days",
    title: "7 Days Leh to Leh with Turtuk",
    price: "22,999",
    original: "25,999",
    off: "3,000 Off",
    dates: ["Jul 25", "Aug 1", "Aug 8", "Aug 15", "Aug 22"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "7 nights / 8 days",
    title: "8 days Leh to Leh with Turtuk & Tso Moriri",
    price: "25,999",
    original: "28,999",
    off: "3,000 Off",
    dates: ["Jul 23", "Jul 30", "Aug 6", "Aug 13", "Aug 20"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "7 nights / 8 days",
    title: "8 Days Leh to Leh Tour Package With Umling La",
    price: "26,999",
    original: "29,999",
    off: "3,000 Off",
    dates: ["Jul 23", "Jul 30", "Aug 4", "Aug 6", "Aug 13"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "9 nights / 10 days",
    title: "9 Days Delhi to Leh With Umling La",
    price: "31,999",
    original: "34,999",
    off: "3,000 Off",
    dates: ["Jul 25", "Aug 8", "Aug 16", "Aug 22", "Sep 5"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "10 nights / 11 days",
    title: "10 Days Delhi Leh Delhi with Umling La",
    price: "39,999",
    original: "41,999",
    off: "2,000 Off",
    dates: ["Jul 23", "Aug 1", "Aug 10", "Aug 19", "Aug 28"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "10 nights / 11 days",
    title: "11 Days Delhi Leh Srinagar with Umling La Road trip",
    price: "39,999",
    original: "41,999",
    off: "2,000 Off",
    dates: ["Jul 22", "Aug 9", "Aug 27", "Sep 14", "Oct 2"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "10 nights / 11 days",
    title: "11 Days Srinagar Leh Delhi with Umling La",
    price: "39,999",
    original: "42,999",
    off: "3,000 Off",
    dates: ["Aug 2", "Aug 20", "Sep 7", "Sep 25", "Jun 26"],
    goodies: true,
  },
  {
    tag: "Leh",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "5 nights / 6 days",
    title: "Leh with Nubra & Pangong (5N 6D)",
    price: "17,999",
    original: "20,999",
    off: "3,000 Off",
    dates: [],
    goodies: true,
  },
  {
    tag: "Greece",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "7 nights / 8 days",
    title: "8 Days Greece Tour Package",
    price: null,
    original: null,
    off: null,
    dates: [],
    goodies: false,
  },
  {
    tag: "Spiti Valley",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "6 nights / 7 days",
    title: "Winter Spiti Trip",
    price: "18,999",
    original: "20,999",
    off: "2,000 Off",
    dates: ["Oct 17", "Oct 31", "Nov 21"],
    goodies: true,
  },
  {
    tag: "Spiti Valley",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "7 nights / 8 days",
    title: "Spiti Valley Bike Trip With Lepcha La Pass",
    price: "26,999",
    original: "31,999",
    off: "5,000 Off",
    dates: ["Jul 24", "Jul 31", "Aug 7", "Aug 14", "Aug 21"],
    goodies: true,
  },
  {
    tag: "Spiti Valley",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "4 nights / 5 days",
    title: "Spiti Valley with Chandra Taal (Short Circuit)",
    price: "16,999",
    original: "19,999",
    off: "3,000 Off",
    dates: ["Jul 23", "Jul 30", "Aug 6", "Aug 13", "Aug 27"],
    goodies: true,
  },
  {
    tag: "Meghalaya",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "5 nights / 6 days",
    title: "Meghalaya Backpacking - 6 Days Road Trip",
    price: "22,999",
    original: "24,999",
    off: "2,000 Off",
    dates: ["Aug 15", "Aug 22", "Sep 5", "Sep 12", "Sep 19"],
    goodies: false,
  },
  {
    tag: "Kedarnath",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "3 nights / 4 days",
    title: "Kedarnath Luxury 3N 4D",
    price: null,
    original: null,
    off: null,
    dates: [],
    goodies: false,
  },
  {
    tag: "Almaty",
    image: "/upcommingGropuTrip\\frame-5760-webp-f3b2f0171d-1751532307172.webp",
    duration: "5 nights / 6 days",
    title: "Almaty Tour Package",
    price: "54,999",
    original: "59,999",
    off: "5,000 Off",
    dates: [],
    goodies: false,
  },
];

function TripCard({ trip }) {
  return (
    <div className="group shrink-0 w-[300px] sm:w-[320px] bg-white overflow-hidden select-none border border-black/[0.06] hover:border-[var(--primary)]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18)]">
      {/* Image */}
      <div className="relative h-[220px] w-full overflow-hidden">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          draggable={false}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Top row: goodies + off */}
        <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-4">
          {trip.goodies ? (
            <span className="flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              <Sparkles size={12} className="text-[var(--primary)]" />
              Free Goodies
            </span>
          ) : (
            <span />
          )}
          {trip.off && (
            <span className="bg-[var(--primary)] text-white text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              {trip.off}
            </span>
          )}
        </div>

        {/* Duration pill on image bottom */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
          <Hourglass size={13} />
          <span className="text-[12px] font-medium tracking-wide">
            {trip.duration}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-4">
        <h4 className="leading-snug line-clamp-2 min-h-[44px] tracking-tight">
          {trip.title}
        </h4>

        <div className="flex items-end justify-between pt-3 border-t border-black/[0.07]">
          <div>
            {trip.price ? (
              <div className="flex items-baseline gap-2">
                <span className="text-[21px] font-extrabold text-black tracking-tight">
                  ₹{trip.price}
                </span>
                {trip.original && (
                  <span className="text-[13px] text-black/35 line-through">
                    ₹{trip.original}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[13px] text-black/40 font-medium">
                Price on request
              </span>
            )}
          </div>

          <div className="w-9 h-9 flex items-center justify-center bg-black/[0.04] group-hover:bg-[var(--primary)] transition-colors duration-300">
            <ArrowRight
              size={16}
              className="text-black/60 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300"
            />
          </div>
        </div>

        {trip.dates.length > 0 && (
          <div className="flex items-start gap-1.5 text-[11.5px] text-black/50 -mt-1">
            <CalendarDays size={13} className="shrink-0 mt-[1px]" />
            <span className="leading-relaxed">{trip.dates.join(", ")}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function UpcomingGroupTrips() {
  const [activeTag, setActiveTag] = useState("All");
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const filteredTrips =
    activeTag === "All" ? trips : trips.filter((t) => t.tag === activeTag);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const dx = e.pageX - startX.current;
    scrollRef.current.scrollLeft = scrollLeftStart.current - dx;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <section className="w-full py-12 px-14">
      <h2 className="mb-6">Upcoming Group Trips</h2>

      {/* Tags - full width, square */}
      <div className="w-full flex overflow-x-auto mb-8 border border-black/10 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`flex-1 shrink-0 min-w-fit text-center px-6 py-3.5 text-sm font-semibold whitespace-nowrap border-r border-black/10 last:border-r-0 transition-colors ${
              activeTag === tag
                ? "bg-[var(--primary)] text-white"
                : "bg-white text-black/60 hover:bg-black/[0.03]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="flex gap-5 overflow-x-auto cursor-grab active:cursor-grabbing scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {filteredTrips.length > 0 ? (
          filteredTrips.map((trip, idx) => <TripCard key={idx} trip={trip} />)
        ) : (
          <p className="text-black/50 text-sm py-10">No trips available.</p>
        )}
      </div>
    </section>
  );
}