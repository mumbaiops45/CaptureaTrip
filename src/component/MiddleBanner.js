import React from "react";
import Image from "next/image";

export default function MiddleBanner({ 
  imgSrc = "/soloweb.webp", 
  altText = "Adventure travel banner background",
  objectFit = "object-cover" // New prop with the default value
}) {
  return (
    <div className="relative  w-full h-[320px] sm:h-[400px] md:h-[450px] overflow-hidden ">
      {/* Background Image Wrapper dynamically receiving prop values */}
      <Image
        src={imgSrc}
        alt={altText}
        fill
        priority
        sizes="100vw"
        className={objectFit} // Dynamic object fit configuration
      />
    </div>
  );
}