import React from "react";
import { ShieldCheck, CreditCard, XCircle, CalendarRange, Headphones } from "lucide-react";

const trustFeatures = [
  {
    id: 1,
    title: "Secure Your Spot",
    description: "Book early by paying just 20% upfront of the total trip cost.",
    icon: ShieldCheck,
    badge: "20% Deposit",
  },
  {
    id: 2,
    title: "Zero-Cost EMI",
    description: "Split your travel expenses easily with hassle-free no-cost EMI plans.",
    icon: CreditCard,
    badge: "0% Interest",
  },
  {
    id: 3,
    title: "Free Cancellation",
    description: "Get full peace of mind with risk-free cancellations on our group trips.",
    icon: XCircle,
    badge: "Risk Free",
  },
  {
    id: 4,
    title: "Flexible Rescheduling",
    description: "Change your dates or swap itineraries anytime at no extra charges.",
    icon: CalendarRange,
    badge: "No Fees",
  },
  {
    id: 5,
    title: "24*7 Ground Support",
    description: "Travel safely with our experienced, certified & trained Trip Captains.",
    icon: Headphones,
    badge: "Always On",
  },
];

export default function ConfidenceBanner() {
  return (
    <section className="w-full px-14 py-12">
      {/* Left-Aligned Header with Primary Accent Border */}
      <div className="border-l-4 border-[var(--primary)] pl-5 mb-10">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mb-2">
          Book with Confidence
        </h2>
        <p className="text-sm md:text-base text-gray-600 max-w-2xl leading-relaxed">
          Every journey is backed by flexible booking terms and reliable ground safety structures.
        </p>
      </div>

      {/* Asymmetrical Grid Track Layout */}
      <div className="grid grid-cols-1 md:grid-cols-6 w-full">
        {trustFeatures.map((feature, index) => {
          const IconComponent = feature.icon;

          // Asymmetrical grid column layout
          const gridSpan = index < 3 ? "md:col-span-2" : "md:col-span-3";

          return (
            <div
              key={feature.id}
              className={`group relative flex flex-col justify-between p-7 bg-gray-50/80 hover:bg-[var(--primary)] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[var(--primary)]/20 hover:-translate-y-1 ${gridSpan}`}
            >
              {/* Top Row: Icon Frame + Decorative Badge Component */}
              <div className="flex items-start justify-between mb-8">
                <div className="p-3.5 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
                  <IconComponent size={26} strokeWidth={2} />
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-gray-200/60 text-gray-600 group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                  {feature.badge}
                </span>
              </div>

              {/* Bottom Row: Typography Texts */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 tracking-wide mb-2 group-hover:text-white transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal group-hover:text-white/90 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}