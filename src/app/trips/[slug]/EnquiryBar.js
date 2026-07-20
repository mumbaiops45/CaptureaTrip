"use client";

import { useState } from "react";

export default function EnquiryBar({ trip }) {
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [travelers, setTravelers] = useState(1);

  const selectedDate = trip.tripDates[selectedDateIdx];
  const total = selectedDate.price * travelers;

  const handleEnquiry = () => {
    // Wire this up to your enquiry API / CRM
    console.log("Enquiry submitted", {
      trip: trip.slug,
      date: selectedDate.date,
      travelers,
      total,
    });
    alert(
      `Enquiry sent for ${trip.title} on ${selectedDate.date} for ${travelers} traveller(s).`
    );
  };

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm px-4 py-4 sm:px-6 sm:py-5">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Price */}
        <div className="flex items-baseline gap-2 shrink-0">
          <span className="text-2xl font-bold text-primary">
            ₹{selectedDate.price.toLocaleString("en-IN")}
          </span>
          {trip.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{trip.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
          {trip.discountLabel && (
            <span className="text-xs font-semibold text-red-500">
              {trip.discountLabel}
            </span>
          )}
          <span className="text-xs text-gray-500">/ Person</span>
        </div>

        {/* Trip dates */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700 mr-1">
            Trip Dates:
          </span>
          {trip.tripDates.map((d, idx) => (
            <button
              key={d.date}
              onClick={() => setSelectedDateIdx(idx)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === selectedDateIdx
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {d.date}
            </button>
          ))}
        </div>

        {/* Traveler counter */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">
            No. of Travellers
          </span>
          <div className="flex items-center rounded-full border border-gray-200">
            <button
              aria-label="Decrease travellers"
              onClick={() => setTravelers((t) => Math.max(1, t - 1))}
              className="h-8 w-8 flex items-center justify-center text-gray-600 hover:text-primary"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-semibold">
              {travelers}
            </span>
            <button
              aria-label="Increase travellers"
              onClick={() => setTravelers((t) => t + 1)}
              className="h-8 w-8 flex items-center justify-center text-gray-600 hover:text-primary"
            >
              +
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleEnquiry}
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90 transition-opacity"
          >
            Send Enquiry
          </button>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}