"use client";
import React, { useRef } from "react";
import { Play, Heart, ChevronLeft, ChevronRight } from "lucide-react";

const travelReels = [
  { id: 1, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "12.4k", location: "Ibiza, Spain" },
  { id: 2, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "8.9k", location: "Leh, Ladakh" },
  { id: 3, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "24.1k", location: "Zanskar Valley" },
  { id: 4, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "15.3k", location: "Meghalaya" },
  { id: 5, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "19.6k", location: "Spiti Valley" },
  { id: 6, thumbnail: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", likes: "31.2k", location: "Bali, Indonesia" },
];

export default function TravelMomentsCarousel() {
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    scrollRef.current.classList.add("active");
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => { isDown.current = false; };
  const handleMouseUp = () => { isDown.current = false; };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollToOffset = direction === "left" 
        ? scrollLeft - clientWidth * 0.7 
        : scrollLeft + clientWidth * 0.7;
        
      scrollRef.current.scrollTo({ left: scrollToOffset, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-14 py-16 relative group/section">
      {/* Title Area matched to Primary Identity Theme */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-black tracking-tight flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center shadow-sm">
            <Play size={20} fill="currentColor" className="ml-0.5" />
          </div>
          Travel Moments
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 mt-2">
          Swipe or click arrows to explore traveler diaries
        </p>
      </div>

      {/* Carousel Track Wrapper */}
      <div className="relative w-full">
        
        {/* Floating Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-[-15px] top-[50%] -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/95 text-gray-800 shadow-md border border-gray-100 hover:bg-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Floating Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-[-15px] top-[50%] -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/95 text-gray-800 shadow-md border border-gray-100 hover:bg-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>

        {/* Swipe & Drag Interactive Window */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing select-none scroll-smooth touch-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-4"
        >
          {/* Linear Track Layer */}
          <div className="flex gap-5 px-1">
            {travelReels.map((reel) => (
              <div
                key={reel.id}
                className="group relative w-[180px] sm:w-[220px] md:w-[240px] aspect-[9/16]  overflow-hidden bg-gray-900 border border-white/5 shrink-0 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[var(--primary)]/30"
              >
                {/* 9:16 Portrait Image Layer */}
                <img
                  src={reel.thumbnail}
                  alt={reel.location}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                />

                {/* Ambient Dimming Bottom Shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                {/* Centered Hover Play UI containing Primary Hex Tokens */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="p-3.5 rounded-full bg-[var(--primary)] text-white shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300 border border-white/20">
                    <Play size={18} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>

                {/* Floating Top Mini Media Indicator */}
                <div className="absolute top-3 left-3 p-1.5 rounded-lg bg-black/40 backdrop-blur-sm text-white border border-white/10">
                  <Play size={10} fill="currentColor" />
                </div>

                {/* Typography metadata */}
                <div className="absolute bottom-4 left-0 right-0 px-4 text-white flex flex-col gap-0.5 pointer-events-none">
                  <span className="text-xs font-semibold tracking-wide text-gray-200 truncate">
                    @{reel.location.toLowerCase().replace(/\s+/g, "")}
                  </span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-gray-400 font-medium truncate">{reel.location}</span>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-white bg-[var(--primary)] px-2 py-0.5 rounded-full shadow-sm shrink-0">
                      <Heart size={9} fill="currentColor" />
                      {reel.likes}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}