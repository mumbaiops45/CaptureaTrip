"use client";

import React, { useState } from "react";
import { Shield, Flag, Compass, Receipt, Sparkles, ArrowRight } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Shield,
    tag: "100% Safe",
    title: "Solo is safe.",
    description:
      "Girlies, you're safe AF. No need to wait on fam or besties—just pack and go! Explore stress-free with total freedom.",
  },
  {
    id: 2,
    icon: Flag,
    tag: "Trusted Stays",
    title: "We're the greenest flag.",
    description:
      "We ensure safety with verified stays, reliable transport, and trained guides for a secure, comfy, and hassle-free trip.",
  },
  {
    id: 3,
    icon: Compass,
    tag: "Vibe Leaders",
    title: "Our Group Captains are fire.",
    description:
      "Our awesome trip captains are part-guide, part-friend, and full-time vibe curators making every moment iconic.",
  },
  {
    id: 4,
    icon: Receipt,
    tag: "Direct Pricing",
    title: "No kebab main haddi.",
    description:
      "No middlemen, no hidden fees. Enjoy direct bookings, lower costs, and personalized support for a seamless trip.",
  },
  {
    id: 5,
    icon: Sparkles,
    tag: "Matched Groups",
    title: "Vibe check comes first.",
    description:
      "We customize your trips based on age groups, so you're not stuck vibing to someone else's playlist without permission.",
  },
];

export default function TravelBestie() {
  const [activeId, setActiveId] = useState(1);
  const activeFeature = features.find((f) => f.id === activeId) || features[0];
  const ActiveIcon = activeFeature.icon;

  return (
    <section className="w-full px-14">
      {/* Left-Aligned Header Accent */}
      <div className="border-l-4 border-[var(--primary)] pl-5 mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--primary)]">
          Why Travel With Us
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mt-1">
          Reasons To Make Us Your Travel Bestie
        </h2>
      </div>

      {/* Grid Layout: Smaller Left Menu (4 Cols) + Broader Right Showcase (8 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
        {/* Left Column: Narrower Item List (Spans 4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-2.5">
          {features.map((item) => {
            const IconComponent = item.icon;
            const isActive = item.id === activeId;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`group cursor-pointer p-4 rounded-xl transition-all duration-200 flex items-center justify-between ${
                  isActive
                    ? "bg-[var(--primary)] text-white shadow-md shadow-[var(--primary)]/15 translate-x-1"
                    : "bg-gray-50/80 hover:bg-gray-100/80 text-gray-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white"
                    }`}
                  >
                    <IconComponent size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <span
                      className={`text-[10px] font-bold tracking-wider uppercase block ${
                        isActive ? "text-white/80" : "text-gray-400"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <h3
                      className={`text-sm font-bold ${
                        isActive ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <ArrowRight
                  size={16}
                  className={`transition-transform duration-200 ${
                    isActive
                      ? "opacity-100 translate-x-0 text-white"
                      : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Right Column: Lighter Shade Primary Background (Spans 8 columns) */}
        <div className="lg:col-span-8 flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[var(--primary)]/10 via-[var(--primary)]/5 to-transparent relative overflow-hidden">
          {/* Subtle Background Watermark Icon */}
          <ActiveIcon
            size={280}
            className="absolute -right-12 -bottom-12 opacity-10 text-[var(--primary)] pointer-events-none"
          />

          {/* Top Info Section */}
          <div className="relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[var(--primary)] text-white text-xs font-bold tracking-widest uppercase mb-6">
              {activeFeature.tag}
            </span>
            <div className="p-4 rounded-2xl bg-[var(--primary)]/15 text-[var(--primary)] w-fit mb-6">
              <ActiveIcon size={38} strokeWidth={2} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 tracking-wide leading-tight mb-4">
              {activeFeature.title}
            </h3>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed font-normal max-w-xl">
              {activeFeature.description}
            </p>
          </div>

          {/* Bottom Footer Indicator */}
          <div className="relative z-10 pt-8 border-t border-[var(--primary)]/15 flex items-center justify-between text-xs font-bold text-gray-500 mt-8">
            <span>Reason 0{activeFeature.id} of 05</span>
            <span className="flex items-center gap-1.5 text-[var(--primary)]">
              Hover items to switch <Sparkles size={14} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}