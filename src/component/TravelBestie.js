"use client";
import React from "react";
import { Shield, Flag, Compass, Receipt, Sparkles } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Shield,
    title: "Solo is safe.",
    description: "Girlies, you're safe AF. No need to wait on fam or besties—just pack and go! Explore stress-free with 100% freedom!",
  },
  {
    id: 2,
    icon: Flag,
    title: "We're the greenest flag.",
    description: "We ensure safety with verified stays, reliable transport, and trained guides for a secure, comfy, and hassle-free trip.",
  },
  {
    id: 3,
    icon: Compass,
    title: "Our Group Captains are fire.",
    description: "Our awesome trip captains are part-guide, part-friend, and full time vibe curators.",
  },
  {
    id: 4,
    icon: Receipt,
    title: "No kebab main haddi.",
    description: "No middlemen, no hidden fees. Enjoy direct bookings, lower costs, and personalized support for a seamless and affordable trip.",
  },
  {
    id: 5,
    icon: Sparkles,
    title: "Vibe check comes first.",
    description: "We customize your trips based on age groups, so you're not stuck vibing to someone else's playlist without permission.",
  },
];

export default function TravelBestie() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16">
      {/* Title Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight  mb-3">
          Reasons To Make Us Your Travel Bestie
        </h2>
        <div className="w-16 h-1 bg-[var(--primary)] mx-auto rounded-full" />
      </div>

      {/* Balanced, Modern Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {features.map((item, index) => {
          const IconComponent = item.icon;
          
          // Row 1 (first 3 items): takes 2 columns each out of 6
          // Row 2 (last 2 items): takes 3 columns each out of 6 for a balanced look
          const gridSpan = index < 3 ? "md:col-span-2" : "md:col-span-3";

          return (
            <div
              key={item.id}
              className={`group flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:border-[var(--primary)]/30 hover:from-[var(--primary)]/[0.04] transition-all duration-300 ${gridSpan}`}
            >
              {/* Icon Container with Primary highlights */}
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                  <IconComponent size={22} strokeWidth={1.75} />
                </div>
              </div>

              {/* Text Layout Content */}
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[var(--primary)] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-normal group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}