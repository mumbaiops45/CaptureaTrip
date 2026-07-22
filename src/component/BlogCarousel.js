"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/blogs";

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
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollToOffset =
        direction === "left"
          ? scrollLeft - clientWidth * 0.6
          : scrollLeft + clientWidth * 0.6;

      scrollRef.current.scrollTo({ left: scrollToOffset, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-14 py-12 relative group/section select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="border-l-4 border-[var(--primary)] pl-4 md:pl-6">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-1">
            Related Stories & Blogs
          </h2>
          <p className="text-xs font-medium opacity-70">
            Expert insider insights, detailed packing checklists, and hidden local trails
          </p>
        </div>

        {/* Fixed: Added missing <Link> opening tag */}
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white transition-all duration-300 text-xs font-semibold self-start sm:self-auto"
        >
          Read All Articles
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="relative w-full">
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

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="w-full overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing scroll-smooth touch-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-4"
        >
          <div className="flex gap-4 px-0.5">
            {blogs.map((post) => (
              <article
                key={post.id}
                className="group/card relative w-[220px] sm:w-[260px] md:w-[280px] aspect-[3/2] rounded-sm overflow-hidden bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/5 shrink-0 shadow-sm hover:border-[var(--primary)]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover/card:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent pointer-events-none" />
                </div>

                <div className="absolute inset-0 p-4 flex flex-col justify-end pointer-events-none">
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

                  <h3 className="text-sm md:text-base font-bold tracking-wide line-clamp-2 mb-2 leading-tight text-white">
                    {post.title}
                  </h3>

                  <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-[var(--primary)]">
                    <span>Read Article</span>
                    <div className="transform translate-x-0 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform duration-300">
                      <ArrowUpRight size={12} />
                    </div>
                  </div>
                </div>

                <Link
                  href={`/blogs/${post.slug}`}
                  className="absolute inset-0 z-10 cursor-pointer"
                  aria-label={`Read ${post.title}`}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}