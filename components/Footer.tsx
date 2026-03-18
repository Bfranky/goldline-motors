"use client";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Available Cars", href: "#inventory" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
  { label: "FAQ", href: "#faq" },
];

const popularSearches = [
  "Honda Cars",
  "Toyota Vehicles",
  "SUVs for Sale",
  "Luxury Cars",
  "Affordable Cars",
  "Trade-In Service",
  "Foreign Used Cars",
  "Nigerian Used Cars",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080808] border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 - Brand */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-[Rajdhani] font-black gold-shimmer">
                GOLDLINE
              </span>
              <span className="text-2xl font-[Rajdhani] font-black text-white">
                {" "}MOTORS
              </span>
            </div>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-base">★</span>
              ))}
              <span className="text-yellow-400 font-bold text-sm ml-1">5.0</span>
            </div>
            <p className="text-gray-500 text-xs mb-4">
              10 Verified Reviews · 100% Satisfaction
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Your trusted car dealer in Alakuko, Lagos. Quality pre-owned
              vehicles, excellent service, and perfect customer satisfaction.
            </p>
            {/* Social icons placeholder */}
            <div className="flex gap-3">
              {["f", "in", "tw", "ig"].map((s) => (
                <div
                  key={s}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-yellow-400/20 border border-white/10 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="text-gray-400 text-xs font-bold uppercase">
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="font-[Rajdhani] font-bold text-white text-lg mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-gray-400 hover:text-yellow-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-yellow-400/40 group-hover:bg-yellow-400 transition-colors" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - Popular Searches */}
          <div>
            <h4 className="font-[Rajdhani] font-bold text-white text-lg mb-5">
              Popular Searches
            </h4>
            <ul className="space-y-2.5">
              {popularSearches.map((s) => (
                <li key={s}>
                  <a
                    href="#inventory"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#inventory");
                    }}
                    className="text-gray-400 hover:text-yellow-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-yellow-400/40 group-hover:bg-yellow-400 transition-colors" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 - Contact */}
          <div>
            <h4 className="font-[Rajdhani] font-bold text-white text-lg mb-5">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-yellow-400 mt-0.5 shrink-0" />
                <p className="text-gray-400 text-sm">
                  1 Unity Road, Opposite Justice<br />
                  Alakuko, Ojokoro, Lagos
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-yellow-400 shrink-0" />
                <a
                  href="tel:+2348056552504"
                  className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
                >
                  0805 655 2504
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-yellow-400 shrink-0" />
                <p className="text-gray-400 text-sm">
                  Mon–Sun: 9 AM – 6 PM
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-yellow-400 shrink-0" />
                <a
                  href="mailto:info@goldlinemotors.com"
                  className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
                >
                  info@goldlinemotors.com
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg text-sm transition-all w-full"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            © 2026 GOLDLINE MOTORS. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Privacy Policy
            </a>
            <span className="text-gray-700">·</span>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
