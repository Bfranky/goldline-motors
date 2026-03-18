"use client";
import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ogundijo Matthew",
    initials: "OM",
    color: "bg-yellow-400",
    text: "Got a ride there today and it was a wonderful experience! I love my new ride — 2016 Honda Accord. The team at GOLDLINE is professional and helpful. Highly recommend!",
    date: "Verified Buyer",
  },
  {
    name: "Alao Mayowa",
    initials: "AM",
    color: "bg-red-500",
    text: "They got good cars! Nice customer service from start to finish. The guys really know their stuff and made the buying process smooth. Will definitely recommend GOLDLINE MOTORS.",
    date: "Verified Buyer",
  },
  {
    name: "Ayomide Adedapo",
    initials: "AA",
    color: "bg-blue-500",
    text: "My experience with GOLDLINE is a wonderful one. From viewing cars to test drive to final purchase — everything was transparent and professional. Great dealer!",
    date: "Verified Buyer",
  },
  {
    name: "Mr. Johnson",
    initials: "MJ",
    color: "bg-green-600",
    text: "Bought my Toyota Camry here last month. The car is exactly as described — clean, reliable, and runs perfectly. GOLDLINE delivers on their promises. 5 stars!",
    date: "Toyota Camry Owner",
  },
  {
    name: "Mrs. Adeleke",
    initials: "MA",
    color: "bg-purple-500",
    text: "Best car dealer in Alakuko! They helped me trade in my old car and get a better one. Fair pricing, no hidden charges. These guys are trustworthy!",
    date: "Trade-In Customer",
  },
  {
    name: "David O.",
    initials: "DO",
    color: "bg-orange-500",
    text: "I was nervous about buying a used car, but GOLDLINE made it easy. They showed me the inspection report, let me test drive multiple times, and answered all my questions. Very satisfied!",
    date: "First-Time Buyer",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="reviews" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Customer Reviews
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white mb-4">
            What Our Customers Say
          </h2>
          {/* Big rating */}
          <div className="inline-flex flex-col items-center bg-yellow-400/10 border border-yellow-400/30 rounded-2xl px-10 py-5">
            <div className="text-6xl font-[Rajdhani] font-black text-yellow-400 leading-none">5.0</div>
            <div className="flex my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={22} fill="#fbbf24" color="#fbbf24" />
              ))}
            </div>
            <p className="text-white font-semibold text-sm">10 Verified Reviews</p>
            <p className="text-gray-400 text-xs mt-1">100% Satisfaction Rate</p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`bg-[#161616] border border-white/5 rounded-2xl p-6 relative transition-all duration-700 hover:border-yellow-400/20 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote size={30} className="text-yellow-400/20 absolute top-4 right-5" />
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center`}>
                  <span className="text-white font-black text-sm">{r.initials}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-gray-500 text-xs">{r.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4 text-lg">
            Join <span className="text-yellow-400 font-bold">10+ satisfied</span> car owners!
          </p>
          <a
            href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27d%20like%20to%20buy%20a%20car%20from%20you."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-4 rounded-lg transition-all hover:scale-105 shadow-lg shadow-yellow-400/20"
          >
            Become Our Next Happy Customer
          </a>
        </div>
      </div>
    </section>
  );
}
