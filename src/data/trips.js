import { convertToSlug } from "@/component/utils";

// ============================================================
// 1. DESTINATIONS (used by ExploreDestinations + /destinations/[slug])
// ============================================================
export const destinationsMeta = [
  { name: "Ladakh", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Spiti Valley", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Andaman", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Tawang", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Himachal Pradesh", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Manali", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Kerala", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Uttarakhand", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Rajasthan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: true },
  { name: "Meghalaya", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Kashmir", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: false, isDomestic: true, isWeekend: false },
  { name: "Spain with Ibiza", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Japan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Vietnam", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Bali", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Thailand", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Sri Lanka", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Nepal", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Bhutan", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Europe", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Maldives", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Singapore", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Almaty", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Egypt", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Northern Lights", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Georgia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Cambodia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Malaysia", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Baku", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Oman", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Philippines", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
  { name: "Dubai", image: "/destination/ladakh-tour-packages-webp-6a43d45224-1769857735204.webp", isInternational: true, isDomestic: false, isWeekend: false },
];

// ============================================================
// 2. RAW TRIPS
// NOTE: tag "Leh" renamed to "Ladakh" everywhere below so it matches
// the destination name above — this was the reason the Ladakh
// destination page always showed 0 trips.
// isTrending is hand-picked (one strong seller per region) — flip
// any trip's isTrending to true/false as you like.
// ============================================================
const rawTrips = [
  // LADAKH
  { tag: "Ladakh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Zanskar Valley 6N 7D", price: "24,999", original: "27,999", off: "3,000 Off", dates: ["Jul 24", "Aug 7", "Aug 21", "Sep 4", "Sep 18"], goodies: true, isTrending: true },
  { tag: "Ladakh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "7 Days Next-Gen Leh to Leh with Turtuk", price: "22,999", original: "25,999", off: "3,000 Off", dates: ["Jul 25", "Aug 1", "Aug 8", "Aug 15"], goodies: true, isTrending: false },
  { tag: "Ladakh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "8 days Leh to Leh with Turtuk & Tso Moriri", price: "25,999", original: "28,999", off: "3,000 Off", dates: ["Jul 23", "Aug 6", "Aug 20"], goodies: true, isTrending: false },
  { tag: "Ladakh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "8 Days Leh Backpacking Tour Package With Umling La", price: "26,999", original: "29,999", off: "3,000 Off", dates: ["Jul 30", "Aug 13"], goodies: true, isTrending: false },

  // SPITI VALLEY
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Winter Spiti Trip", price: "18,999", original: "20,999", off: "2,000 Off", dates: ["Oct 17", "Oct 31", "Nov 21"], goodies: true, isTrending: true },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Spiti Valley Bike Trip With Lepcha La Pass", price: "26,999", original: "31,999", off: "5,000 Off", dates: ["Jul 24", "Jul 31", "Aug 7"], goodies: true, isTrending: false },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Spiti Valley with Chandra Taal (Short Circuit)", price: "16,999", original: "19,999", off: "3,000 Off", dates: ["Jul 23", "Jul 30", "Aug 6"], goodies: true, isTrending: false },
  { tag: "Spiti Valley", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Spiti Explorers Circuit via Kinnaur", price: "23,500", original: "26,000", off: "2,500 Off", dates: ["Aug 14", "Sep 11"], goodies: false, isTrending: false },

  // ANDAMAN
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Exotic Andaman Island Hopping Getaway", price: "24,999", original: "28,999", off: "4,000 Off", dates: ["Oct 10", "Nov 14", "Dec 05"], goodies: true, isTrending: true },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Havelock & Neil Island Luxury Escape", price: "19,500", original: "22,000", off: "2,500 Off", dates: ["Oct 18", "Nov 22"], goodies: false, isTrending: false },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Andaman Scuba Diving Backpacking Expedition", price: "29,999", original: "34,999", off: "5,000 Off", dates: ["Nov 08", "Dec 12"], goodies: true, isTrending: false },
  { tag: "Andaman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Port Blair & Baratang Caves Exploration", price: "21,000", original: null, off: null, dates: ["Oct 24"], goodies: false, isTrending: false },

  // TAWANG
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Arunachal Frontier: Tawang Valley Road Trip", price: "26,500", original: "29,500", off: "3,000 Off", dates: ["Oct 14", "Nov 07"], goodies: true, isTrending: false },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Sela Pass to Tawang Offbeat Expedition", price: "29,000", original: "32,000", off: "3,000 Off", dates: ["Oct 22", "Nov 19"], goodies: false, isTrending: false },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tawang Monastery & Bum La Pass Special", price: "22,999", original: null, off: null, dates: ["Nov 12"], goodies: true, isTrending: false },
  { tag: "Tawang", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Complete Western Arunachal & Tawang Circuit", price: "34,000", original: "38,000", off: "4,000 Off", dates: ["Dec 03"], goodies: false, isTrending: false },

  // HIMACHAL PRADESH
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Parvati Valley Trek & Kasol Cafe Trail", price: "11,499", original: "13,499", off: "2,000 Off", dates: ["Aug 12", "Aug 26", "Sep 09"], goodies: true, isTrending: true },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Dharamshala, Bir Billing & Mcleodganj Caravan", price: "14,999", original: "16,999", off: "2,000 Off", dates: ["Aug 19", "Sep 16"], goodies: false, isTrending: false },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Tirthan Valley & Jibhi Nature Retreat", price: "12,000", original: "14,000", off: "2,000 Off", dates: ["Sep 02", "Sep 23"], goodies: true, isTrending: false },
  { tag: "Himachal Pradesh", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Dalhousie & Khajjiar Offbeat Loop", price: "17,500", original: null, off: null, dates: ["Oct 04"], goodies: false, isTrending: false },

  // MANALI
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Manali & Solang Valley Adventure Escape", price: "8,999", original: "10,999", off: "2,000 Off", dates: ["Aug 14", "Sep 04", "Sep 18"], goodies: true, isTrending: true },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Old Manali Riverside Backpackers Journey", price: "10,500", original: "12,500", off: "2,000 Off", dates: ["Aug 21", "Sep 11"], goodies: false, isTrending: false },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Manali Weekend Basecamp & Jogini Falls Trek", price: "6,999", original: null, off: null, dates: ["Sep 25"], goodies: true, isTrending: false },
  { tag: "Manali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Manali to Atal Tunnel & Sissu Day Explorer", price: "11,999", original: "13,999", off: "2,000 Off", dates: ["Oct 02"], goodies: false, isTrending: false },

  // KERALA
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Munnar Hills & Alleppey Houseboat Classic", price: "16,999", original: "19,999", off: "3,000 Off", dates: ["Sep 12", "Oct 10", "Nov 14"], goodies: true, isTrending: true },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Wayanad Rainforest & Varkala Cliff Explorer", price: "19,500", original: "22,500", off: "3,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false, isTrending: false },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Varkala Beach & Backwater Surfing Road Trip", price: "13,999", original: null, off: null, dates: ["Oct 03"], goodies: true, isTrending: false },
  { tag: "Kerala", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Complete Kerala Wilderness & Coastline Trail", price: "24,000", original: "27,000", off: "3,000 Off", dates: ["Nov 21"], goodies: false, isTrending: false },

  // UTTARAKHAND
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Rishikesh Rafting & Chopta Tungnath Trek", price: "10,999", original: "12,999", off: "2,000 Off", dates: ["Sep 18", "Oct 02", "Oct 16"], goodies: true, isTrending: false },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Auli Ski Slopes & Joshimath Winter Journey", price: "14,500", original: "16,500", off: "2,000 Off", dates: ["Nov 20", "Dec 11"], goodies: false, isTrending: false },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Nainital & Jim Corbett National Park Escape", price: "9,000", original: null, off: null, dates: ["Sep 25"], goodies: true, isTrending: false },
  { tag: "Uttarakhand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Valley of Flowers Trekking Heritage Trail", price: "15,999", original: "18,499", off: "2,500 Off", dates: ["Aug 15"], goodies: false, isTrending: false },

  // RAJASTHAN
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Jaipur, Jodhpur & Udaipur Heritage Loop", price: "15,999", original: "18,999", off: "3,000 Off", dates: ["Oct 16", "Nov 13", "Dec 11"], goodies: false, isTrending: true },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Jaisalmer Desert Camping & Sand Dunes Safari", price: "11,999", original: "13,999", off: "2,000 Off", dates: ["Oct 23", "Nov 20"], goodies: true, isTrending: false },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Udaipur Lakes & Mount Abu Hill Station Route", price: "9,999", original: null, off: null, dates: ["Nov 06"], goodies: false, isTrending: false },
  { tag: "Rajasthan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Royal Rajasthan Backpackers Cultural Journey", price: "18,500", original: "21,000", off: "2,500 Off", dates: ["Dec 23"], goodies: true, isTrending: false },

  // MEGHALAYA
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Meghalaya Backpacking - 6 Days Road Trip", price: "22,999", original: "24,999", off: "2,000 Off", dates: ["Aug 15", "Aug 22", "Sep 5"], goodies: false, isTrending: true },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Monsoon Magic: Cherrapunji & Dawki Expedition", price: "24,500", original: "27,500", off: "3,000 Off", dates: ["Jul 29", "Aug 18"], goodies: true, isTrending: false },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Shillong & Living Root Bridges Quick Escape", price: "18,999", original: null, off: null, dates: ["Oct 01"], goodies: false, isTrending: false },
  { tag: "Meghalaya", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Offbeat Meghalaya & Mawlynnong Exploration", price: "28,000", original: "31,000", off: "3,000 Off", dates: ["Nov 03"], goodies: true, isTrending: false },

  // KASHMIR
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Srinagar, Gulmarg & Pahalgam Paradise Caravan", price: "19,999", original: "22,999", off: "3,000 Off", dates: ["Sep 12", "Oct 10", "Nov 07"], goodies: true, isTrending: true },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Kashmir Great Lakes Trekking Expedition", price: "24,000", original: "27,000", off: "3,000 Off", dates: ["Aug 16", "Sep 06"], goodies: false, isTrending: false },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gurez Valley Offbeat Backpacker Route", price: "16,500", original: null, off: null, dates: ["Sep 20"], goodies: true, isTrending: false },
  { tag: "Kashmir", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Magical Winter Snow Tour in Sonamarg", price: "21,999", original: "24,999", off: "3,000 Off", dates: ["Dec 18"], goodies: false, isTrending: false },

  // SPAIN WITH IBIZA
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "9 nights / 10 days", title: "Spain with Ibiza & La Tomatina", price: "179,999", original: "189,999", off: "10,000 Off", dates: ["Aug 20"], goodies: false, isTrending: true },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Ibiza Summer Beach Festival Caravan", price: "145,000", original: "155,000", off: "10,000 Off", dates: ["Jul 12"], goodies: true, isTrending: false },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Ultimate Spain: Madrid, Barcelona & Ibiza", price: "210,000", original: "230,000", off: "20,000 Off", dates: ["Sep 10"], goodies: true, isTrending: false },
  { tag: "Spain with Ibiza", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Quick Ibiza Coastal Explorer", price: "119,999", original: null, off: null, dates: ["Sep 24"], goodies: false, isTrending: false },

  // JAPAN
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Tokyo & Kyoto Cherry Blossom Highlights", price: "165,000", original: "180,000", off: "15,000 Off", dates: ["Mar 25", "Apr 08"], goodies: true, isTrending: true },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Tokyo Futuristic Tech & Anime Culture Tour", price: "139,999", original: null, off: null, dates: ["Oct 12", "Nov 09"], goodies: false, isTrending: false },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Osaka, Nara & Mount Fuji Scenic Trail", price: "185,000", original: "199,999", off: "14,999 Off", dates: ["Oct 22", "Nov 15"], goodies: true, isTrending: false },
  { tag: "Japan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "10 nights / 11 days", title: "Ultimate Japan Alpine Route Trek", price: "220,000", original: "240,000", off: "20,000 Off", dates: ["Sep 18"], goodies: false, isTrending: false },

  // VIETNAM
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Hanoi & Ha Long Bay Cruise Experience", price: "42,999", original: "47,999", off: "5,000 Off", dates: ["Sep 15", "Oct 13", "Nov 10"], goodies: true, isTrending: true },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Da Nang, Hoi An Lanterns & Ba Na Hills", price: "48,500", original: "52,500", off: "4,000 Off", dates: ["Sep 24", "Oct 22"], goodies: false, isTrending: false },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Ho Chi Minh City & Mekong Delta Wanderer", price: "39,999", original: null, off: null, dates: ["Oct 04"], goodies: true, isTrending: false },
  { tag: "Vietnam", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Complete North to South Vietnam Backpacking", price: "64,999", original: "69,999", off: "5,000 Off", dates: ["Dec 05"], goodies: false, isTrending: false },

  // BALI
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Ubud Cafes & Nusa Penida Island Gateway", price: "44,999", original: "49,999", off: "5,000 Off", dates: ["Sep 08", "Oct 06", "Nov 03"], goodies: true, isTrending: true },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Seminyak Beach Parties & Uluwatu Sunset", price: "49,500", original: "54,500", off: "5,000 Off", dates: ["Sep 22", "Oct 20"], goodies: false, isTrending: false },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gili Islands Backpackers Tropical Escape", price: "38,000", original: null, off: null, dates: ["Oct 15"], goodies: true, isTrending: false },
  { tag: "Bali", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Offbeat Mount Batur Trekking & Luxury Villa Stay", price: "59,999", original: "65,999", off: "6,000 Off", dates: ["Dec 12"], goodies: false, isTrending: false },

  // THAILAND
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Bangkok Shopping & Pattaya Nightlife Loop", price: "32,999", original: "36,999", off: "4,000 Off", dates: ["Sep 19", "Oct 17", "Nov 14"], goodies: false, isTrending: true },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Phuket Beaches & Phi Phi Island Island Hopping", price: "39,999", original: "43,999", off: "4,000 Off", dates: ["Sep 26", "Oct 24"], goodies: true, isTrending: false },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Chiang Mai Cultural Heritage & Mountain Trek", price: "41,000", original: null, off: null, dates: ["Nov 05"], goodies: true, isTrending: false },
  { tag: "Thailand", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Koh Samui & Full Moon Party Special Crew", price: "46,500", original: "50,500", off: "4,000 Off", dates: ["Dec 28"], goodies: false, isTrending: false },

  // SRI LANKA
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Colombo Heritage & Ella Scenic Train Journey", price: "36,999", original: "41,999", off: "5,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true, isTrending: false },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Mirissa Surfing, Whale Watching & Coastal Trail", price: "31,500", original: "34,500", off: "3,000 Off", dates: ["Oct 18", "Nov 15"], goodies: false, isTrending: false },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Sigiriya Rock Fortress & Kandy Wildlife Route", price: "42,000", original: null, off: null, dates: ["Nov 22"], goodies: true, isTrending: false },
  { tag: "Sri Lanka", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Galle Fort Backpacker Beachfront Retreat", price: "34,999", original: "37,999", off: "3,000 Off", dates: ["Dec 13"], goodies: false, isTrending: false },

  // NEPAL
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Kathmandu Temples & Pokhara Lake Escape", price: "24,999", original: "28,999", off: "4,000 Off", dates: ["Sep 20", "Oct 18"], goodies: false, isTrending: true },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Annapurna Base Camp Short Trekking Route", price: "34,500", original: "38,500", off: "4,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true, isTrending: false },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Chitwan National Park Jungle Safari Road Trip", price: "22,000", original: null, off: null, dates: ["Nov 15"], goodies: true, isTrending: false },
  { tag: "Nepal", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Everest Base Camp High-Altitude Group Mission", price: "62,000", original: "68,000", off: "6,000 Off", dates: ["Oct 11"], goodies: false, isTrending: false },

  // BHUTAN
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Thimphu City Pass & Tiger's Nest Monastery Trek", price: "39,999", original: "44,999", off: "5,000 Off", dates: ["Oct 11", "Nov 08"], goodies: true, isTrending: true },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Paro Valley Cultural Loop & Punakha Dzong", price: "46,000", original: "50,000", off: "4,000 Off", dates: ["Oct 25", "Nov 22"], goodies: false, isTrending: false },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Land of Thunder Dragon Short Caravan Overview", price: "34,999", original: null, off: null, dates: ["Nov 15"], goodies: true, isTrending: false },
  { tag: "Bhutan", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Phobjikha Valley Offbeat Landscape Journey", price: "52,000", original: "57,000", off: "5,000 Off", dates: ["Dec 06"], goodies: false, isTrending: false },

  // EUROPE
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Euro Trip: Paris, Brussels & Amsterdam Highlights", price: "189,999", original: "209,999", off: "20,000 Off", dates: ["Sep 14", "Oct 12"], goodies: true, isTrending: true },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Swiss Alps Luxury Villages & Interlaken Train", price: "195,000", original: "210,000", off: "15,000 Off", dates: ["Sep 28", "Oct 26"], goodies: false, isTrending: false },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "9 nights / 10 days", title: "Classical Italy Heritage Route: Rome, Florence, Venice", price: "179,999", original: null, off: null, dates: ["Oct 05"], goodies: true, isTrending: false },
  { tag: "Europe", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "11 nights / 12 days", title: "Eastern Europe Central Loop: Prague, Vienna, Budapest", price: "215,000", original: "235,000", off: "20,000 Off", dates: ["Sep 05"], goodies: false, isTrending: false },

  // MALDIVES
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Maldives Overwater Villa Exotic Paradise Resort", price: "69,999", original: "79,999", off: "10,000 Off", dates: ["Oct 08", "Nov 12", "Dec 10"], goodies: true, isTrending: true },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Maafushi Island Local Budget Backpacker Holiday", price: "39,999", original: "44,999", off: "5,000 Off", dates: ["Oct 22", "Nov 26"], goodies: false, isTrending: false },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Maldives Premium All-Inclusive Honeymoon Island", price: "85,000", original: null, off: null, dates: ["Nov 05"], goodies: true, isTrending: false },
  { tag: "Maldives", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Maldives Scuba Cruise & Ocean Atoll Expedition", price: "99,999", original: "110,000", off: "10,001 Off", dates: ["Dec 15"], goodies: false, isTrending: false },

  // SINGAPORE
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Marina Bay, Universal Studios & Sentosa Skyride", price: "59,999", original: "65,999", off: "6,000 Off", dates: ["Sep 16", "Oct 14", "Nov 11"], goodies: true, isTrending: false },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Singapore City Walk & Night Safari Highlights", price: "64,500", original: "69,500", off: "5,000 Off", dates: ["Sep 30", "Oct 28"], goodies: false, isTrending: false },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Quick Singapore Express Backpacker Flight Loop", price: "49,999", original: null, off: null, dates: ["Oct 02"], goodies: true, isTrending: false },
  { tag: "Singapore", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Singapore & Malaysia Twin-Nation Explorer Caravan", price: "82,000", original: "89,000", off: "7,000 Off", dates: ["Dec 18"], goodies: false, isTrending: false },

  // ALMATY
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Almaty Tour Package", price: "54,999", original: "59,999", off: "5,000 Off", dates: ["Sep 05"], goodies: false, isTrending: false },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Almaty Winter Snow & Ski Adventure", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Dec 15", "Jan 10"], goodies: true, isTrending: false },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Charyn Canyon & Kaindy Lake Comprehensive Trek", price: "64,500", original: "69,500", off: "5,000 Off", dates: ["Oct 02"], goodies: false, isTrending: false },
  { tag: "Almaty", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Almaty Premium Nightlife & City Wanderer", price: "58,000", original: null, off: null, dates: ["Aug 28"], goodies: true, isTrending: false },

  // EGYPT
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Pyramids of Giza & Nile River Heritage Cruise", price: "89,999", original: "99,999", off: "10,000 Off", dates: ["Oct 12", "Nov 09", "Dec 07"], goodies: true, isTrending: true },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Cairo Historic Citadel & Khan El Khalili Souk", price: "74,500", original: "81,500", off: "7,000 Off", dates: ["Oct 26", "Nov 23"], goodies: false, isTrending: false },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Hurghada Red Sea Scuba Resort Premium Tour", price: "105,000", original: null, off: null, dates: ["Nov 14"], goodies: true, isTrending: false },
  { tag: "Egypt", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Ultimate Pharaohs Trail: Alexandria to Aswan", price: "124,000", original: "139,000", off: "15,000 Off", dates: ["Dec 19"], goodies: false, isTrending: false },

  // NORTHERN LIGHTS
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Lappland Aurora Chasing & Glass Igloo Stay", price: "159,999", original: "179,999", off: "20,000 Off", dates: ["Nov 15", "Dec 12", "Jan 15"], goodies: true, isTrending: true },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tromso Norway Arctic Fjord Expedition", price: "145,000", original: "159,000", off: "14,000 Off", dates: ["Nov 28", "Dec 22"], goodies: false, isTrending: false },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "7 nights / 8 days", title: "Iceland Road Trip Ring Loop Aurora Watch", price: "185,000", original: null, off: null, dates: ["Dec 05"], goodies: true, isTrending: false },
  { tag: "Northern Lights", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Sweden Ice Hotel Cabin Wild Expedition", price: "169,000", original: "185,000", off: "16,000 Off", dates: ["Jan 03"], goodies: false, isTrending: false },

  // GEORGIA
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Tbilisi Old Town Vibe & Caucasus Mountains", price: "59,999", original: "66,999", off: "7,000 Off", dates: ["Sep 14", "Oct 12", "Nov 09"], goodies: true, isTrending: false },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Gudauri Ski Slopes & Kazbegi Winter Escape", price: "52,500", original: "57,500", off: "5,000 Off", dates: ["Nov 23", "Dec 14"], goodies: false, isTrending: false },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Batumi Black Sea Coastline & Wine Heritage Tour", price: "68,000", original: null, off: null, dates: ["Sep 28"], goodies: true, isTrending: false },
  { tag: "Georgia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Svaneti Defensive Towers Alpine Offbeat Route", price: "64,999", original: "69,999", off: "5,000 Off", dates: ["Oct 02"], goodies: false, isTrending: false },

  // CAMBODIA
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Siem Reap Angkor Wat Historical Discovery", price: "34,999", original: "39,999", off: "5,000 Off", dates: ["Sep 20", "Oct 18", "Nov 15"], goodies: false, isTrending: false },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Phnom Penh Royal Palace & Mekong River Cruise", price: "39,500", original: "43,500", off: "4,000 Off", dates: ["Oct 04", "Nov 01"], goodies: true, isTrending: false },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Koh Rong Tropical Beach Backpacker Haven", price: "32,000", original: null, off: null, dates: ["Nov 22"], goodies: true, isTrending: false },
  { tag: "Cambodia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Complete Cambodia Heritage & Beach Backpacking", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Dec 13"], goodies: false, isTrending: false },

  // MALAYSIA
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Kuala Lumpur Twin Towers & Genting Highlands", price: "36,999", original: "41,999", off: "5,000 Off", dates: ["Sep 12", "Oct 10", "Nov 14"], goodies: true, isTrending: false },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Langkawi Island Luxury Cable Car Escape", price: "42,500", original: "46,500", off: "4,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false, isTrending: false },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Penang Street Food Caravan Heritage Loop", price: "29,999", original: null, off: null, dates: ["Oct 03"], goodies: true, isTrending: false },
  { tag: "Malaysia", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Borneo Rainforest & Wildlife Sanctuary Explorer", price: "59,000", original: "65,000", off: "6,000 Off", dates: ["Dec 06"], goodies: false, isTrending: false },

  // BAKU
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Baku Flame Towers & Caspian Sea Boulevard", price: "44,999", original: "49,999", off: "5,000 Off", dates: ["Sep 19", "Oct 17", "Nov 14"], goodies: true, isTrending: false },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Gobustan Mud Volcanoes & Fire Temple Special", price: "49,500", original: "54,500", off: "5,000 Off", dates: ["Sep 26", "Oct 24"], goodies: false, isTrending: false },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Baku Euro-Style Architecture Backpacker Walk", price: "39,999", original: null, off: null, dates: ["Nov 05"], goodies: true, isTrending: false },
  { tag: "Baku", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Shahdag Mountain Skiing Resort Winter Caravan", price: "58,000", original: "63,000", off: "5,000 Off", dates: ["Jan 08"], goodies: false, isTrending: false },

  // OMAN
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Muscat Grand Mosque & Wahiba Sands Desert Camp", price: "59,999", original: "66,999", off: "7,000 Off", dates: ["Oct 10", "Nov 07", "Dec 05"], goodies: false, isTrending: false },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Wadi Shab Emerald Pools Trekking Adventure", price: "66,000", original: "73,000", off: "7,000 Off", dates: ["Oct 24", "Nov 21"], goodies: true, isTrending: false },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Nizwa Historic Fort & Mountain Canyon Route", price: "54,999", original: null, off: null, dates: ["Nov 14"], goodies: false, isTrending: false },
  { tag: "Oman", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "Salalah Monsoon Greenery Special Backpacker Path", price: "72,000", original: "79,000", off: "7,000 Off", dates: ["Aug 18"], goodies: true, isTrending: false },

  // PHILIPPINES
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "6 nights / 7 days", title: "El Nido Island Hopping & Coron Lagoons Caravan", price: "79,999", original: "89,999", off: "10,000 Off", dates: ["Oct 12", "Nov 09", "Dec 07"], goodies: true, isTrending: true },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Boracay White Beach Sunset Party Retreat", price: "68,500", original: "74,500", off: "6,000 Off", dates: ["Oct 26", "Nov 23"], goodies: false, isTrending: false },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Cebu Whale Shark Snorkeling & Canyoneering Route", price: "72,000", original: null, off: null, dates: ["Nov 16"], goodies: true, isTrending: false },
  { tag: "Philippines", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "8 nights / 9 days", title: "Ultimate Philippines Backpacker Archipelagos Loop", price: "99,999", original: "110,000", off: "10,001 Off", dates: ["Jan 12"], goodies: false, isTrending: false },

  // DUBAI
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "4 nights / 5 days", title: "Burj Khalifa, Dubai Mall & Desert Safari Classic", price: "49,999", original: "54,999", off: "5,000 Off", dates: ["Sep 15", "Oct 13", "Nov 10"], goodies: false, isTrending: true },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Premium Dubai Marina Cruise & Palm Jumeirah Skyway", price: "56,500", original: "61,500", off: "5,000 Off", dates: ["Sep 29", "Oct 27"], goodies: true, isTrending: false },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "3 nights / 4 days", title: "Quick Dubai Shopping & Gold Souk Budget Getaway", price: "39,999", original: null, off: null, dates: ["Oct 06"], goodies: false, isTrending: false },
  { tag: "Dubai", image: "/upcommingGropuTrip/frame-5760-webp-f3b2f0171d-1751532307172.webp", duration: "5 nights / 6 days", title: "Dubai Luxury Theme Parks & Atlantis Aquaventure Special", price: "69,999", original: "76,999", off: "7,000 Off", dates: ["Dec 20"], goodies: true, isTrending: false },
];

