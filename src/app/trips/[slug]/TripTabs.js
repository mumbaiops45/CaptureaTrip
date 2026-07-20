"use client";

import { useState } from "react";

const TABS = [
  { key: "itinerary", label: "Itinerary" },
  { key: "inclusions", label: "Inclusions" },
  { key: "notes", label: "Important Notes" },
];

export default function TripTabs({ trip }) {
  const [activeTab, setActiveTab] = useState("itinerary");
  const [openDay, setOpenDay] = useState(1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_2.2fr] gap-6">
      {/* Left column: tab selector */}
      <div className="flex lg:flex-col gap-2 lg:gap-3">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 lg:flex-none text-left rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? "border-primary bg-primary/10 text-primary"
                : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Right column: content */}
      <div className="min-w-0">
        {activeTab === "itinerary" && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Itinerary Breakdown
            </h2>
            {trip.itinerary.map((day) => {
              const isOpen = openDay === day.day;
              return (
                <div
                  key={day.day}
                  className={`rounded-xl border overflow-hidden transition-colors ${
                    isOpen
                      ? "border-primary/40 bg-primary/5"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <button
                    onClick={() => setOpenDay(isOpen ? 0 : day.day)}
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span className="rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold text-primary shrink-0">
                        Day {day.day}
                      </span>
                      <span className="text-sm font-semibold text-gray-800">
                        {day.title}
                      </span>
                    </span>
                    <span
                      className={`text-primary transition-transform shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4">
                      {day.meals && day.meals.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {day.meals.map((meal) => (
                            <span
                              key={meal}
                              className="rounded-full bg-primary text-white text-xs font-medium px-3 py-1"
                            >
                              {meal}
                            </span>
                          ))}
                        </div>
                      )}
                      <ul className="space-y-2">
                        {day.points.map((point, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-700 flex gap-2"
                          >
                            <span className="text-primary">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "inclusions" && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              What&apos;s In The Package?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3">
                  Included
                </h3>
                <ul className="space-y-2">
                  {trip.included.map((item, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-primary shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-red-500 mb-3">
                  Not Included
                </h3>
                <ul className="space-y-2">
                  {trip.notIncluded.map((item, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-red-500 shrink-0">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "notes" && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Important Notes
            </h2>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-line">
                {trip.notes}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}