"use client";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CreditCard,
} from "lucide-react";

const domesticLinks = [
  { label: "Meghalaya Tour Packages", href: "https://www.captureatrip.com/meghalaya-tour-package" },
  { label: "Spiti Tour Packages", href: "https://www.captureatrip.com/spiti-valley" },
  { label: "Himachal Tour Packages", href: "https://www.captureatrip.com/himachal-tour-packages" },
  { label: "Tawang Tour Packages", href: "https://www.captureatrip.com/tawang-tour-packages" },
  { label: "Uttarakhand Tour Packages", href: "https://www.captureatrip.com/uttarakhand-tour-packages" },
  { label: "Kashmir Tour Packages", href: "https://www.captureatrip.com/kashmir-tour-package" },
  { label: "Ladakh Tour Packages", href: "https://www.captureatrip.com/leh-ladakh-tour-packages" },
  { label: "Rajasthan Tour Packages", href: "https://www.captureatrip.com/rajasthan-tour-packages" },
  { label: "Kedarnath Tour Packages", href: "https://www.captureatrip.com/kedarnath-tour-packages" },
  { label: "Kerala Tour Packages", href: "https://www.captureatrip.com/kerala-tour-packages" },
  { label: "Andaman Tour Packages", href: "https://www.captureatrip.com/andaman-tour-packages" },
];

const internationalLinks = [
  { label: "Northern Lights Tour Packages", href: "https://www.captureatrip.com/northern-lights-tour-package" },
  { label: "Georgia Tour Packages", href: "https://www.captureatrip.com/georgia-tour-packages" },
  { label: "Vietnam Tour Packages", href: "https://www.captureatrip.com/vietnam-tour-package" },
  { label: "Bali Tour Packages", href: "https://www.captureatrip.com/bali-tour-packages" },
  { label: "Europe Tour Packages", href: "https://www.captureatrip.com/europe-tour-packages" },
  { label: "Almaty Tour Packages", href: "https://www.captureatrip.com/almaty-tour-packages" },
  { label: "Thailand Tour Packages", href: "https://www.captureatrip.com/thailand-tour-packages" },
  { label: "Dubai Tour Packages", href: "https://www.captureatrip.com/dubai-tour-package" },
  { label: "Cambodia Tour Packages", href: "https://www.captureatrip.com/cambodia-tour-packages" },
  { label: "Bhutan Tour Packages", href: "https://www.captureatrip.com/bhutan-tour-packages" },
  { label: "Japan Tour Packages", href: "https://www.captureatrip.com/japan-tour-package" },
  { label: "Sri Lanka Tour Packages", href: "https://www.captureatrip.com/sri-lanka-tour-packages" },
  { label: "Nepal Tour Packages", href: "https://www.captureatrip.com/nepal-tour-packages" },
  { label: "Maldives Tour Packages", href: "https://www.captureatrip.com/maldives-tour-packages" },
  { label: "Singapore Tour Packages", href: "https://www.captureatrip.com/singapore-tour-packages" },
  { label: "Mauritius Tour Packages", href: "https://www.captureatrip.com/trip/mauritius-tour" },
  { label: "Malaysia Tour Packages", href: "https://www.captureatrip.com/malaysia-tour-packages" },
];

const quickLinks = [
  { label: "About Us", href: "https://www.captureatrip.com/about-us" },
  { label: "Blogs", href: "https://www.captureatrip.com/travel-blogs" },
  { label: "Contact Us", href: "https://www.captureatrip.com/contact-us" },
  { label: "Privacy Policy", href: "https://www.captureatrip.com/privacy-policy" },
  { label: "Cancellation Policy", href: "https://www.captureatrip.com/cancellation-policy" },
  { label: "Terms & Conditions", href: "https://www.captureatrip.com/terms-and-conditions" },
  { label: "Wellness Retreats", href: "https://www.captureatrip.com/wellness-retreats" },
  { label: "Corporate Tours", href: "https://www.captureatrip.com/corporate-tours" },
  { label: "News and Press", href: "https://www.captureatrip.com/news-and-press" },
];

const addresses = [
  {
    title: "Capture a Trip India Pvt Ltd - Delhi",
    lines: [
      "1473-G NN-1/9619, Bramh Gali, West Rohtash Nagar, Shahdara, New Delhi -110032",
      "(+91) 8287636079",
    ],
    map: null,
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

const socials = [
  { 
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ), 
    href: "#" 
  },
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Top Image */}
      <div className="w-full">
        <img
          src="/footer-website-25july.webp"
          alt="Capture A Trip"
          className="w-full h-40 sm:h-56 md:h-72 object-cover"
        />
      </div>

      {/* Main Column Section */}
      <div className="bg-[var(--secondary)] ">
        {/* Changed parent layout to grid-cols-5 on desktop to natively host a wider international column */}
        <div className="max-w-7xl mx-auto px-14 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1 - Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="text-sm hover:underline opacity-80 hover:opacity-100">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 - Domestic */}
          <div>
            <h3 className="mb-4 font-semibold text-lg">Domestic Trips</h3>
            <ul className="space-y-2">
              {domesticLinks.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="text-sm hover:underline opacity-80 hover:opacity-100">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - International (Now spanning 2 column spaces dynamically) */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="mb-4 font-semibold text-lg text-center">International Trips</h3>
            {/* Split strictly into two perfectly balanced inline columns */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {internationalLinks.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="text-sm hover:underline opacity-80 hover:opacity-100 block truncate">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Talk To Us */}
          <div>
            <h3 className="mb-4 font-semibold text-lg">Talk To Us</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+918287636079" className="flex items-center gap-2 text-sm hover:underline opacity-80 hover:opacity-100">
                  <Phone size={16} />
                  (+91) 8287636079
                </a>
              </li>
              <li>
                <a href="mailto:info@captureatrip.com" className="flex items-center gap-2 text-sm hover:underline opacity-80 hover:opacity-100">
                  <Mail size={16} />
                  info@captureatrip.com
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/+919310660016?text=Hey%21+Capture+A+Trip+I+am+interested+in+your+trips&type=phone_number&app_absent=0"
                  className="flex items-center gap-2 text-sm hover:underline opacity-80 hover:opacity-100"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  (+91) 9310660016
                </a>
              </li>
            </ul>

            <p className="text-sm mt-5 mb-3 opacity-90">Follow us on</p>
            <div className="flex items-center gap-3">
              {socials.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <a 
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Address Grid */}
        <div className="max-w-7xl mx-auto px-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/20 pt-8">
            {addresses.map((addr, idx) => (
              <div key={idx} className="text-sm">
                <h4 className="mb-2 flex items-center gap-2 font-medium">
                  <MapPin size={16} className="shrink-0" />
                  {addr.title}
                </h4>
                {addr.map && (
                  <a 
                    href={addr.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline block mb-1 opacity-80 hover:opacity-100"
                  >
                    View on Map
                  </a>
                )}
                {addr.lines.map((line, lIdx) => (
                  <p key={lIdx} className="text-sm leading-relaxed mb-1 opacity-80">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[var(--primary)] ">
        <div className="max-w-7xl mx-auto px-14 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-center sm:text-left opacity-80">
            © 2016 - 2026 Capture A Trip India Pvt Ltd. All rights reserved
          </p>
          <div className="flex items-center gap-3">
            <CreditCard size={20} />
            <span className="text-sm opacity-80">Visa</span>
            <span className="text-sm opacity-80">Mastercard</span>
            <span className="text-sm opacity-80">UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}