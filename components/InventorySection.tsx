"use client";
import { useEffect, useRef, useState } from "react";
import { Phone, MessageCircle, Tag, Gauge, Fuel } from "lucide-react";

interface Car {
  id: number;
  name: string;
  year: number;
  image: string;
  price: string;
  condition: string;
  conditionColor: string;
  transmission: string;
  engine: string;
  badge: string;
  badgeColor: string;
  features: string[];
  whatsapp: string;
}

const cars: Car[] = [
  {
    id: 1, name: "Honda Accord", year: 2016,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
    price: "₦6,500,000", condition: "Foreign Used", conditionColor: "text-green-400",
    transmission: "Automatic", engine: "4-Cylinder",
    badge: "NEW IN", badgeColor: "bg-yellow-400",
    features: ["Leather Interior", "Alloy Wheels", "Factory AC", "Backup Camera"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202016%20Honda%20Accord.%20Is%20it%20still%20available%3F",
  },
  {
    id: 2, name: "Toyota Camry", year: 2018,
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    price: "₦8,200,000", condition: "Nigerian Used", conditionColor: "text-blue-400",
    transmission: "Automatic", engine: "4-Cylinder",
    badge: "HOT DEAL", badgeColor: "bg-red-600",
    features: ["Full Option", "Low Mileage", "Push Start", "Bluetooth"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202018%20Toyota%20Camry.%20Is%20it%20still%20available%3F",
  },
  {
    id: 3, name: "Honda CR-V", year: 2015,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    price: "₦5,800,000", condition: "Foreign Used", conditionColor: "text-green-400",
    transmission: "Automatic", engine: "AWD",
    badge: "FAMILY SUV", badgeColor: "bg-purple-600",
    features: ["7-Seater", "Sunroof", "Leather Seats", "All-Wheel Drive"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202015%20Honda%20CR-V.%20Is%20it%20still%20available%3F",
  },
  {
    id: 4, name: "Mercedes-Benz C300", year: 2014,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    price: "Call for Price", condition: "Foreign Used", conditionColor: "text-green-400",
    transmission: "Automatic", engine: "V6 Turbo",
    badge: "LUXURY", badgeColor: "bg-yellow-600",
    features: ["Premium Interior", "Panoramic Roof", "AMG Package", "Fully Loaded"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202014%20Mercedes-Benz%20C300.%20What%27s%20the%20price%3F",
  },
  {
    id: 5, name: "Toyota Highlander", year: 2017,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    price: "₦12,500,000", condition: "Nigerian Used", conditionColor: "text-blue-400",
    transmission: "Automatic", engine: "V6",
    badge: "7-SEATER", badgeColor: "bg-blue-600",
    features: ["7-Seater", "Navigation", "Leather Seats", "4WD"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202017%20Toyota%20Highlander.%20Is%20it%20still%20available%3F",
  },
  {
    id: 6, name: "Lexus RX 350", year: 2016,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
    price: "₦11,800,000", condition: "Foreign Used", conditionColor: "text-green-400",
    transmission: "Automatic", engine: "V6",
    badge: "PREMIUM", badgeColor: "bg-yellow-500",
    features: ["Top Spec", "Immaculate Condition", "Navigation", "Cooling Seats"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202016%20Lexus%20RX%20350.%20Is%20it%20still%20available%3F",
  },
  {
    id: 7, name: "Toyota Corolla", year: 2019,
    image: "https://images.unsplash.com/photo-1616455579100-2ceaa4eb6d37?w=600&q=80",
    price: "₦7,100,000", condition: "Nigerian Used", conditionColor: "text-blue-400",
    transmission: "Automatic", engine: "4-Cylinder",
    badge: "ECONOMICAL", badgeColor: "bg-green-600",
    features: ["Fuel Efficient", "Apple CarPlay", "Lane Assist", "Backup Cam"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202019%20Toyota%20Corolla.%20Is%20it%20available%3F",
  },
  {
    id: 8, name: "BMW 3 Series", year: 2015,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    price: "₦9,500,000", condition: "Foreign Used", conditionColor: "text-green-400",
    transmission: "Automatic", engine: "Turbocharged",
    badge: "SPORTY", badgeColor: "bg-gray-600",
    features: ["Sport Package", "Heads-Up Display", "Heated Seats", "iDrive"],
    whatsapp: "Hi!%20I%27m%20interested%20in%20the%202015%20BMW%203%20Series.%20Is%20it%20still%20available%3F",
  },
];

export default function InventorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const types = ["All", "Foreign Used", "Nigerian Used", "Luxury", "SUVs"];

  const filtered = filter === "All" ? cars
    : filter === "Luxury" ? cars.filter((c) => ["LUXURY", "PREMIUM"].includes(c.badge))
    : filter === "SUVs" ? cars.filter((c) => ["CR-V", "Highlander", "RX 350"].some((n) => c.name.includes(n.split(" ")[0])))
    : cars.filter((c) => c.condition === filter);

  return (
    <section id="inventory" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Our Inventory
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white mb-3">
            Featured Cars <span className="text-yellow-400">Available Now</span>
          </h2>
          <p className="text-gray-400">
            Quality pre-owned vehicles at competitive prices
          </p>
          <p className="text-yellow-400/70 text-sm mt-2 flex items-center justify-center gap-1">
            <Phone size={13} />
            Inventory changes regularly — Call for current stock: 0805 655 2504
          </p>
        </div>

        {/* Filters */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === t
                  ? "bg-yellow-400 text-black"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((car, i) => (
            <div
              key={car.id}
              className={`car-card bg-[#161616] border border-white/5 rounded-2xl overflow-hidden group transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.year} ${car.name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span
                  className={`absolute top-3 left-3 ${car.badgeColor} text-white text-xs font-black px-3 py-1 rounded-full`}
                >
                  {car.badge}
                </span>
                <span className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                  {car.year}
                </span>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-[Rajdhani] font-bold text-xl text-white mb-1">
                  {car.year} {car.name}
                </h3>
                <p className={`text-xs font-semibold mb-3 ${car.conditionColor}`}>
                  {car.condition} · Excellent Condition
                </p>

                {/* Specs */}
                <div className="flex items-center gap-3 mb-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Gauge size={12} className="text-yellow-400" />
                    {car.transmission}
                  </span>
                  <span className="flex items-center gap-1">
                    <Fuel size={12} className="text-yellow-400" />
                    {car.engine}
                  </span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {car.features.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className="bg-white/5 text-gray-300 text-xs px-2 py-0.5 rounded"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Price</p>
                    <p className="text-xl font-[Rajdhani] font-black text-yellow-400">
                      {car.price}
                    </p>
                  </div>
                  <Tag size={18} className="text-gray-600" />
                </div>

                {/* CTAs */}
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/2348056552504?text=${car.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 hover:bg-green-500 text-white text-xs font-bold py-2.5 rounded-lg text-center flex items-center justify-center gap-1 transition-colors"
                  >
                    <MessageCircle size={13} /> WhatsApp
                  </a>
                  <a
                    href="tel:+2348056552504"
                    className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-bold py-2.5 rounded-lg text-center flex items-center justify-center gap-1 transition-colors"
                  >
                    <Phone size={13} /> Call Us
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="text-center mt-10">
          <p className="text-gray-400 mb-4">
            Don't see your dream car? We get new inventory{" "}
            <span className="text-yellow-400 font-semibold">weekly!</span>
          </p>
          <a
            href="https://wa.me/2348056552504?text=Hi!%20I%27m%20looking%20for%20a%20specific%20car.%20Can%20you%20help%20me%20find%20it%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-3.5 rounded-lg transition-all hover:scale-105"
          >
            <MessageCircle size={18} />
            Ask About Specific Cars
          </a>
        </div>
      </div>
    </section>
  );
}
