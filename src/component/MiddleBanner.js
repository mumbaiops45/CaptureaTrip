import React from "react";
import Image from "next/image";

export default function MiddleBanner() {
  return (
    <div className="relative bg-[var(--secondary)] w-full h-[320px] sm:h-[400px] md:h-[450px] overflow-hidden my-12">
      {/* Background Image Wrapper */}
      <Image
        src="/soloweb.webp" // Update with your specific asset path
        alt="Adventure travel banner background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

    
    </div>
  );
}