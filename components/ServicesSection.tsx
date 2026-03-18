"use client";
import { useEffect, useRef, useState } from "react";
import { Search, RefreshCw, CreditCard, Car, FileText, HeartHandshake } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Quality Inspection",
    items: ["Full mechanical inspection", "Body condition verified", "Only reliable cars stocked", "Your safety is our priority"],
  },
  {
    icon: RefreshCw,
    title: "Trade-Ins Welcome",
    items: ["Fair valuation guaranteed", "Use towards your new car", "Quick, hassle-free process", "Call for instant quote"],
  },
  {
    icon: CreditCard,
    title: "Financing Assistance",
    items: ["Financing option guidance", "Connect with trusted lenders", "Help with bank requirements", "Flexible solutions available"],
  },
  {
    icon: Car,
    title: "Test Drives",
    items: ["No pressure, take your time", "Multiple cars? Test them all!", "Safe, supervised drives", "Book your test drive today"],
  },
  {
    icon: FileText,
    title: "Documentation Support",
    items: ["Vehicle paper assistance", "Transfer of ownership", "Registration assistance", "We handle the paperwork"],
  },
  {
    icon: HeartHandshake,
    title: "After-Sales Support",
    items: ["Here for you post-purchase", "Trusted mechanics recommended", "Genuine parts guidance", "Your success is our success"],
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 md:py-28 bg-[#0f0f0f]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Our Services
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white">
            More Than <span className="text-yellow-400">Just Car Sales</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            We support you at every stage — from browsing to long after you drive away
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`bg-[#161616] border border-white/5 hover:border-yellow-400/30 rounded-2xl p-6 group transition-all duration-500 hover:shadow-xl hover:shadow-yellow-400/5 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-400/10 group-hover:bg-yellow-400 flex items-center justify-center mb-5 transition-colors">
                <s.icon size={22} className="text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-[Rajdhani] font-bold text-xl text-white mb-4 group-hover:text-yellow-400 transition-colors">
                {s.title}
              </h3>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
