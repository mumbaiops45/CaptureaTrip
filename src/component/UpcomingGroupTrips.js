"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { Hourglass, CalendarDays, Sparkles, ArrowRight } from "lucide-react";
import { getUpcomingTrips, getUpcomingTripTags } from "@/data/trips";

function TripCard({ trip }) {
  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group shrink-0 w-[300px] sm:w-[320px] bg-white overflow-hidden select-none border border-black/[0.06] hover:border-[var(--primary)]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18)] block"
    >
      <div className="relative h-[220px] w-full overflow-hidden">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-4">
          {trip.goodies ? (
            <span className="flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              <Sparkles size={12} className="text-[var(--primary)]" />
              Free Goodies
            </span>
          ) : <span />}
          {trip.off && (
            <span className="bg-[var(--primary)] text-white text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              {trip.off}
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
          <Hourglass size={13} />
          <span className="text-[12px] font-medium tracking-wide">{trip.duration}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <h4 className="leading-snug line-clamp-2 min-h-[44px] tracking-tight font-bold text-black">
          {trip.title}
        </h4>

        <div className="flex items-end justify-between pt-3 border-t border-black/[0.07]">
          <div>
            {trip.price ? (
              <div className="flex items-baseline gap-2">
                <span className="text-[21px] font-extrabold text-black tracking-tight">₹{trip.price.toLocaleString("en-IN")}</span>
                {trip.originalPrice && (
                  <span className="text-[13px] text-black/35 line-through">₹{trip.originalPrice.toLocaleString("en-IN")}</span>
                )}
              </div>
            ) : (
              <span className="text-[13px] text-black/40 font-medium">Price on request</span>
            )}
          </div>

          <div className="w-9 h-9 flex items-center justify-center bg-black/[0.04] group-hover:bg-[var(--primary)] transition-colors duration-300">
            <ArrowRight size={16} className="text-black/60 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300" />
          </div>
        </div>

        {trip.dates.length > 0 && (
          <div className="flex items-start gap-1.5 text-[11.5px] text-black/50 -mt-1">
            <CalendarDays size={13} className="shrink-0 mt-[1px]" />
            <span className="leading-relaxed">{trip.dates.join(", ")}</span>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function UpcomingGroupTrips() {
  const [activeTag, setActiveTag] = useState("All");
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const upcomingTrips = getUpcomingTrips();
  const tags = getUpcomingTripTags();

  const filteredTrips =
    activeTag === "All"
      ? upcomingTrips
      : upcomingTrips.filter((t) => t.destinationTag === activeTag);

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

      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="flex gap-5 overflow-x-auto cursor-grab active:cursor-grabbing scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {filteredTrips.length > 0 ? (
          filteredTrips.map((trip) => <TripCard key={trip.slug} trip={trip} />)
        ) : (
          <p className="text-black/50 text-sm py-10">No trips available.</p>
        )}
      </div>
    </section>
  );
}