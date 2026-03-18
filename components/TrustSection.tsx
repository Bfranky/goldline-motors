"use client";
import { useEffect, useRef, useState } from "react";
import { Star, Shield, Users, Award } from "lucide-react";

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { icon: Star, value: "5.0★", label: "Perfect Rating", sub: "100% Score" },
    { icon: Users, value: "10+", label: "Happy Reviews", sub: "All 5-Star" },
    { icon: Shield, value: "100%", label: "Satisfaction", sub: "Guaranteed" },
    { icon: Award, value: "#1", label: "In Alakuko", sub: "Trusted Dealer" },
  ];

  return (
    <section id="trust" className="bg-[#0f0f0f] py-16 md:py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} fill="#fbbf24" color="#fbbf24" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white mb-2">
            PERFECT <span className="text-yellow-400">5.0 RATING</span>
          </h2>
          <p className="text-gray-400 text-lg">
            10 Verified Reviews · 100% Satisfaction Rate
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {["Quality Inspected", "Reliable Cars", "Excellent Service"].map((b) => (
              <span
                key={b}
                className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold px-4 py-1.5 rounded-full"
              >
                ✓ {b}
              </span>
            ))}
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`bg-gradient-to-b from-[#1a1a1a] to-[#111] border border-yellow-400/20 rounded-2xl p-6 text-center transition-all duration-700 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/10 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <s.icon size={28} className="text-yellow-400 mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-[Rajdhani] font-black text-yellow-400 mb-1">
                {s.value}
              </div>
              <div className="text-white font-semibold text-sm">{s.label}</div>
              <div className="text-gray-500 text-xs mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Recent sale */}
        <div
          className={`mt-8 bg-gradient-to-r from-yellow-400/10 via-yellow-400/5 to-transparent border border-yellow-400/20 rounded-2xl p-5 flex flex-wrap items-center gap-4 transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
            <span className="text-black font-black text-lg">🚗</span>
          </div>
          <div>
            <p className="text-yellow-400 font-bold text-sm">Recent Sale!</p>
            <p className="text-white font-semibold">
              2016 Honda Accord — Happy Customer!
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              "Wonderful experience!" — Ogundijo Matthew ⭐⭐⭐⭐⭐
            </p>
          </div>
          <a
            href="#inventory"
            className="ml-auto bg-yellow-400 text-black font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-yellow-300 transition-colors shrink-0"
          >
            View Inventory
          </a>
        </div>
      </div>
    </section>
  );
}
