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
      <section className="w-full max-w-7xl mx-auto px-4 py-16">
        {/* Dynamic Main Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            Book with Confidence
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto">
            Every journey is backed by flexible booking terms and reliable ground safety structures.
          </p>
        </div>

        {/* Reconfigured Modern Asymmetrical Grid Track Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {trustFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            
            // Asymmetrical grid column configurations to make the card distribution layout dynamic
            // First 3 items span 2 columns on medium screens; last 2 items span 3 columns on medium screens.
            const gridSpan = index < 3 ? "md:col-span-2" : "md:col-span-3";

            return (
              <div
                key={feature.id}
                className={`group relative flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:from-[var(--primary)]/[0.08] hover:to-transparent hover:border-[var(--primary)]/40 transition-all duration-300 shadow-sm ${gridSpan}`}
              >
                {/* Top Row: Icon Frame + Decorative Badge Component */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[var(--primary)] group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-300">
                    <IconComponent size={24} strokeWidth={1.75} />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 group-hover:border-[var(--primary)]/30 group-hover:text-[var(--primary)] transition-colors duration-300">
                    {feature.badge}
                  </span>
                </div>

                {/* Bottom Row: Context Typography Texts */}
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide mb-1.5 group-hover:text-[var(--primary)] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-normal group-hover:text-gray-300 transition-colors duration-300">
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