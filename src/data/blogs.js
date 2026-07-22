import { convertToSlug } from "@/component/utils";

// ============================================================
// BLOGS — single source array. Add/remove posts here only.
// image is a placeholder (picsum, seeded by slug) — replace the
// `image` string per post whenever real images are ready.
// ============================================================
const rawBlogs = [
  {
    title: "Top Places to Visit in Meghalaya on Your Next Trip",
    date: "Apr 5, 2026",
    readTime: "5 Min Read",
    excerpt:
      "From living root bridges to misty waterfalls, here's your guide to exploring the wettest place on Earth.",
    content: [
      "Meghalaya, the abode of clouds, is one of India's most rewarding offbeat destinations — a state defined by rolling hills, thick pine forests, and some of the highest rainfall on the planet.",
      "Start in Shillong, the state capital, known for its cafes, music scene, and easy access to nearby waterfalls like Elephant Falls.",
      "No trip is complete without the living root bridges of Cherrapunji and Mawlynnong — centuries-old bridges grown from the roots of rubber trees.",
      "For the adventurous, Dawki offers crystal-clear river waters and a border crossing view into Bangladesh, while Mawsynram competes with Cherrapunji for the title of wettest place on Earth.",
    ],
  },
  {
    title: "Places to visit in Spiti Valley: A Complete Travel Guide",
    date: "Apr 5, 2026",
    readTime: "5 Min Read",
    excerpt:
      "A high-altitude cold desert packed with monasteries, turquoise lakes, and some of the most dramatic landscapes in the Himalayas.",
    content: [
      "Spiti Valley sits in the rain shadow of the Himalayas, giving it a stark, moon-like landscape unlike anywhere else in India.",
      "Key, Dhankar, and Tabo monasteries are must-visits, each offering centuries of Buddhist heritage and jaw-dropping cliffside settings.",
      "Chandratal Lake, the 'Moon Lake', is the valley's crown jewel — best visited between June and September when the pass is open.",
      "Pack for extreme temperature swings, carry cash (ATMs are rare), and acclimatize properly before pushing to higher altitude villages like Kaza and Langza.",
    ],
  },
  {
    title: "12 Best Things to Do in Vietnam for Culture & Adventure",
    date: "Apr 9, 2026",
    readTime: "5 Min Read",
    excerpt:
      "Cruise Ha Long Bay, explore ancient Hoi An lanterns, and eat your way through Hanoi's street food scene.",
    content: [
      "Vietnam stretches from the misty mountains of the north to the Mekong Delta in the south, offering an enormous range of experiences in one trip.",
      "In Hanoi, wander the Old Quarter and try pho and egg coffee from streetside stalls.",
      "Ha Long Bay's limestone karsts are best seen on an overnight cruise, while Hoi An's ancient town glows every evening under thousands of lanterns.",
      "Further south, Ho Chi Minh City and the Mekong Delta round out a trip that mixes history, food, and natural beauty.",
    ],
  },
  {
    title: "Best Time to Visit Bali: Unlocking Pristine Sunsets",
    date: "Apr 20, 2026",
    readTime: "4 Min Read",
    excerpt:
      "Dry season, shoulder season, or monsoon — here's when to book your Bali trip depending on what you want to do.",
    content: [
      "Bali's dry season, April to October, is the most popular time to visit — expect sunny days, calm seas, and busier beaches.",
      "May, June, and September offer a sweet spot: good weather with fewer crowds and lower prices than peak July–August.",
      "The wet season (November–March) brings short, heavy showers but also lush landscapes and the best surf swells on the west coast.",
      "For the best sunsets, head to Uluwatu or Seminyak between April and October when skies are clearest.",
    ],
  },
];

export const blogs = rawBlogs.map((b, i) => {
  const slug = convertToSlug(b.title);
  return {
    id: i + 1,
    ...b,
    slug,
    image: `https://picsum.photos/seed/${slug}/900/600`,
  };
});

// ============================================================
// HELPERS
// ============================================================
export function getAllBlogSlugs() {
  return blogs.map((b) => b.slug);
}

export function getBlogBySlug(slug) {
  return blogs.find((b) => b.slug === slug);
}

export function getRelatedBlogs(slug, count = 3) {
  return blogs.filter((b) => b.slug !== slug).slice(0, count);
}