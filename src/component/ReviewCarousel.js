"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const travelReviews = [
  {
    id: 1,
    quote: "Trips with them are just elite. Zero stress, immaculate vibes, and I met my absolute besties on the first night of our Bali group getaway!",
    name: "Michael Gough",
    role: "Group Traveler",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/michael-gouch.png",
  },
  {
    id: 2,
    quote: "Being a girl traveling solo across Meghalaya can feel intimidating, but our Group Captain made us feel safe AF. Best spontaneous choice ever.",
    name: "Anya Sharma",
    role: "Solo Backpacker",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/bonnie-green.png",
  },
  {
    id: 3,
    quote: "Genuinely no 'kebab mein haddi' middleware nonsense. No hidden costs or surprise pricing cuts—just pure, unfiltered adventure in Zanskar.",
    name: "David Lawson",
    role: "Group Backpacker",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/jese-leos.png",
  },
  {
    id: 4,
    quote: "I signed up solo for the Leh-Ladakh circuit and was worried about fitting in. Turns out the age-group matching works perfectly. Elite crowd!",
    name: "Rohan Malhotra",
    role: "Solo Traveler",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/robert-brown.png",
  },
  {
    id: 5,
    quote: "The group dynamics were fire. Our captain didn't just manage the itinerary; they curated the entire mood, the local food trails, and the late-night music jamming.",
    name: "Priya Desai",
    role: "Group Explorer",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/helene-engels.png",
  },
  {
    id: 6,
    quote: "100% freedom with a massive safety net. You can drift off to explore an alley alone or stick with the crew. Best way to experience Spiti Valley.",
    name: "Kabir Mehta",
    role: "Solo Backpacker",
    avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/thomas-lean.png",
  },
];

export default function ReviewCarousel() {
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Swipe Engine Logic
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
        ? scrollLeft - clientWidth
        : scrollLeft + clientWidth;
        
      scrollRef.current.scrollTo({ left: scrollToOffset, behavior: "smooth" });
    }
  };

  return (
    /* Wrapped container inside the primary background tokens */
    <section className="w-full  mx-auto px-6 py-16 relative group/section select-none bg-[var(--primary)]  text-white my-8">
      
      {/* Heading with crisp Left White Border against the primary backing panel */}
      <div className="mb-12 border-l-4 border-white pl-4 md:pl-6">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-1 text-white">
          Stories From Our Happy Travelers
        </h2>
        <p className="text-xs sm:text-sm font-medium text-white/80">
          Swipe or use arrows to read authentic solo and group trip diaries
        </p>
      </div>

      {/* Floating Dark Contrast Navigation Controls */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-[60%] -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/20 border border-white/20 text-white hover:bg-black/40 transition-all duration-300 hidden md:flex items-center justify-center shadow-lg"
        aria-label="Previous review"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-[60%] -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/20 border border-white/20 text-white hover:bg-black/40 transition-all duration-300 hidden md:flex items-center justify-center shadow-lg"
        aria-label="Next review"
      >
        <ChevronRight size={20} />
      </button>

      {/* Swipe/Drag Slider Track Window */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing snap-x snap-mandatory scroll-smooth touch-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-full">
          {travelReviews.map((review) => (
            <div 
              key={review.id} 
              className="w-full shrink-0 snap-center px-4 sm:px-12 md:px-16"
            >
              <figure className="max-w-screen-md mx-auto text-center">
                {/* White/Translucent block quotes layer over primary backdrop */}
                <svg 
                  className="w-10 h-10 text-white mb-6 mx-auto opacity-40" 
                  aria-hidden="true" 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  fill="none" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1"
                  />
                </svg>
                
                {/* Core Testimonial Entry */}
                <blockquote>
                  <p className="text-lg sm:text-xl md:text-2xl italic font-semibold tracking-tight leading-relaxed max-w-2xl mx-auto text-white">
                    "{review.quote}"
                  </p>
                </blockquote>
                
                {/* Meta Row Layout optimized for high-contrast on color backgrounds */}
                <figcaption className="flex items-center justify-center mt-8 space-x-3 rtl:space-x-reverse">
                  <img 
                    className="w-8 h-8 rounded-full object-cover border border-white/20 ring-2 ring-white/30 shadow-md" 
                    src={review.avatar} 
                    alt={`${review.name} profile`} 
                  />
                  <div className="flex items-center divide-x divide-white/30 rtl:divide-x-reverse">
                    <cite className="pe-3 font-bold not-italic text-sm sm:text-base text-white">
                      {review.name}
                    </cite>
                    <cite className="ps-3 text-xs sm:text-sm font-bold tracking-wide uppercase not-italic text-white/90">
                      {review.role}
                    </cite>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}