// ============================================================
// 3. NORMALIZATION — every trip gets a stable slug + the fields
// the trip detail page (itinerary / inclusions / notes) needs.
// ============================================================
function parseMoney(str) {
  if (!str) return null;
  return Number(String(str).replace(/[^0-9.]/g, "")) || null;
}

function parseDays(duration) {
  const match = duration.match(/(\d+)\s*days?/i);
  return match ? Number(match[1]) : 5;
}

const GENERIC_INCLUDED = [
  "Accommodation as per the itinerary",
  "Daily breakfast at all hotels",
  "Pickup and drop as per common arrival/departure timings",
  "All sightseeing and transfers mentioned in the itinerary",
  "Entry tickets to attractions mentioned in the itinerary",
];

const GENERIC_NOT_INCLUDED = [
  "Flights/trains (can be arranged on request)",
  "5% GST (Goods & Services Tax)",
  "2% TCS (Tax Collected at Source)",
  "Tips for guides, drivers, or hotel staff",
  "Travel insurance",
  "Personal expenses such as laundry, drinks, phone calls, etc.",
  'Any services not explicitly mentioned under "Inclusions"',
];

const GENERIC_NOTES =
  "In case of any cancellations made from the customer's end, the booking amount of the package stands non-refundable (as all bookings related to transportation, accommodations, and other services are made in advance, costing more than the booking amount at times). If the cancellation is from our end, 100% of the package amount is refundable. In case of rescheduling or cancellations with prior notice, please follow these timelines for communication: 15 days prior for weekend trips/treks, 30 days prior for domestic trips, 45 days prior for international trips. Free rescheduling is available. If cancelled, the amount will be refunded as a credit note valid for 2 years. NOTE: flight/train cancellation policies are subject to the terms and conditions of the respective operator.";

