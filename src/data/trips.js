// Replace this with a DB / CMS fetch later. Keeping it static for now so
// Next.js can pre-render every trip page at build time.
export const trips = [
  {
    slug: "bali-gili-ubud-7d",
    title: "Bali, Gili & Ubud Getaway",
    destination: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    heroImage: "/trips/bali-hero.jpg",
    price: 48999,
    originalPrice: 53999,
    discountLabel: "₹5,000 Off",
    tripDates: [
      { date: "01 Aug 2026", price: 48999 },
      { date: "15 Aug 2026", price: 48999 },
    ],
    itinerary: [
      {
        day: 1,
        title: "Touch Down In Paradise – Check-in & Chill in Legian",
        meals: ["Breakfast"],
        points: [
          "Land in Bali and get greeted by your tour coordinator.",
          "Transfer to your hotel in Legian, Bali's buzzing beach town.",
          "After check-in, unwind and shake off the jet lag.",
          "Spend your evening soaking in Bali's energy – hit the beach, explore funky cafes, or just enjoy sunset vibes.",
          "Note: Pickups will be arranged at common flight timings.",
        ],
      },
      {
        day: 2,
        title: "Instagram-Worthy Day Out – Fullday Nusa Penida Tour",
        meals: ["Breakfast", "Lunch"],
        points: [
          "Early start for a full-day Nusa Penida West tour.",
          "Visit the island's most iconic viewpoints and beaches.",
          "Indian lunch included on this day.",
          "Return to Legian by evening for some free time.",
        ],
      },
      {
        day: 3,
        title: "Off To The Islands – Transfer To Gili For Pure Paradise",
        meals: ["Breakfast"],
        points: [
          "Check out and transfer to the harbour for your ferry to the Gili Islands.",
          "Arrive in Gili and check in to your beachfront stay.",
          "Evening free to explore the car-free island on foot or by bicycle.",
        ],
      },
      {
        day: 4,
        title: "Dive In – Snorkeling And Island Leisure In Gili",
        meals: ["Breakfast"],
        points: [
          "3-point snorkeling experience around the Gili Islands.",
          "Spot turtles and vibrant reef life in crystal-clear waters.",
          "Rest of the day free for island leisure.",
        ],
      },
      {
        day: 5,
        title:
          "Culture Meets Calm – Transfer To Ubud & Kecak & Fire Dance At Batubulan",
        meals: ["Breakfast"],
        points: [
          "Ferry transfer from the Gili Islands back to Bali.",
          "Onward transfer to Ubud, Bali's cultural heartland.",
          "Evening: witness the Kecak & Fire Dance at Batubulan.",
        ],
      },
      {
        day: 6,
        title: "Adventure Mode On – ATV Ride + Bali Swing",
        meals: ["Breakfast"],
        points: [
          "Get your adrenaline going with a single ATV ride experience.",
          "Head to the famous Alas Harum plantation for the Bali Swing.",
          "Evening free to explore Ubud's markets and cafes.",
        ],
      },
      {
        day: 7,
        title: "Say Goodbye (For Now) – Departure Day",
        meals: ["Breakfast"],
        points: [
          "Check out from your hotel post breakfast.",
          "Transfer to the airport as per your flight timing.",
          "Depart with memories to last a lifetime.",
        ],
      },
    ],
    included: [
      "6 nights accommodation (2 nights in Legian, 2 nights in Gili Islands, 2 nights in Ubud)",
      "Daily breakfast at all hotels, 1 lunch on Day 2",
      "Airport pickup and drop as per Common Flight Timings",
      "Full-day Nusa Penida West tour with Indian Lunch",
      "Ferry transfer from Kuta to Gili Islands (SIC basis)",
      "3-point snorkeling experience in the Gili Islands",
      "Ferry transfer from Gili Islands to Ubud (SIC basis)",
      "Kecak & Fire Dance at Batubulan - A timeless temple preserving Balinese culture and faith",
      "All intercity and local tours and transfers on private basis (excluding ferries)",
      "Entry tickets to all attractions mentioned in the itinerary",
      "Single ATV ride experience in Ubud",
      "Entry to Alas Harum plantation with Bali swing",
    ],
    notIncluded: [
      "Flights (Can be arranged on request)",
      "Local transfer by Cidomo (horse cart) upon arrival at Gili Trawangan to be managed by the guest",
      "5% GST (Goods & Services Tax)",
      "2% TCS (Tax Collected at Source)",
      "Tips for guides, drivers, or hotel staff",
      "Visa fees (Approx. USD 35 per person, payable on arrival)",
      "Travel insurance",
      "Personal expenses such as laundry, drinks, phone calls, etc.",
      'Any services not explicitly mentioned under "Inclusions"',
      "Harbour fee of IDR 20,000 per person on day 3 and day 5",
    ],
    notes:
      "In case of any cancellations made from the customer's end, the booking amount of the package stands non-refundable (as all bookings related to transportation, accommodations, and other services are made in advance, costing more than the booking amount at times). If the cancellation is from our end, 100% of the package amount is refundable. In case of rescheduling or cancellations with prior notice, please follow these timelines for communication: 15 days prior for weekend trips/treks, 30 days prior for domestic trips, 45 days prior for international trips. Free rescheduling is available. If cancelled, the amount will be refunded as a credit note valid for 2 years. In case of cancellations due to government restrictions, natural calamities, protests or any unforeseen circumstances, the cancellations or alternatives will be as follows: you can shift to any other scheduled departure on the same weekend, you can shift to a later date, or you can get 100% of the booking amount as a credit note (valid for 2 years for any fixed departure). Note: flight cancellation policies are subject to the terms and conditions of the respective airline.",
  },
];

export function getAllTripSlugs() {
  return trips.map((t) => t.slug);
}

export function getTripBySlug(slug) {
  return trips.find((t) => t.slug === slug);
}