"use client";
import { useEffect, useRef, useState } from "react";
import { Search, Calendar, Car, Handshake, CheckCircle } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Browse Our Inventory",
    text: "Check our available cars online or visit our showroom. Call to ask about specific makes and models — we update stock regularly.",
  },
  {
    num: "02",
    icon: Calendar,
    title: "Schedule a Visit",
    text: "Book your showroom visit at 1 Unity Road, Alakuko. See the car in person, inspect thoroughly, and ask all your questions.",
  },
  {
    num: "03",
    icon: Car,
    title: "Take a Test Drive",
    text: "Experience your dream car on the road. Check ride quality, test all features, and make a fully informed decision.",
  },
  {
    num: "04",
    icon: Handshake,
    title: "Negotiate & Finance",
    text: "Transparent pricing discussion. Trade-in evaluation available. Financing guidance and flexible payment options to suit your budget.",
  },
  {
    num: "05",
    icon: CheckCircle,
    title: "Drive Away Happy!",
    text: "Quick paperwork, documentation support provided, and after-sales care. Drive your dream car home — we're here even after purchase.",
  },
];

const brands = ["Honda", "Toyota", "Mercedes-Benz", "Lexus", "BMW", "Nissan", "Ford", "Volkswagen"];

export default function HowToBuy() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Steps */}
      <section className="py-20 md:py-28 bg-[#0f0f0f]" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
              Buying Process
            </p>
            <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white">
              Your Journey to{" "}
              <span className="text-yellow-400">Car Ownership</span>
            </h2>
          </div>

          {/* Steps - desktop horizontal, mobile vertical */}
          <div className="hidden lg:grid grid-cols-5 gap-6 relative">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`relative flex flex-col items-center text-center transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Connector */}
                {i < steps.length - 1 && (
                  <div className="absolute top-10 left-[58%] right-0 h-0.5 bg-gradient-to-r from-yellow-400/50 to-transparent" />
                )}
                {/* Circle */}
                <div className="relative w-20 h-20 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center mb-4 z-10">
                  <s.icon size={28} className="text-yellow-400" />
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-[Rajdhani] font-bold text-white text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>

          {/* Mobile vertical steps */}
          <div className="lg:hidden flex flex-col gap-6">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`flex gap-4 transition-all duration-700 ${
                  visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center shrink-0">
                    <s.icon size={20} className="text-yellow-400" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-yellow-400/20 mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <span className="text-yellow-400 text-xs font-bold">{s.num}</span>
                  <h3 className="font-[Rajdhani] font-bold text-white text-xl mb-1">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a
              href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27d%20like%20to%20schedule%20a%20showroom%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-4 rounded-lg text-base transition-all hover:scale-105 shadow-lg shadow-yellow-400/20"
            >
              Start Your Journey Today
            </a>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-14 bg-black border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-gray-500 text-sm font-semibold tracking-widest uppercase mb-8">
            Top Brands We Stock
          </h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {brands.map((brand) => (
              <div
                key={brand}
                className="bg-white/3 hover:bg-yellow-400/10 border border-white/5 hover:border-yellow-400/30 rounded-xl py-4 px-2 flex items-center justify-center transition-all cursor-default"
              >
                <span className="text-gray-300 font-semibold text-xs text-center leading-tight">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
