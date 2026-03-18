"use client";
import { Phone, MessageCircle, Car } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/85" />
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      {/* Decorative circles */}
      <div className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-yellow-400/5 blur-3xl" />
      <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-yellow-400/5 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-400 text-2xl">★</span>
          ))}
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-[Rajdhani] font-black text-white mb-4 leading-tight">
          Drive Your Dream Car{" "}
          <span className="text-yellow-400">Home Today!</span>
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-3">
          5.0★ Rated · Quality Cars · Trusted Service
        </p>
        <p className="text-gray-500 text-sm mb-10">
          Visit us at 1 Unity Road, Opposite Justice, Alakuko, Lagos
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() =>
              document
                .querySelector("#inventory")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-black px-8 py-4 rounded-xl text-base transition-all hover:scale-105 shadow-2xl shadow-yellow-400/20"
          >
            <Car size={20} /> View Available Cars
          </button>
          <a
            href="https://wa.me/2348056552504?text=Hi%20GOLDLINE%20MOTORS!%20I%27m%20ready%20to%20buy%20a%20car.%20Can%20you%20help%20me%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-black px-8 py-4 rounded-xl text-base transition-all hover:scale-105"
          >
            <MessageCircle size={20} /> WhatsApp Us Now
          </a>
          <a
            href="tel:+2348056552504"
            className="flex items-center gap-2 border-2 border-white/30 hover:border-yellow-400 text-white hover:text-yellow-400 font-black px-8 py-4 rounded-xl text-base transition-all"
          >
            <Phone size={20} /> Call: 0805 655 2504
          </a>
        </div>
      </div>
    </section>
  );
}
