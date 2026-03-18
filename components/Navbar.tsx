"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Inventory", href: "#inventory" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav("#home")}
            className="flex items-center gap-2"
          >
            <span className="text-2xl md:text-3xl font-black tracking-wider gold-shimmer font-[Rajdhani]">
              GOLDLINE
            </span>
            <span className="text-2xl md:text-3xl font-black tracking-wider text-white font-[Rajdhani]">
              MOTORS
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                className="text-gray-300 hover:text-yellow-400 transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+2348056552504"
              className="flex items-center gap-2 text-yellow-400 border border-yellow-400 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-400 hover:text-black transition-all"
            >
              <Phone size={15} />
              0805 655 2504
            </a>
            <a
              href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27m%20interested%20in%20buying%20a%20quality%20used%20car.%20Can%20you%20help%20me%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-300 transition-all"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-black/95 border-t border-yellow-400/20 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                className="text-gray-200 hover:text-yellow-400 hover:bg-yellow-400/5 text-left px-6 py-3 font-medium tracking-wide transition-colors"
              >
                {l.label}
              </button>
            ))}
            <div className="flex flex-col gap-2 px-4 pt-3 border-t border-white/10 mt-2">
              <a
                href="tel:+2348056552504"
                className="flex items-center justify-center gap-2 border border-yellow-400 text-yellow-400 py-3 rounded-lg font-semibold"
              >
                <Phone size={15} /> Call 0805 655 2504
              </a>
              <a
                href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27m%20interested%20in%20a%20car."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white py-3 rounded-lg font-bold text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
