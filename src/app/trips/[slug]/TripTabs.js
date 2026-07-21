"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TABS = [
  { key: "itinerary", label: "Itinerary" },
  { key: "inclusions", label: "Inclusions" },
  { key: "notes", label: "Important Notes" },
];

export default function TripTabs({ trip }) {
  const [activeTab, setActiveTab] = useState("itinerary");
  const [openDay, setOpenDay] = useState(1);

  return (
    <div className="w-full space-y-6">
      {/* Top Horizontal Navigation Bar */}
      <div className="flex flex-wrap gap-2 sm:gap-0 bg-gray-100/70 p-1.5 rounded-2xl w-full">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-[120px] text-center px-5 py-3 cursor-pointer text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-[var(--primary)] text-white shadow-md shadow-[var(--primary)]/20"
                  : "bg-[var(--primary)]/10 text-gray-600 hover:text-gray-900 hover:-[var(--primary)]/30"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Full Width Content Area */}
      <div className="w-full">
        {activeTab === "itinerary" && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Itinerary Breakdown
            </h2>
            {trip?.itinerary?.map((day) => {
              const isOpen = openDay === day.day;
              return (
                <div
                  key={day.day}
                  className="rounded-2xl bg-gray-50/80 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenDay(isOpen ? 0 : day.day)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span className="rounded-full bg-[var(--primary)]/10 px-3.5 py-1 text-xs font-bold text-[var(--primary)] shrink-0">
                        Day {day.day}
                      </span>
                      <span className="text-base font-bold text-gray-800">
                        {day.title}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="text-[var(--primary)] shrink-0 font-bold text-lg"
                    >
                      ▾
                    </motion.span>
                  </button>

                  {/* Smooth Accordion Expansion */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1">
                          {day.meals && day.meals.length > 0 && (
                            <div className="mb-4 flex flex-wrap gap-2">
                              {day.meals.map((meal) => (
                                <span
                                  key={meal}
                                  className="rounded-full bg-[var(--primary)] text-white text-xs font-medium px-3.5 py-1"
                                >
                                  {meal}
                                </span>
                              ))}
                            </div>
                          )}
                          <ul className="space-y-3">
                            {day.points?.map((point, i) => (
                              <li
                                key={i}
                                className="text-sm sm:text-base text-gray-700 flex gap-3 leading-relaxed"
                              >
                                <span className="text-[var(--primary)] font-bold shrink-0">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "inclusions" && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              What&apos;s In The Package?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50/60 p-6 rounded-2xl">
                <h3 className="text-base font-bold text-emerald-800 mb-4">
                  Included
                </h3>
                <ul className="space-y-3">
                  {trip?.included?.map((item, i) => (
                    <li key={i} className="text-sm sm:text-base text-gray-700 flex gap-3">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-50/60 p-6 rounded-2xl">
                <h3 className="text-base font-bold text-rose-800 mb-4">
                  Not Included
                </h3>
                <ul className="space-y-3">
                  {trip?.notIncluded?.map((item, i) => (
                    <li key={i} className="text-sm sm:text-base text-gray-700 flex gap-3">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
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
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Important Notes
            </h2>
            <div className="rounded-2xl bg-gray-50/80 p-6">
              <p className="text-sm sm:text-base leading-relaxed text-gray-700 whitespace-pre-line">
                {trip?.notes}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}