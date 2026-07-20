"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { Hourglass, CalendarDays, Sparkles, ArrowRight } from "lucide-react";

const trips = [
  // ==========================================
  // LADAKH (Tag: "Leh")
  // ==========================================
  { tag: "Leh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Zanskar Valley 6N 7D", price: "24,999", original: "27,999", off: "3,000 Off", dates: ["Jul 24", "Aug 7", "Aug 21", "Sep 4", "Sep 18"], goodies: true },
  { tag: "Leh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "7 Days Next-Gen Leh to Leh with Turtuk", price: "22,999", original: "25,999", off: "3,000 Off", dates: ["Jul 25", "Aug 1", "Aug 8", "Aug 15"], goodies: true },
  { tag: "Leh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "8 days Leh to Leh with Turtuk & Tso Moriri", price: "25,999", original: "28,999", off: "3,000 Off", dates: ["Jul 23", "Aug 6", "Aug 20"], goodies: true },
  { tag: "Leh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "8 Days Leh Backpacking Tour Package With Umling La", price: "26,999", original: "29,999", off: "3,000 Off", dates: ["Jul 30", "Aug 13"], goodies: true },

  // ==========================================
  // SPITI VALLEY
  // ==========================================
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Winter Spiti Trip", price: "18,999", original: "20,999", off: "2,000 Off", dates: ["Oct 17", "Oct 31", "Nov 21"], goodies: true },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Spiti Valley Bike Trip With Lepcha La Pass", price: "26,999", original: "31,999", off: "5,000 Off", dates: ["Jul 24", "Jul 31", "Aug 7"], goodies: true },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Spiti Valley with Chandra Taal (Short Circuit)", price: "16,999", original: "19,999", off: "3,000 Off", dates: ["Jul 23", "Jul 30", "Aug 6"], goodies: true },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Spiti Explorers Circuit via Kinnaur", price: "23,500", original: "26,000", off: "2,500 Off", dates: ["Aug 14", "Sep 11"], goodies: false },

  // ==========================================
  // ANDAMAN
  // ==========================================
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Exotic Andaman Island Hopping Getaway", price: "24,999", original: "28,999", off: "4,000 Off", dates: ["Oct 10", "Nov 14", "Dec 05"], goodies: true },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Havelock & Neil Island Luxury Escape", price: "19,500", original: "22,000", off: "2,500 Off", dates: ["Oct 18", "Nov 22"], goodies: false },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Andaman Scuba Diving Backpacking Expedition", price: "29,999", original: "34,999", off: "5,000 Off", dates: ["Nov 08", "Dec 12"], goodies: true },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Port Blair & Baratang Caves Exploration", price: "21,000", original: null, off: null, dates: ["Oct 24"], goodies: false },

  // ==========================================
  // TAWANG
  // ==========================================
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Arunachal Frontier: Tawang Valley Road Trip", price: "26,500", original: "29,500", off: "3,000 Off", dates: ["Oct 14", "Nov 07"], goodies: true },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Sela Pass to Tawang Offbeat Expedition", price: "29,000", original: "32,000", off: "3,000 Off", dates: ["Oct 22", "Nov 19"], goodies: false },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tawang Monastery & Bum La Pass Special", price: "22,999", original: null, off: null, dates: ["Nov 12"], goodies: true },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Complete Western Arunachal & Tawang Circuit", price: "34,000", original: "38,000", off: "4,000 Off", dates: ["Dec 03"], goodies: false },

  // ==========================================
  // HIMACHAL PRADESH
  // ==========================================
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Parvati Valley Trek & Kasol Cafe Trail", price: "11,499", original: "13,499", off: "2,000 Off", dates: ["Aug 12", "Aug 26", "Sep 09"], goodies: true },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Dharamshala, Bir Billing & Mcleodganj Caravan", price: "14,999", original: "16,999", off: "2,000 Off", dates: ["Aug 19", "Sep 16"], goodies: false },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Tirthan Valley & Jibhi Nature Retreat", price: "12,000", original: "14,000", off: "2,000 Off", dates: ["Sep 02", "Sep 23"], goodies: true },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Dalhousie & Khajjiar Offbeat Loop", price: "17,500", original: null, off: null, dates: ["Oct 04"], goodies: false },

  // ==========================================
  // MANALI
  // ==========================================
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Manali & Solang Valley Adventure Escape", price: "8,999", original: "10,999", off: "2,000 Off", dates: ["Aug 14", "Sep 04", "Sep 18"], goodies: true },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Old Manali Riverside Backpackers Journey", price: "10,500", original: "12,500", off: "2,000 Off", dates: ["Aug 21", "Sep 11"], goodies: false },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Manali Weekend Basecamp & Jogini Falls Trek", price: "6,999", original: null, off: null, dates: ["Sep 25"], goodies: true },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Manali to Atal Tunnel & Sissu Day Explorer", price: "11,999", original: "13,999", off: "2,000 Off", dates: ["Oct 02"], goodies: false },

  // ==========================================
  // KERALA
  // ==========================================
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Munnar Hills & Alleppey Houseboat Classic", price: "16,999", original: "19,999", off: "3,000 Off", dates: ["Sep 12", "Oct 10", "Nov 14"], goodies: true },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Wayanad Rainforest & Varkala Cliff Explorer", price: "19,500", original: "22,500", off: "3,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Varkala Beach & Backwater Surfing Road Trip", price: "13,999", original: null, off: null, dates: ["Oct 03"], goodies: true },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Complete Kerala Wilderness & Coastline Trail", price: "24,000", original: "27,000", off: "3,000 Off", dates: ["Nov 21"], goodies: false },

  // ==========================================
  // UTTARAKHAND
  // ==========================================
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Rishikesh Rafting & Chopta Tungnath Trek", price: "10,999", original: "12,999", off: "2,000 Off", dates: ["Sep 18", "Oct 02", "Oct 16"], goodies: true },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Auli Ski Slopes & Joshimath Winter Journey", price: "14,500", original: "16,500", off: "2,000 Off", dates: ["Nov 20", "Dec 11"], goodies: false },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Nainital & Jim Corbett National Park Escape", price: "9,000", original: null, off: null, dates: ["Sep 25"], goodies: true },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Valley of Flowers Trekking Heritage Trail", price: "15,999", original: "18,499", off: "2,500 Off", dates: ["Aug 15"], goodies: false },

  // ==========================================
  // RAJASTHAN
  // ==========================================
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Jaipur, Jodhpur & Udaipur Heritage Loop", price: "15,999", original: "18,999", off: "3,000 Off", dates: ["Oct 16", "Nov 13", "Dec 11"], goodies: false },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Jaisalmer Desert Camping & Sand Dunes Safari", price: "11,999", original: "13,999", off: "2,000 Off", dates: ["Oct 23", "Nov 20"], goodies: true },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Udaipur Lakes & Mount Abu Hill Station Route", price: "9,999", original: null, off: null, dates: ["Nov 06"], goodies: false },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Royal Rajasthan Backpackers Cultural Journey", price: "18,500", original: "21,000", off: "2,500 Off", dates: ["Dec 23"], goodies: true },

  // ==========================================
  // MEGHALAYA
  // ==========================================
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Meghalaya Backpacking - 6 Days Road Trip", price: "22,999", original: "24,999", off: "2,000 Off", dates: ["Aug 15", "Aug 22", "Sep 5"], goodies: false },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Monsoon Magic: Cherrapunji & Dawki Expedition", price: "24,500", original: "27,500", off: "3,000 Off", dates: ["Jul 29", "Aug 18"], goodies: true },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Shillong & Living Root Bridges Quick Escape", price: "18,999", original: null, off: null, dates: ["Oct 01"], goodies: false },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Offbeat Meghalaya & Mawlynnong Exploration", price: "28,000", original: "31,000", off: "3,000 Off", dates: ["Nov 03"], goodies: true },

  // ==========================================
  // KASHMIR
  // ==========================================
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Srinagar, Gulmarg & Pahalgam Paradise Caravan", price: "19,999", original: "22,999", off: "3,000 Off", dates: ["Sep 12", "Oct 10", "Nov 07"], goodies: true },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Kashmir Great Lakes Trekking Expedition", price: "24,000", original: "27,000", off: "3,000 Off", dates: ["Aug 16", "Sep 06"], goodies: false },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gurez Valley Offbeat Backpacker Route", price: "16,500", original: null, off: null, dates: ["Sep 20"], goodies: true },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Magical Winter Snow Tour in Sonamarg", price: "21,999", original: "24,999", off: "3,000 Off", dates: ["Dec 18"], goodies: false },

  // ==========================================
  // SPAIN WITH IBIZA
  // ==========================================
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "9 nights / 10 days", title: "Spain with Ibiza & La Tomatina", price: "179,999", original: "189,999", off: "10,000 Off", dates: ["Aug 20"], goodies: false },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Ibiza Summer Beach Festival Caravan", price: "145,000", original: "155,000", off: "10,000 Off", dates: ["Jul 12"], goodies: true },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Ultimate Spain: Madrid, Barcelona & Ibiza", price: "210,000", original: "230,000", off: "20,000 Off", dates: ["Sep 10"], goodies: true },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Quick Ibiza Coastal Explorer", price: "119,999", original: null, off: null, dates: ["Sep 24"], goodies: false },

  // ==========================================
  // JAPAN
  // ==========================================
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Tokyo & Kyoto Cherry Blossom Highlights", price: "165,000", original: "180,000", off: "15,000 Off", dates: ["Mar 25", "Apr 08"], goodies: true },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Tokyo Futuristic Tech & Anime Culture Tour", price: "139,999", original: null, off: null, dates: ["Oct 12", "Nov 09"], goodies: false },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Osaka, Nara & Mount Fuji Scenic Trail", price: "185,000", original: "199,999", off: "14,999 Off", dates: ["Oct 22", "Nov 15"], goodies: true },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "10 nights / 11 days", title: "Ultimate Japan Alpine Route Trek", price: "220,000", original: "240,000", off: "20,000 Off", dates: ["Sep 18"], goodies: false },

  // ==========================================
  // VIETNAM
  // ==========================================
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Hanoi & Ha Long Bay Cruise Experience", price: "42,999", original: "47,999", off: "5,000 Off", dates: ["Sep 15", "Oct 13", "Nov 10"], goodies: true },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Da Nang, Hoi An Lanterns & Ba Na Hills", price: "48,500", original: "52,500", off: "4,000 Off", dates: ["Sep 24", "Oct 22"], goodies: false },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Ho Chi Minh City & Mekong Delta Wanderer", price: "39,999", original: null, off: null, dates: ["Oct 04"], goodies: true },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Complete North to South Vietnam Backpacking", price: "64,999", original: "69,999", off: "5,000 Off", dates: ["Dec 05"], goodies: false },

  // ==========================================
  // BALI
  // ==========================================
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Ubud Cafes & Nusa Penida Island Gateway", price: "44,999", original: "49,999", off: "5,000 Off", dates: ["Sep 08", "Oct 06", "Nov 03"], goodies: true },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Seminyak Beach Parties & Uluwatu Sunset", price: "49,500", original: "54,500", off: "5,000 Off", dates: ["Sep 22", "Oct 20"], goodies: false },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gili Islands Backpackers Tropical Escape", price: "38,000", original: null, off: null, dates: ["Oct 15"], goodies: true },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Offbeat Mount Batur Trekking & Luxury Villa Stay", price: "59,999", original: "65,999", off: "6,000 Off", dates: ["Dec 12"], goodies: false },

  // ==========================================
  // THAILAND
  // ==========================================
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Bangkok Shopping & Pattaya Nightlife Loop", price: "32,999", original: "36,999", off: "4,000 Off", dates: ["Sep 19", "Oct 17", "Nov 14"], goodies: false },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Phuket Beaches & Phi Phi Island Island Hopping", price: "39,999", original: "43,999", off: "4,000 Off", dates: ["Sep 26", "Oct 24"], goodies: true },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Chiang Mai Cultural Heritage & Mountain Trek", price: "41,000", original: null, off: null, dates: ["Nov 05"], goodies: true },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Koh Samui & Full Moon Party Special Crew", price: "46,500", original: "50,500", off: "4,000 Off", dates: ["Dec 28"], goodies: false },

  // ==========================================
  // SRI LANKA
  // ==========================================
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Colombo Heritage & Ella Scenic Train Journey", price: "36,999", original: "41,999", off: "5,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Mirissa Surfing, Whale Watching & Coastal Trail", price: "31,500", original: "34,500", off: "3,000 Off", dates: ["Oct 18", "Nov 15"], goodies: false },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Sigiriya Rock Fortress & Kandy Wildlife Route", price: "42,000", original: null, off: null, dates: ["Nov 22"], goodies: true },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Galle Fort Backpacker Beachfront Retreat", price: "34,999", original: "37,999", off: "3,000 Off", dates: ["Dec 13"], goodies: false },

  // ==========================================
  // NEPAL
  // ==========================================
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Kathmandu Temples & Pokhara Lake Escape", price: "24,999", original: "28,999", off: "4,000 Off", dates: ["Sep 20", "Oct 18"], goodies: false },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Annapurna Base Camp Short Trekking Route", price: "34,500", original: "38,500", off: "4,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Chitwan National Park Jungle Safari Road Trip", price: "22,000", original: null, off: null, dates: ["Nov 15"], goodies: true },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Everest Base Camp High-Altitude Group Mission", price: "62,000", original: "68,000", off: "6,000 Off", dates: ["Oct 11"], goodies: false },

  // ==========================================
  // BHUTAN
  // ==========================================
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Thimphu City Pass & Tiger’s Nest Monastery Trek", price: "39,999", original: "44,999", off: "5,000 Off", dates: ["Oct 11", "Nov 08"], goodies: true },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Paro Valley Cultural Loop & Punakha Dzong", price: "46,000", original: "50,000", off: "4,000 Off", dates: ["Oct 25", "Nov 22"], goodies: false },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Land of Thunder Dragon Short Caravan Overview", price: "34,999", original: null, off: null, dates: ["Nov 15"], goodies: true },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Phobjikha Valley Offbeat Landscape Journey", price: "52,000", original: "57,000", off: "5,000 Off", dates: ["Dec 06"], goodies: false },

  // ==========================================
  // EUROPE
  // ==========================================
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Euro Trip: Paris, Brussels & Amsterdam Highlights", price: "189,999", original: "209,999", off: "20,000 Off", dates: ["Sep 14", "Oct 12"], goodies: true },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Swiss Alps Luxury Villages & Interlaken Train", price: "195,000", original: "210,000", off: "15,000 Off", dates: ["Sep 28", "Oct 26"], goodies: false },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "9 nights / 10 days", title: "Classical Italy Heritage Route: Rome, Florence, Venice", price: "179,999", original: null, off: null, dates: ["Oct 05"], goodies: true },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Eastern Europe Central Loop: Prague, Vienna, Budapest", price: "215,000", original: "235,000", off: "20,000 Off", dates: ["Sep 05"], goodies: false },

  // ==========================================
  // MALDIVES
  // ==========================================
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Maldives Overwater Villa Exotic Paradise Resort", price: "69,999", original: "79,999", off: "10,000 Off", dates: ["Oct 08", "Nov 12", "Dec 10"], goodies: true },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Maafushi Island Local Budget Backpacker Holiday", price: "39,999", original: "44,999", off: "5,000 Off", dates: ["Oct 22", "Nov 26"], goodies: false },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Maldives Premium All-Inclusive Honeymoon Island", price: "85,000", original: null, off: null, dates: ["Nov 05"], goodies: true },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Maldives Scuba Cruise & Ocean Atoll Expedition", price: "99,999", original: "110,000", off: "10,001 Off", dates: ["Dec 15"], goodies: false },

  // ==========================================
  // SINGAPORE
  // ==========================================
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Marina Bay, Universal Studios & Sentosa Skyride", price: "59,999", original: "65,999", off: "6,000 Off", dates: ["Sep 16", "Oct 14", "Nov 11"], goodies: true },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Singapore City Walk & Night Safari Highlights", price: "64,500", original: "69,500", off: "5,000 Off", dates: ["Sep 30", "Oct 28"], goodies: false },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Quick Singapore Express Backpacker Flight Loop", price: "49,999", original: null, off: null, dates: ["Oct 02"], goodies: true },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Singapore & Malaysia Twin-Nation Explorer Caravan", price: "82,000", original: "89,000", off: "7,000 Off", dates: ["Dec 18"], goodies: false },

  // ==========================================
  // ALMATY
  // ==========================================
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Almaty Tour Package", price: "54,999", original: "59,999", off: "5,000 Off", dates: ["Sep 05"], goodies: false },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Almaty Winter Snow & Ski Adventure", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Dec 15", "Jan 10"], goodies: true },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Charyn Canyon & Kaindy Lake Comprehensive Trek", price: "64,500", original: "69,500", off: "5,000 Off", dates: ["Oct 02"], goodies: false },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Almaty Premium Nightlife & City Wanderer", price: "58,000", original: null, off: null, dates: ["Aug 28"], goodies: true },

  // ==========================================
  // EGYPT
  // ==========================================
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Pyramids of Giza & Nile River Heritage Cruise", price: "89,999", original: "99,999", off: "10,000 Off", dates: ["Oct 12", "Nov 09", "Dec 07"], goodies: true },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Cairo Historic Citadel & Khan El Khalili Souk", price: "74,500", original: "81,500", off: "7,000 Off", dates: ["Oct 26", "Nov 23"], goodies: false },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Hurghada Red Sea Scuba Resort Premium Tour", price: "105,000", original: null, off: null, dates: ["Nov 14"], goodies: true },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Ultimate Pharaohs Trail: Alexandria to Aswan", price: "124,000", original: "139,000", off: "15,000 Off", dates: ["Dec 19"], goodies: false },

  // ==========================================
  // NORTHERN LIGHTS
  // ==========================================
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Lappland Aurora Chasing & Glass Igloo Stay", price: "159,999", original: "179,999", off: "20,000 Off", dates: ["Nov 15", "Dec 12", "Jan 15"], goodies: true },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tromso Norway Arctic Fjord Expedition", price: "145,000", original: "159,000", off: "14,000 Off", dates: ["Nov 28", "Dec 22"], goodies: false },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Iceland Road Trip Ring Loop Aurora Watch", price: "185,000", original: null, off: null, dates: ["Dec 05"], goodies: true },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Sweden Ice Hotel Cabin Wild Expedition", price: "169,000", original: "185,000", off: "16,000 Off", dates: ["Jan 03"], goodies: false },

  // ==========================================
  // GEORGIA
  // ==========================================
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tbilisi Old Town Vibe & Caucasus Mountains", price: "59,999", original: "66,999", off: "7,000 Off", dates: ["Sep 14", "Oct 12", "Nov 09"], goodies: true },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gudauri Ski Slopes & Kazbegi Winter Escape", price: "52,500", original: "57,500", off: "5,000 Off", dates: ["Nov 23", "Dec 14"], goodies: false },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Batumi Black Sea Coastline & Wine Heritage Tour", price: "68,000", original: null, off: null, dates: ["Sep 28"], goodies: true },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Svaneti Defensive Towers Alpine Offbeat Route", price: "64,999", original: "69,999", off: "5,000 Off", dates: ["Oct 02"], goodies: false },

  // ==========================================
  // CAMBODIA
  // ==========================================
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Siem Reap Angkor Wat Historical Discovery", price: "34,999", original: "39,999", off: "5,000 Off", dates: ["Sep 20", "Oct 18", "Nov 15"], goodies: false },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Phnom Penh Royal Palace & Mekong River Cruise", price: "39,500", original: "43,500", off: "4,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Koh Rong Tropical Beach Backpacker Haven", price: "32,000", original: null, off: null, dates: ["Nov 22"], goodies: true },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Complete Cambodia Heritage & Beach Backpacking", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Dec 13"], goodies: false },

  // ==========================================
  // MALAYSIA
  // ==========================================
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Kuala Lumpur Twin Towers & Genting Highlands", price: "36,999", original: "41,999", off: "5,000 Off", dates: ["Sep 12", "Oct 10", "Nov 14"], goodies: true },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Langkawi Island Luxury Cable Car Escape", price: "42,500", original: "46,500", off: "4,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Penang Street Food Caravan Heritage Loop", price: "29,999", original: null, off: null, dates: ["Oct 03"], goodies: true },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Borneo Rainforest & Wildlife Sanctuary Explorer", price: "59,000", original: "65,000", off: "6,000 Off", dates: ["Dec 06"], goodies: false },

  // ==========================================
  // BAKU
  // ==========================================
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Baku Flame Towers & Caspian Sea Boulevard", price: "44,999", original: "49,999", off: "5,000 Off", dates: ["Sep 19", "Oct 17", "Nov 14"], goodies: true },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Gobustan Mud Volcanoes & Fire Temple Special", price: "49,500", original: "54,500", off: "5,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Baku Euro-Style Architecture Backpacker Walk", price: "39,999", original: null, off: null, dates: ["Nov 05"], goodies: true },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Shahdag Mountain Skiing Resort Winter Caravan", price: "58,000", original: "63,000", off: "5,000 Off", dates: ["Jan 08"], goodies: false },

  // ==========================================
  // OMAN
  // ==========================================
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Muscat Grand Mosque & Wahiba Sands Desert Camp", price: "59,999", original: "66,999", off: "7,000 Off", dates: ["Oct 10", "Nov 07", "Dec 05"], goodies: false },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Wadi Shab Emerald Pools Trekking Adventure", price: "66,000", original: "73,000", off: "7,000 Off", dates: ["Oct 24", "Nov 21"], goodies: true },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Nizwa Historic Fort & Mountain Canyon Route", price: "54,999", original: null, off: null, dates: ["Nov 14"], goodies: false },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Salalah Monsoon Greenery Special Backpacker Path", price: "72,000", original: "79,000", off: "7,000 Off", dates: ["Aug 18"], goodies: true },

  // ==========================================
  // PHILIPPINES
  // ==========================================
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "El Nido Island Hopping & Coron Lagoons Caravan", price: "79,999", original: "89,999", off: "10,000 Off", dates: ["Oct 12", "Nov 09", "Dec 07"], goodies: true },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Boracay White Beach Sunset Party Retreat", price: "68,500", original: "74,500", off: "6,000 Off", dates: ["Oct 26", "Nov 23"], goodies: false },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Cebu Whale Shark Snorkeling & Canyoneering Route", price: "72,000", original: null, off: null, dates: ["Nov 16"], goodies: true },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Ultimate Philippines Backpacker Archipelagos Loop", price: "99,999", original: "110,000", off: "10,001 Off", dates: ["Jan 12"], goodies: false },

  // ==========================================
  // DUBAI
  // ==========================================
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Burj Khalifa, Dubai Mall & Desert Safari Classic", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Sep 15", "Oct 13", "Nov 10"], goodies: false },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Premium Dubai Marina Cruise & Palm Jumeirah Skyway", price: "56,500", original: "61,500", off: "5,000 Off", dates: ["Sep 29", "Oct 27"], goodies: true },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Quick Dubai Shopping & Gold Souk Budget Getaway", price: "39,999", original: null, off: null, dates: ["Oct 06"], goodies: false },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Dubai Luxury Theme Parks & Atlantis Aquaventure Special", price: "69,999", original: "76,999", off: "7,000 Off", dates: ["Dec 20"], goodies: true }
];

