"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Users, 
  Tag, 
  Compass, 
  Briefcase, 
  Car, 
  Globe, 
  Info, 
  Plane, 
  Home, 
  Sparkles, 
  Bike, 
  Milestone, 
  Heart, 
  Smile, 
  Mountain, 
  School, 
  Building, 
  Newspaper, 
  Star,
  Search,
  Phone,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronUp
} from "lucide-react";

const menuData = [
  {
    label: "Group Trips",
    icon: <Users className="w-4 h-4" />,
    sub: [
      { label: "International Trips", icon: <Plane className="w-4 h-4" /> },
      { label: "Domestic Trips", icon: <Home className="w-4 h-4" /> },
    ],
  },
  {
    label: "Deals",
    icon: <Tag className="w-4 h-4" />,
    sub: [{ label: "Northern Lights Early Bird", icon: <Sparkles className="w-4 h-4" /> }],
  },
  {
    label: "Travel Styles",
    icon: <Compass className="w-4 h-4" />,
    sub: [
      { label: "Bike Trips", icon: <Bike className="w-4 h-4" /> },
      { label: "Spiritual Trips", icon: <Milestone className="w-4 h-4" /> },
      { label: "The Match Maker", icon: <Heart className="w-4 h-4" /> },
      { label: "Wellness Retreats", icon: <Smile className="w-4 h-4" /> },
      { label: "Treks", icon: <Mountain className="w-4 h-4" /> },
    ],
  },
  {
    label: "Upcoming Group Trips",
    icon: <Briefcase className="w-4 h-4" />,
    sub: null,
  },
  {
    label: "Weekend Trip",
    icon: <Car className="w-4 h-4" />,
    sub: null,
  },
  {
    label: "Customised Trips",
    icon: <Globe className="w-4 h-4" />,
    sub: [
      { label: "International Trips", icon: <Plane className="w-4 h-4" /> },
      { label: "Domestic Trips", icon: <Home className="w-4 h-4" /> },
      { label: "Corporate Trips", icon: <School className="w-4 h-4" /> },
    ],
  },
  {
    label: "More about us",
    icon: <Info className="w-4 h-4" />,
    sub: [
      { label: "About CAT", icon: <Building className="w-4 h-4" /> },
      { label: "News and Press", icon: <Newspaper className="w-4 h-4" /> },
      { label: "Reviews", icon: <Star className="w-4 h-4" /> },
    ],
  },
];

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="w-full sticky top-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-[var(--primary)] overflow-hidden h-9 flex items-center relative w-full">
        <div className="marquee-container flex whitespace-nowrap w-full">
          <div className="marquee-track flex items-center gap-2 px-4 shrink-0">
            <Car className="text-white w-4 h-4" />
            <span className="text-white text-sm font-medium">
              Special Summer Sale! Get up to 30% off on all international bookings. Use code: TRAVEL2026
            </span>
          </div>
          <div className="marquee-track flex items-center gap-2 px-4 shrink-0" aria-hidden="true">
            <Car className="text-white w-4 h-4" />
            <span className="text-white text-sm font-medium">
              Special Summer Sale! Get up to 30% off on all international bookings. Use code: TRAVEL2026
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="bg-white w-full border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3">
          {/* Logo with Next.js Link and Text Brand */}
          <div className="flex items-center shrink-0">
            <Link 
              href="/" 
              className="text-2xl font-extrabold tracking-tight text-[var(--primary)] select-none hover:opacity-90 transition-opacity"
            >
              Smira Club
            </Link>
          </div>

          {/* Search Box */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="flex items-center w-full border border-gray-300 rounded-md px-3 py-2 gap-2 focus-within:ring-2 focus-within:ring-[var(--primary)]/50">
              <input
                type="text"
                placeholder="Search trips, destinations..."
                className="w-full outline-none bg-transparent text-sm order-1"
              />
              <Search className="w-4 h-4 text-gray-400 order-2" />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-sm font-medium">
              <Phone className="w-4 h-4 text-gray-600" />
              <span>+91 98765 43210</span>
            </div>
            
            <button className="bg-[var(--primary)] text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 hover:brightness-95 transition-all">
              <User className="w-4 h-4" />
              <span>Login</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-2xl text-gray-700 focus:outline-none"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3">
          <div className="flex items-center w-full border border-gray-300 rounded-md px-3 py-2 gap-2">
            <input
              type="text"
              placeholder="Search trips, destinations..."
              className="w-full outline-none bg-transparent text-sm order-1"
            />
            <Search className="w-4 h-4 text-gray-400 order-2" />
          </div>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="bg-[var(--primary)] w-full hidden md:block" ref={navRef}>
        <div className="max-w-7xl mx-auto flex items-center px-4">
          {menuData.map((item, idx) => (
            <div
              key={idx}
              className="relative"
              onMouseEnter={() => item.sub && setOpenIndex(idx)}
              onMouseLeave={() => item.sub && setOpenIndex(null)}
            >
              <button className="flex items-center gap-2 text-white text-sm font-medium px-4 py-3 whitespace-nowrap opacity-90 hover:opacity-100 transition-opacity">
                {item.icon}
                <span>{item.label}</span>
                {item.sub && <ChevronDown className="w-3 h-3 opacity-70" />}
              </button>

              {item.sub && openIndex === idx && (
                <div className="absolute left-0 top-full bg-white rounded-md shadow-lg min-w-[240px] py-2 z-50 border border-gray-100">
                  {item.sub.map((s, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <span className="text-gray-400">{s.icon}</span>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="bg-[var(--primary)] w-full md:hidden max-h-[70vh] overflow-y-auto">
          {menuData.map((item, idx) => (
            <div key={idx} className="border-b border-white/10">
              <button
                className="w-full flex items-center justify-between gap-1 text-white text-sm font-medium px-4 py-3.5"
                onClick={() =>
                  item.sub
                    ? setMobileSubOpen(mobileSubOpen === idx ? null : idx)
                    : null
                }
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.sub && (
                  <span>
                    {mobileSubOpen === idx ? (
                      <ChevronUp className="w-4 h-4 opacity-70" />
                    ) : (
                      <ChevronDown className="w-4 h-4 opacity-70" />
                    )}
                  </span>
                )}
              </button>

              {item.sub && mobileSubOpen === idx && (
                <div className="bg-white py-1">
                  {item.sub.map((s, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-3 px-8 py-2.5 text-sm text-gray-700 border-b border-gray-50 last:border-0"
                    >
                      <span className="text-gray-400">{s.icon}</span>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        .marquee-container {
          display: flex;
          width: max-content;
        }
        .marquee-track {
          animation: marqueeMove 25s linear infinite;
        }
        @keyframes marqueeMove {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}