"use client";
import React from 'react';

export default function Hero() {
  return (
    <div className="relative w-full h-[80vh] md:h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-full h-full object-cover opacity-60"
      >
        <source
          src="/15635310_1920_1080_60fps (1).mp4" 
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}