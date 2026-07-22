import Image from "next/image";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact Us | Capture A Trip",
  description:
    "Get in touch with Capture A Trip — reach out for trip planning, group bookings, or general queries via phone, email, or WhatsApp.",
};

const offices = [
  {
    title: "Capture a Trip India Pvt Ltd - Delhi",
    map: null,
    lines: [
      "1473-G NN-1/9619, Bramh Gali, West Rohtash Nagar, Shahdara, New Delhi -110032",
      "(+91) 8287636079",
    ],
  },
  {
    title: "CaptureaTrip India Pvt Ltd - Faridabad",
    map: "https://maps.app.goo.gl/atteKhQeE5t2ZHKbA",
    lines: [
      "Office No 304, 3rd floor, SRS Tower, Sector-31, Near Mewla Maharajpur Metro Station, Faridabad, Haryana 121003, India",
      "Mobile: +91-8287636079 / 8076760552",
    ],
  },
  {
    title: "CaptureaTrip India Pvt Ltd - Gurgaon",
    map: "https://maps.app.goo.gl/D3fGagaiQW2MSfBx6",
    lines: [
      "Plot no-376, Udyog Vihar Phase 2, opposite Vi John WeWork, Gurgaon, Haryana 122016, India",
      "Mobile: +91-8368653222",
    ],
  },
];

export default function ContactUsPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* Hero */}
      <div className="relative w-full h-[320px] sm:h-[400px] md:h-[500px] overflow-hidden bg-black">
        <Image
          src="/soloweb.webp"
          alt="Contact Capture A Trip"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-6 sm:px-14">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight drop-shadow-md">
            Let's Plan Your Next Trip
          </h1>
          <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl font-medium">
            Questions about an itinerary, group bookings, or a custom trip? Our team replies
            within 24 hours.
          </p>
        </div>
      </div>

      {/* Quick Contact Strip */}
      <section className="w-full bg-[var(--secondary)] py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <a
            href="tel:+918287636079"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-11 h-11 flex items-center justify-center bg-[var(--primary)]/10 group-hover:bg-[var(--primary)] transition-colors">
              <Phone size={18} className="text-[var(--primary)] group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-semibold">(+91) 8287636079</span>
          </a>

          <a
            href="mailto:info@captureatrip.com"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-11 h-11 flex items-center justify-center bg-[var(--primary)]/10 group-hover:bg-[var(--primary)] transition-colors">
              <Mail size={18} className="text-[var(--primary)] group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-semibold">info@captureatrip.com</span>
          </a>

          <a
            href="https://wa.me/+919310660016?text=Hey%21+Capture+A+Trip+I+am+interested+in+your+trips&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-11 h-11 flex items-center justify-center bg-[var(--primary)]/10 group-hover:bg-[var(--primary)] transition-colors">
              <MessageCircle size={18} className="text-[var(--primary)] group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-semibold">(+91) 9310660016</span>
          </a>
        </div>
      </section>

      {/* Form + Offices */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="border-l-4 border-[var(--primary)] pl-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Send Us a Message
            </h2>
            <p className="text-xs sm:text-sm text-black/50 font-medium">
              Fill in your details and we'll get back to you with the best options.
            </p>
          </div>
          <ContactForm />
        </div>

        {/* Offices */}
        <div className="lg:col-span-2">
          <div className="border-l-4 border-[var(--primary)] pl-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Our Offices
            </h2>
            <p className="text-xs sm:text-sm text-black/50 font-medium">
              Walk in or reach out — we're across three cities.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {offices.map((o, idx) => (
              <div
                key={idx}
                className="p-5 border border-black/[0.06] hover:border-[var(--primary)]/30 transition-colors duration-300"
              >
                <h4 className="flex items-center gap-2 font-bold text-black mb-2">
                  <MapPin size={16} className="text-[var(--primary)] shrink-0" />
                  {o.title}
                </h4>
                {o.lines.map((line, lIdx) => (
                  <p key={lIdx} className="text-sm leading-relaxed text-black/60 mb-1">
                    {line}
                  </p>
                ))}
                {o.map && (
                  <a
                    href={o.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-semibold text-[var(--primary)] hover:underline mt-2"
                  >
                    View on Map
                  </a>
                )}
              </div>
            ))}

            <div className="p-5 border border-black/[0.06] flex items-start gap-3">
              <Clock size={16} className="text-[var(--primary)] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-black mb-1 text-sm">Working Hours</h4>
                <p className="text-sm text-black/60 leading-relaxed">
                  Mon – Sat: 10:00 AM – 7:00 PM
                  <br />
                  Sunday: By appointment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}