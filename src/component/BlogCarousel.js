"use client";
import React, { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Calendar, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Top Places to Visit in Meghalaya on Your Next Trip",
    image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp",
    date: "Apr 5, 2026",
    readTime: "5 Min Read",
    slug: "visit-meghalaya"
  },
  {
    id: 2,
    title: "Places to visit in Spiti Valley: A Complete Travel Guide",
    image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp",
    date: "Apr 5, 2026",
    readTime: "5 Min Read",
    slug: "spiti-valley-guide"
  },
  {
    id: 3,
    title: "12 Best Things to Do in Vietnam for Culture & Adventure",
    image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp",
    date: "Apr 9, 2026",
    readTime: "5 Min Read",
    slug: "things-to-do-vietnam"
  },
  {
    id: 4,
    title: "Best Time to Visit Bali: Unlocking Pristine Sunsets",
    image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp",
    date: "Apr 20, 2026",
    readTime: "4 Min Read",
    slug: "visit-bali-best-time"
  }
];

export default function BlogCarousel() {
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
        ? scrollLeft - clientWidth * 0.6 
        : scrollLeft + clientWidth * 0.6;
        
      scrollRef.current.scrollTo({ left: scrollToOffset, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-14 py-12 relative group/section select-none">
      
      {/* Header with Left Accent Border */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="border-l-4 border-[var(--primary)] pl-4 md:pl-6">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-1">
            Related Stories & Blogs
          </h2>
          <p className="text-xs font-medium opacity-70">
            Expert insider insights, detailed packing checklists, and hidden local trails
          </p>
        </div>
        
        <a 
          href="/blogs"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white transition-all duration-300 text-xs font-semibold self-start sm:self-auto"
        >
          Read All Articles
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Slide & Track Area Window */}
      <div className="relative w-full">
        
        {/* Navigation Floating Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-[-15px] top-[50%] -translate-y-1/2 z-20 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100 shadow-md"
          aria-label="Scroll Left"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute right-[-15px] top-[50%] -translate-y-1/2 z-20 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white transition-all duration-300 hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100 shadow-md"
          aria-label="Scroll Right"
        >
          <ChevronRight size={18} />
        </button>

        {/* Swipe Interaction Slider Surface */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing scroll-smooth touch-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-4"
        >
          <div className="flex gap-4 px-0.5">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group/card relative w-[220px] sm:w-[260px] md:w-[280px] aspect-[3/2] rounded-sm overflow-hidden bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/5 shrink-0 shadow-sm hover:border-[var(--primary)]/30 hover:shadow-md transition-all duration-300"
              >
                {/* Background Landscape Image Layer */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover/card:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                  />
                  {/* High Contrast Gradient Protection Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent pointer-events-none" />
                </div>

                {/* Content Overlay Panel */}
                <div className="absolute inset-0 p-4 flex flex-col justify-end pointer-events-none">
                  
                  {/* Metadata Bar */}
                  <div className="flex items-center gap-2 text-[10px] opacity-75 mb-1.5 text-white">
                    <div className="flex items-center gap-1 font-medium">
                      <Calendar size={10} className="text-[var(--primary)]" />
                      <span>{post.date}</span>
                    </div>
                    <div className="w-1 h-1 bg-white/30 rounded-full" />
                    <div className="flex items-center gap-1 font-medium">
                      <Clock size={10} className="text-[var(--primary)]" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Blog Title Text Block */}
                  <h3 className="text-sm md:text-base font-bold tracking-wide line-clamp-2 mb-2 leading-tight text-white">
                    {post.title}
                  </h3>

                  {/* Trigger Link */}
                  <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-[var(--primary)]">
                    <span>Read Article</span>
                    <div className="transform translate-x-0 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform duration-300">
                      <ArrowUpRight size={12} />
                    </div>
                  </div>

                </div>

                {/* Accessibility Link Target */}
                <a href={`/blogs/${post.slug}`} className="absolute inset-0 z-10 cursor-pointer" aria-label={`Read ${post.title}`} />
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}