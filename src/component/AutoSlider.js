"use client"
import React, { useState, useEffect } from "react";
import Image from "next/image";

const sliderImages = [
  "/offer/SpainWebBanner-2-new.webp",
  "/offer/ZamnaWebBanner.webp"
];

export default function FullWidthSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Timer sets the transition speed (1000ms = 1 second)
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === sliderImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full relative overflow-hidden h-[40vh] sm:h-[50vh] md:h-[65vh] lg:h-[50vh] bg-gray-900">
      
      {/* Sliding Track container */}
      <div 
        className="flex h-full w-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {sliderImages.map((imgSrc, index) => (
          <div key={index} className="w-full h-full relative shrink-0">
            <Image
              src={imgSrc}
              alt={`Slide ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-fill"
            />
          </div>
        ))}
      </div>

      {/* Optional: Dot indicators at the bottom center */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === index ? "w-6 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
    </div>
  );
}