"use client";
import { useEffect, useRef, useState } from "react";
import { Star, Shield, HeartHandshake, Car, MapPin, CreditCard } from "lucide-react";

const benefits = [
  {
    icon: Star,
    title: "Perfect Track Record",
    text: "5.0-star rating with 10 verified reviews. Every single customer has left satisfied — our reviews mention reliability, quality cars, and wonderful service.",
    accent: "5.0★",
  },
  {
    icon: Shield,
    title: "Quality You Can Trust",
    text: "Every vehicle undergoes thorough mechanical and body inspection before we stock it. We only sell cars we'd confidently drive ourselves. No surprises, no regrets.",
    accent: "Inspected",
  },
  {
    icon: HeartHandshake,
    title: "Excellent Customer Service",
    text: "Repeatedly rated for 'nice customer service' in reviews. From browsing to ownership — we guide you every step. You're not just a customer, you're family.",
    accent: "5★ Service",
  },
  {
    icon: Car,
    title: "Wide Selection",
    text: "Japanese, European, American cars. SUVs, sedans, luxury vehicles. Nigerian and foreign used. Every budget and every need covered under one roof.",
    accent: "All Types",
  },
  {
    icon: MapPin,
    title: "Easy to Find",
    text: "1 Unity Road, directly opposite Justice, Alakuko. Safe parking, accessible by public transport, and perfect for test drives on Unity Road.",
    accent: "Alakuko",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment Options",
    text: "Trade-ins welcome! We evaluate your old car fairly and apply its value to your new purchase. Financing guidance available — transparent pricing, no hidden fees.",
    accent: "Flexible",
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#0f0f0f]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Why Choose Us
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white">
            Why Customers Love{" "}
            <span className="text-yellow-400">GOLDLINE MOTORS</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`bg-[#161616] border border-white/5 hover:border-yellow-400/30 rounded-2xl p-6 group transition-all duration-500 hover:shadow-xl hover:shadow-yellow-400/5 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 group-hover:bg-yellow-400/20 flex items-center justify-center transition-colors">
                  <b.icon size={22} className="text-yellow-400" />
                </div>
                <span className="text-xs font-bold bg-yellow-400/10 text-yellow-400 px-3 py-1 rounded-full border border-yellow-400/20">
                  {b.accent}
                </span>
              </div>
              <h3 className="text-xl font-[Rajdhani] font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {b.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
