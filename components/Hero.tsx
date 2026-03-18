"use client";
import { useEffect, useState } from "react";
import { MapPin, Clock, Star, ChevronDown } from "lucide-react";

const tickers = [
  "⭐ Perfect 5.0 Rating",
  "🚗 Quality Guaranteed",
  "💰 Easy Financing",
  "🔄 Trade-Ins Welcome",
  "✅ 100% Satisfaction",
  "🔑 Test Drives Available",
  "📋 Documentation Support",
  "🏆 Best Dealer in Alakuko",
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1616455579100-2ceaa4eb6d37?w=1800&q=80')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/80" />

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      {/* Content */}
      <div className="relative flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div
          className={`max-w-3xl transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Rating badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/40 rounded-full px-4 py-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
              ))}
            </div>
            <span className="text-yellow-400 font-bold text-sm">
              5.0 Perfect Rating
            </span>
            <span className="text-gray-400 text-sm">• 10 Reviews</span>
          </div>

          {/* Heading */}
          <h1 className="font-[Rajdhani] font-black leading-none mb-3">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl gold-shimmer">
              GOLDLINE
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white">
              MOTORS
            </span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl font-[Rajdhani] text-yellow-400 font-semibold mb-2">
            Drive Your Dream Car Today
          </p>
          <p className="text-gray-300 text-base sm:text-lg mb-8">
            Quality Cars &bull; Excellent Service &bull; Trusted by Lagos
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <MapPin size={15} className="text-yellow-400 shrink-0" />
              <span>Unity Road, Alakuko — Opposite Justice</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <Clock size={15} className="text-yellow-400 shrink-0" />
              <span>Mon–Sun: 9 AM – 6 PM</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => handleScroll("#inventory")}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-4 rounded-lg text-base transition-all hover:scale-105 shadow-lg shadow-yellow-400/20"
            >
              View Available Cars
            </button>
            <a
              href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27m%20interested%20in%20buying%20a%20quality%20used%20car.%20Can%20you%20help%20me%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-lg text-base transition-all hover:scale-105"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+2348056552504"
              className="border border-white/30 hover:border-yellow-400 text-white hover:text-yellow-400 font-semibold px-8 py-4 rounded-lg text-base transition-all"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Ticker bar */}
      <div className="relative bg-yellow-400 py-3 overflow-hidden">
        <div className="ticker-inner gap-12">
          {[...tickers, ...tickers].map((item, i) => (
            <span key={i} className="text-black font-bold text-sm mx-8 shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll down */}
      <button
        onClick={() => handleScroll("#trust")}
        className="absolute bottom-24 right-8 hidden md:flex flex-col items-center gap-1 text-gray-400 hover:text-yellow-400 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
}
