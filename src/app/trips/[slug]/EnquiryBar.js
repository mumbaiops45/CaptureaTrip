"use client";

import { useState } from "react";
import { MessageCircle, Send, Calendar, Users } from "lucide-react";

export default function EnquiryBar({ trip }) {
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [travelers, setTravelers] = useState(1);

  // Fallbacks in case trip/tripDates are missing
  const tripDates = trip?.tripDates || [];
  const selectedDate = tripDates[selectedDateIdx] || { price: trip?.price || 0, date: "Flexible" };
  const basePrice = selectedDate.price || trip?.price || 0;
  const total = basePrice * travelers;

  const handleEnquiry = () => {
    console.log("Enquiry submitted", {
      trip: trip?.slug,
      date: selectedDate.date,
      travelers,
      total,
    });
    alert(
      `Enquiry sent for ${trip?.title || "this trip"} on ${selectedDate.date} for ${travelers} traveller(s). Total: ₹${total.toLocaleString("en-IN")}`
    );
  };

  return (
    <div className="w-full mt-6 sm:mt-10 bg-white border border-gray-100 rounded-xl shadow-xl shadow-black/5 p-5 sm:p-6 transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        
        {/* Pricing Info */}
        <div className="flex flex-col gap-1 shrink-0 border-b lg:border-b-0 pb-4 lg:pb-0 border-gray-100">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Starting From
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[var(--primary)] tracking-tight">
              ₹{basePrice.toLocaleString("en-IN")}
            </span>
            {trip?.originalPrice && (
              <span className="text-sm text-gray-400 line-through font-medium">
                ₹{trip.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
            <span className="text-xs text-gray-500 font-medium">/ person</span>
          </div>
          {trip?.discountLabel && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md w-fit mt-0.5">
              {trip.discountLabel}
            </span>
          )}
        </div>

        {/* Date Selection */}
        {tripDates.length > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <Calendar size={14} className="text-[var(--primary)]" />
              <span>Select Trip Date:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tripDates.map((d, idx) => {
                const isActive = idx === selectedDateIdx;
                return (
                  <button
                    key={d.date || idx}
                    type="button"
                    onClick={() => setSelectedDateIdx(idx)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 border ${
                      isActive
                        ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md shadow-[var(--primary)]/20 scale-105"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300"
                    }`}
                  >
                    {d.date}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Traveler Counter */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <Users size={14} className="text-[var(--primary)]" />
            <span>Travellers:</span>
          </div>
          <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50/50 p-1 w-fit">
            <button
              type="button"
              aria-label="Decrease travellers"
              onClick={() => setTravelers((t) => Math.max(1, t - 1))}
              className="h-8 w-8 rounded-md flex items-center justify-center bg-white text-gray-700 shadow-sm border border-gray-200 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-colors font-bold text-base"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-bold text-gray-800">
              {travelers}
            </span>
            <button
              type="button"
              aria-label="Increase travellers"
              onClick={() => setTravelers((t) => t + 1)}
              className="h-8 w-8 rounded-md flex items-center justify-center bg-white text-gray-700 shadow-sm border border-gray-200 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-colors font-bold text-base"
            >
              +
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 pt-2 lg:pt-0">
          <button
            type="button"
            onClick={handleEnquiry}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] text-white px-6 py-3 text-sm font-bold shadow-lg shadow-[var(--primary)]/25 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Send size={15} />
            <span>Send Enquiry</span>
          </button>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-500 bg-emerald-500/5 px-5 py-2.5 text-sm font-bold text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>

      </div>

      {/* Dynamic Summary Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span>
          Selected Date: <strong className="text-gray-800">{selectedDate.date}</strong>
        </span>
        <span>
          Total Estimated Cost: <strong className="text-[var(--primary)] text-sm font-extrabold">₹{total.toLocaleString("en-IN")}</strong>
        </span>
      </div>
    </div>
  );
}