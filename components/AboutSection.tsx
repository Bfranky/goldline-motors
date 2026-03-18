"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const features = [
    "Thoroughly inspected vehicles — reliability guaranteed",
    "Wide selection: Nigerian used & foreign used cars",
    "Easy location — Unity Road, opposite Justice landmark",
    "Transparent pricing with no hidden fees",
    "Trade-in evaluations & financing guidance",
    "After-sales support and documentation help",
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="GOLDLINE MOTORS Showroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 bg-yellow-400 text-black rounded-2xl p-4 shadow-xl">
              <div className="text-3xl font-[Rajdhani] font-black leading-none">5.0★</div>
              <div className="text-xs font-bold">PERFECT</div>
              <div className="text-xs font-semibold">RATING</div>
            </div>
            {/* Gold border accent */}
            <div className="absolute -top-3 -left-3 w-full h-full border-2 border-yellow-400/20 rounded-2xl -z-10" />
          </div>

          {/* Text */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
              About Us
            </p>
            <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white leading-tight mb-6">
              Welcome to{" "}
              <span className="text-yellow-400">GOLDLINE MOTORS</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              GOLDLINE MOTORS is Alakuko's most trusted car dealership, proudly serving
              Lagos with a{" "}
              <span className="text-yellow-400 font-semibold">
                perfect 5.0-star rating
              </span>{" "}
              from every single customer. We specialize in quality pre-owned
              vehicles — both Nigerian used and foreign used — sourced from
              trusted suppliers and rigorously inspected before hitting our lot.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Located at <strong className="text-white">1 Unity Road, opposite Justice</strong> in
              Alakuko, we've built our reputation on transparency, reliability, and
              genuine care for every customer. Whether you need a fuel-efficient
              compact, a family SUV, or a luxury sedan, our expert team is here to
              guide you every step of the way — from first viewing to driving away happy.
            </p>

            {/* Features list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle size={17} className="text-yellow-400 mt-0.5 shrink-0" />
                  <span className="text-gray-300 text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="#inventory"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#inventory")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-7 py-3.5 rounded-lg transition-all hover:scale-105"
              >
                Browse Cars
              </a>
              <a
                href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20Tell%20me%20more%20about%20your%20dealership."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold px-7 py-3.5 rounded-lg transition-all"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
