"use client";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ArrowUpRight } from "lucide-react";

export default function BlogDetailClient({ blog, related }) {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 md:px-6 py-10">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70 hover:opacity-100 hover:text-[var(--primary)] transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        Back to all blogs
      </Link>

      <div className="flex items-center gap-3 text-xs font-medium opacity-70 mb-3">
        <div className="flex items-center gap-1">
          <Calendar size={12} className="text-[var(--primary)]" />
          <span>{blog.date}</span>
        </div>
        <div className="w-1 h-1 bg-current rounded-full opacity-40" />
        <div className="flex items-center gap-1">
          <Clock size={12} className="text-[var(--primary)]" />
          <span>{blog.readTime}</span>
        </div>
      </div>

      <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-6 leading-tight">
        {blog.title}
      </h1>

      <div className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-8 border border-white/10">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-invert max-w-none">
        {blog.content.map((para, i) => (
          <p key={i} className="text-sm md:text-base leading-relaxed opacity-90 mb-4">
            {para}
          </p>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-16 pt-8 border-t border-white/10">
          <h2 className="text-xl font-black tracking-tight mb-6">
            Related Stories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/blogs/${r.slug}`}
                className="group/card relative aspect-[3/2] rounded-sm overflow-hidden border border-white/5 hover:border-[var(--primary)]/30 transition-all"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-full h-full object-cover transform group-hover/card:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
                <div className="absolute inset-0 p-3 flex flex-col justify-end">
                  <h3 className="text-xs font-bold text-white line-clamp-2 mb-1">
                    {r.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-[var(--primary)]">
                    <span>Read</span>
                    <ArrowUpRight size={10} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}