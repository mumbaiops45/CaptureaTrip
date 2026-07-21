"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "What is Capture a Trip?",
    answer:
      "Capture a Trip is a modern travel community specializing in curated group getaways and solo adventure circuits. We handle the heavy lifting—verified stays, local transport, and immersive itineraries—so you can focus entirely on enjoying the vibe.",
  },
  {
    question: "Who can join Capture a Trip trips?",
    answer:
      "Anyone with a passion for exploration and a great attitude! Our trips are meticulously curated around cohesive age groups to ensure you connect with like-minded travelers who share your rhythm and interests.",
  },
  {
    question: "Can solo travelers join group trips?",
    answer:
      "Absolutely! In fact, the majority of our community signs up solo. It is the perfect environment to step out of your comfort zone, experience total freedom, and leave the trip with an entirely new crew of lifelong besties.",
  },
  {
    question: "What is the group size?",
    answer:
      "We intentionally keep our group sizes intimate—typically ranging between 12 to 18 travelers. This balance guarantees individual flexibility while maintaining an electric, shared group dynamic without feeling crowded.",
  },
  {
    question: "What is included in the trip package?",
    answer:
      "Packages generally include all premium accommodations, internal destination transport, curated local experiences, entry fees for scheduled excursions, and a dedicated Group Captain. Specific inclusions are detailed on each trip's itinerary page.",
  },
  {
    question: "Is it safe to travel with Capture a Trip?",
    answer:
      "Safety is our absolute greenest flag. From heavily vetted accommodations and secure transport routes to experienced Group Captains trained to navigate local environments, we provide a massive safety net so you can explore stress-free.",
  },
  {
    question: "Can I customise my trip itinerary?",
    answer:
      "While our core group itineraries are thoughtfully structured to hit the best hidden gems, we factor in plenty of built-in free time. This allows you the 100% freedom to wander off, try a local cafe, or relax on your own terms.",
  },
  {
    question: "What are the payment options?",
    answer:
      "We support a seamless range of booking options including all major credit cards, debit cards, net banking, and secure UPI transactions. Flexible partial booking deposits are also available to lock in your slot early.",
  },
  {
    question: "How can I contact Capture a Trip for help?",
    answer:
      "You can reach our dedicated support team instantly via our active WhatsApp portal, drop us an email, or call our direct helpline. We offer personalized assistance to resolve any itinerary or booking questions smoothly.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full  mx-auto px-14 py-8">
      {/* Heading Structure with Left Accent Line */}
      <div className="mb-10 border-l-4 border-[var(--primary)] pl-4 md:pl-6">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mb-1">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm font-medium text-gray-600">
          Everything you need to know before packing your bags for the next adventure
        </p>
      </div>

      {/* Accordion Stack with Lighter Primary Theme & Subtle Rounded Corners */}
      <div className="flex flex-col gap-3 max-w-4xl  mx-auto">
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`rounded-md overflow-hidden transition-all duration-200 ${
                isOpen
                  ? "bg-[var(--primary)]/10 shadow-sm"
                  : "bg-[var(--primary)]/5 hover:bg-[var(--primary)]/10"
              }`}
            >
              {/* Accordion Clickable Header */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left select-none cursor-pointer"
              >
                <span
                  className={`text-base md:text-lg font-bold tracking-wide transition-colors duration-200 ${
                    isOpen ? "text-[var(--primary)]" : "text-gray-900"
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-[var(--primary)] transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Collapsible Content Area */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 md:px-5 pb-5 pt-1 text-sm md:text-base leading-relaxed text-gray-700 font-normal">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}