function buildItinerary(days, destinationTag) {
  const out = [];
  for (let d = 1; d <= days; d++) {
    if (d === 1) {
      out.push({
        day: d,
        title: `Arrival & Welcome to ${destinationTag}`,
        meals: ["Breakfast"],
        points: [
          "Arrive and get greeted by your tour coordinator.",
          "Transfer to your hotel and check in.",
          "Evening free to settle in and explore nearby.",
        ],
      });
    } else if (d === days) {
      out.push({
        day: d,
        title: "Departure Day",
        meals: ["Breakfast"],
        points: [
          "Check out from your hotel post breakfast.",
          "Transfer to the airport/station as per your schedule.",
          "Depart with memories to last a lifetime.",
        ],
      });
    } else {
      out.push({
        day: d,
        title: `Explore ${destinationTag} – Day ${d}`,
        meals: ["Breakfast"],
        points: [
          "Guided sightseeing covering key regional attractions.",
          "Free time to explore local markets and cafes.",
          "Return to your hotel for an overnight stay.",
        ],
      });
    }
  }
  return out;
}

export const trips = rawTrips.map((t) => {
  const price = parseMoney(t.price);
  const originalPrice = parseMoney(t.original);
  const days = parseDays(t.duration);

  return {
    ...t,
    slug: convertToSlug(t.title),
    destinationTag: t.tag,
    heroImage: t.image,
    price,
    originalPrice,
    discountLabel: t.off,
    destination: t.tag,
    tripDates:
      t.dates && t.dates.length
        ? t.dates.map((date) => ({ date, price: price || 0 }))
        : [{ date: "On Request", price: price || 0 }],
    itinerary: buildItinerary(days, t.tag),
    included: GENERIC_INCLUDED,
    notIncluded: GENERIC_NOT_INCLUDED,
    notes: GENERIC_NOTES,
    isUpcoming: true, // whole catalog doubles as "Upcoming Group Trips"
  };
});

// ============================================================
// 4. HELPERS
// ============================================================
export function getAllTripSlugs() {
  return trips.map((t) => t.slug);
}

export function getTripBySlug(slug) {
  return trips.find((t) => t.slug === slug);
}

export function getTripsByDestinationTag(tag) {
  return trips.filter(
    (t) => convertToSlug(t.destinationTag) === convertToSlug(tag)
  );
}

export function getUpcomingTrips() {
  return trips.filter((t) => t.isUpcoming);
}

export function getTrendingTrips() {
  return trips.filter((t) => t.isTrending);
}

export function getUpcomingTripTags() {
  const tags = new Set(trips.filter((t) => t.isUpcoming).map((t) => t.destinationTag));
  return ["All", ...Array.from(tags)];
}

export function getAllDestinationSlugs() {
  return destinationsMeta.map((d) => convertToSlug(d.name));
}