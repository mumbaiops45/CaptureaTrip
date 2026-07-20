"use client";
import React, { useState, useRef, useEffect } from "react";
import { Globe, Plane, MapPin, Car, ChevronLeft, ChevronRight } from "lucide-react";

const destinationsData = [
  // --- DOMESTIC & WEEKEND COMBINATIONS ---
  { name: "Ladakh", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Spiti Valley", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Andaman", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Tawang", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Himachal Pradesh", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Manali", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Kerala", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Uttarakhand", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Rajasthan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Meghalaya", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Kashmir", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },

  // --- STRICTLY INTERNATIONAL ---
  { name: "Spain with Ibiza", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Japan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Vietnam", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Bali", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Thailand", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Sri Lanka", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Nepal", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Bhutan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Europe", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Maldives", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Singapore", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Almaty", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Egypt", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Northern Lights", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Georgia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Cambodia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Malaysia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Baku", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Oman", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Philippines", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Dubai", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
];

export default function ExploreDestinations() {
  const [activeTab, setActiveTab] = useState("all");
  const scrollRef = useRef(null);

  // Mouse Drag to Scroll State Handling
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const filteredDestinations = destinationsData.filter((dest) => {
    if (activeTab === "international") return dest.isInternational;
    if (activeTab === "domestic") return dest.isDomestic;
    if (activeTab === "weekend") return dest.isWeekend;
    return true;
  });

  const tabs = [
    { id: "all", label: "All", icon: Globe },
    { id: "international", label: "International", icon: Plane },
    { id: "domestic", label: "Domestic", icon: MapPin },
    { id: "weekend", label: "Weekend", icon: Car },
  ];

  // Mouse Drag Events Setup
  const handleMouseDown = (e) => {
    isDown.current = true;
    scrollRef.current.classList.add("active");
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Scroll speed scaling factor
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Click Trigger Action for Arrows
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === "left" ? -clientWidth * 0.6 : clientWidth * 0.6;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-14 py-12 relative group/section">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
        Explore Destinations
      </h2>

      {/* Navigation Filter Tags */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 border backdrop-blur-sm ${
                activeTab === tab.id
                  ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md scale-105"
                  : "bg-white/10 border-white/20 hover:bg-white/20"
              }`}
            >
              <IconComponent size={16} className="shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Carousel Container Wrapper with Navigation Buttons */}
      <div className="relative w-full">
        {/* Navigation Arrow Left */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-[-15px] top-[40%] transform -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 text-gray-800 border border-gray-200 shadow-lg hover:bg-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Navigation Arrow Right */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-[-15px] top-[40%] transform -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 text-gray-800 border border-gray-200 shadow-lg hover:bg-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>

        {/* Scrollable track with drag handles */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing select-none scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-4"
        >
          {/* Strictly Single Row Row Configuration using flex layout */}
          <div className="flex gap-8 px-2">
            {filteredDestinations.map((destination, index) => (
              <div
                key={index}
                className="group flex flex-col items-center shrink-0 w-[120px] sm:w-[140px] md:w-[150px] transition-all duration-300"
              >
                {/* Circular Image Frame */}
                <div className="w-full aspect-square overflow-hidden rounded-full border-4 border-[var(--primary)] transition-all duration-500 ease-out shadow-sm">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out pointer-events-none"
                    loading="lazy"
                  />
                </div>

                {/* Typography Block directly below the Circle */}
                <div className="mt-3 text-center">
                  <h3 className="font-semibold text-sm sm:text-base leading-snug tracking-wide group-hover:text-[var(--primary)] transition-colors duration-300 line-clamp-2">
                    {destination.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fallback View */}
      {filteredDestinations.length === 0 && (
        <div className="text-center py-12 opacity-60">
          No destinations available under this selection.
        </div>
      )}
    </section>
  );
}