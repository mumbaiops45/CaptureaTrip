import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  ShieldCheck,
  Users,
  Heart,
  MapPin,
  Award,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "About Us | Capture A Trip",
  description:
    "Capture A Trip is a group-travel company crafting curated backpacking, road trip, and cultural adventures across India and the world.",
};

const stats = [
  { label: "Trips Curated", value: "500+" },
  { label: "Happy Travelers", value: "25,000+" },
  { label: "Destinations", value: "30+" },
  { label: "Years on the Road", value: "10+" },
];

const values = [
  {
    icon: Compass,
    title: "Offbeat by Design",
    desc: "We chase the trail less traveled — hidden valleys, local homestays, and routes you won't find in a standard brochure.",
  },
  {
    icon: Users,
    title: "Built for Groups",
    desc: "Every itinerary is designed around the group travel experience — shared campfires, new friendships, and a crew that has your back.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    desc: "Vetted stays, experienced trip leads, and 24x7 on-ground support so you can focus on the adventure, not the logistics.",
  },
  {
    icon: Heart,
    title: "Community Driven",
    desc: "Our travelers keep coming back — not just for the destinations, but for the community we've built one trip at a time.",
  },
];

const offices = [
  {
    title: "Delhi",
    lines: [
      "1473-G NN-1/9619, Bramh Gali, West Rohtash Nagar, Shahdara, New Delhi -110032",
      "(+91) 8287636079",
    ],
  },
  {
    title: "Faridabad",
    lines: [
      "Office No 304, 3rd floor, SRS Tower, Sector-31, Near Mewla Maharajpur Metro Station, Faridabad, Haryana 121003",
      "+91-8287636079 / 8076760552",
    ],
  },
  {
    title: "Gurgaon",
    lines: [
      "Plot no-376, Udyog Vihar Phase 2, opposite Vi John WeWork, Gurgaon, Haryana 122016",
      "+91-8368653222",
    ],
  },
];

export default function AboutUsPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* Hero */}
      <div className="relative w-full h-[320px] sm:h-[400px] md:h-[500px] overflow-hidden bg-black">
        <Image
          src="/soloweb.webp"
          alt="Capture A Trip — About Us"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-6 sm:px-14">
          <span className="inline-flex items-center gap-1.5 bg-[var(--primary)] text-white text-[11px] font-bold uppercase tracking-wide px-3 py-1.5 mb-4">
            <Sparkles size={12} />
            Since 2016
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight drop-shadow-md">
            We Turn Wanderlust Into Itineraries
          </h1>
          <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl font-medium">
            Capture A Trip has spent the last decade building group adventures that go beyond
            the postcard — real trails, real people, real stories.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="border-l-4 border-[var(--primary)] pl-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Our Story
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-black/70 mb-4">
            What started as a small group of friends chasing mountain passes and coastal
            roads has grown into a full-fledged travel company — but the mission hasn't
            changed. We believe travel is better shared, and the best memories come from
            trips that push a little past the ordinary.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-black/70 mb-4">
            Today, our team plans and runs group departures across Ladakh, Spiti, the
            Northeast, and international routes spanning Southeast Asia, the Middle East,
            and Europe — all backed by trip leads who know the terrain personally.
          </p>
          <Link
            href="/#explore-destinations"
            className="inline-flex items-center gap-2 mt-2 text-sm font-bold text-[var(--primary)] hover:gap-3 transition-all"
          >
            Explore our destinations
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-sm">
          <Image
            src="/soloweb.webp"
            alt="Group travel with Capture A Trip"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="w-full bg-[var(--secondary)] py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, idx) => (
            <div key={idx}>
              <div className="text-3xl sm:text-4xl font-black text-[var(--primary)] mb-1">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm font-medium opacity-80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-2">
            Why Travelers Choose Us
          </h2>
          <p className="text-sm text-black/50 font-medium max-w-xl mx-auto">
            Every trip we run is built around four things we won't compromise on.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={idx}
                className="p-6 border border-black/[0.06] hover:border-[var(--primary)]/30 transition-colors duration-300"
              >
                <div className="w-11 h-11 flex items-center justify-center bg-[var(--primary)]/10 mb-4">
                  <Icon size={20} className="text-[var(--primary)]" />
                </div>
                <h3 className="font-bold text-black mb-2">{v.title}</h3>
                <p className="text-sm text-black/60 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offices */}
      <section className="w-full bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-14">
          <div className="flex items-center gap-2 mb-10">
            <Award size={20} className="text-[var(--primary)]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Our Offices
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((o, idx) => (
              <div key={idx} className="border-t border-white/10 pt-5">
                <h4 className="flex items-center gap-2 font-semibold mb-3">
                  <MapPin size={16} className="text-[var(--primary)] shrink-0" />
                  {o.title}
                </h4>
                {o.lines.map((line, lIdx) => (
                  <p key={lIdx} className="text-sm leading-relaxed opacity-70 mb-1">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-3">
          Ready for your next trip?
        </h2>
        <p className="text-sm text-black/50 font-medium max-w-md mx-auto mb-6">
          Browse our upcoming group departures and find one that matches your travel style.
        </p>
        <Link
          href="/#explore-destinations"
          className="inline-flex items-center gap-2 bg-[var(--primary)] text-white text-sm font-bold px-6 py-3 hover:brightness-95 transition-all"
        >
          View Upcoming Trips
          <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}