function TripCard({ trip }) {
  return (
    <div className="group shrink-0 w-[300px] sm:w-[320px] bg-white overflow-hidden select-none border border-black/[0.06] hover:border-[var(--primary)]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18)]">
      <div className="relative h-[220px] w-full overflow-hidden">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-4">
          {trip.goodies ? (
            <span className="flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              <Sparkles size={12} className="text-[var(--primary)]" />
              Free Goodies
            </span>
          ) : <span />}
          {trip.off && (
            <span className="bg-[var(--primary)] text-white text-[11px] font-bold uppercase tracking-wide px-3 py-1.5">
              {trip.off}
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
          <Hourglass size={13} />
          <span className="text-[12px] font-medium tracking-wide">{trip.duration}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <h4 className="leading-snug line-clamp-2 min-h-[44px] tracking-tight font-bold text-black">
          {trip.title}
        </h4>

        <div className="flex items-end justify-between pt-3 border-t border-black/[0.07]">
          <div>
            {trip.price ? (
              <div className="flex items-baseline gap-2">
                <span className="text-[21px] font-extrabold text-black tracking-tight">₹{trip.price}</span>
                {trip.original && (
                  <span className="text-[13px] text-black/35 line-through">₹{trip.original}</span>
                )}
              </div>
            ) : (
              <span className="text-[13px] text-black/40 font-medium">Price on request</span>
            )}
          </div>

          <div className="w-9 h-9 flex items-center justify-center bg-black/[0.04] group-hover:bg-[var(--primary)] transition-colors duration-300">
            <ArrowRight size={16} className="text-black/60 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300" />
          </div>
        </div>

        {trip.dates.length > 0 && (
          <div className="flex items-start gap-1.5 text-[11.5px] text-black/50 -mt-1">
            <CalendarDays size={13} className="shrink-0 mt-[1px]" />
            <span className="leading-relaxed">{trip.dates.join(", ")}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DestinationClientPage({ destinationName }) {
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  // Filter matching the text tag standard against clean static params parameters
  const filteredTrips = trips.filter(
    (t) => t.tag.toLowerCase().replace(/[^a-z0-9]+/g, "-") === destinationName
  );

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const dx = e.pageX - startX.current;
    scrollRef.current.scrollLeft = scrollLeftStart.current - dx;
  };

  const stopDragging = () => { isDragging.current = false; };

  // Generate an attractive visual header text sequence matching the parameter standard
  const dynamicTitle = destinationName.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  return (
    <main className="w-full min-h-screen bg-white">
      {/* Hero Banner Component Layout */}
      <div className="relative w-full h-[320px] sm:h-[400px] md:h-[500px] overflow-hidden bg-black">
        <Image
          src="/soloweb.webp" 
          alt={`${dynamicTitle} Travel Cover`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-6 sm:px-14">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight drop-shadow-md">
            {dynamicTitle} Packages
          </h1>
          <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl font-medium">
            Explore our curated upcoming group adventures and custom premium tracks to {dynamicTitle}.
          </p>
        </div>
      </div>

      {/* Linked Dynamic Content Row Showcase */}
      <section className="w-full max-w-7xl mx-auto py-16 px-6 sm:px-14">
        <div className="border-l-4 border-[var(--primary)] pl-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
            Available Group Openings
          </h2>
          <p className="text-xs sm:text-sm text-black/50 font-medium">
            Handpicked itineraries configured specifically for modern group trip experiences.
          </p>
        </div>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="flex gap-6 overflow-x-auto cursor-grab active:cursor-grabbing scroll-smooth pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {filteredTrips.length > 0 ? (
            filteredTrips.map((trip, idx) => <TripCard key={idx} trip={trip} />)
          ) : (
            <div className="w-full py-16 text-center border border-dashed border-black/10 bg-black/[0.01] rounded-xl">
              <p className="text-black/40 text-sm font-semibold">
                No active group itineraries schedule listed for {dynamicTitle} right now. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}   