"use client";
import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Clock, Mail, MessageCircle, Navigation } from "lucide-react";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", interest: "", carPref: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    // Simulate submission (replace action with Formspree endpoint)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const whatsappMsg = `Hi%20GOLDLINE%20MOTORS!%20I%27m%20interested%20in%3A%20${encodeURIComponent(
    form.interest || "buying a car"
  )}.%20Name%3A%20${encodeURIComponent(form.name || "")}.%20${
    form.carPref ? encodeURIComponent("Looking for: " + form.carPref) : ""
  }`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#0f0f0f]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white">
            Ready to Find Your{" "}
            <span className="text-yellow-400">Perfect Car?</span>
          </h2>
          <p className="text-gray-400 mt-3">
            Visit us today or get in touch — we&apos;re always happy to help
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Col 1 - Contact Info */}
          <div
            className={`transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-[#161616] border border-white/5 rounded-2xl p-6 h-full">
              <h3 className="font-[Rajdhani] font-bold text-xl text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Address</p>
                    <p className="text-gray-400 text-sm mt-0.5">
                      1 Unity Road, Opposite Justice<br />
                      Alakuko, Ojokoro, Lagos 100313
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Phone</p>
                    <a
                      href="tel:+2348056552504"
                      className="text-yellow-400 hover:text-yellow-300 text-sm mt-0.5 block transition-colors font-medium"
                    >
                      0805 655 2504
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-600/20 flex items-center justify-center shrink-0">
                    <MessageCircle size={18} className="text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">WhatsApp</p>
                    <a
                      href="https://wa.me/2348056552504"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-400 hover:text-green-300 text-sm mt-0.5 block transition-colors font-medium"
                    >
                      0805 655 2504
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Email</p>
                    <a
                      href="mailto:info@goldlinemotors.com"
                      className="text-gray-400 hover:text-yellow-400 text-sm mt-0.5 block transition-colors"
                    >
                      info@goldlinemotors.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Hours</p>
                    <p className="text-gray-400 text-sm mt-0.5">
                      Monday – Sunday<br />
                      <span className="text-yellow-400 font-medium">9:00 AM – 6:00 PM</span>
                    </p>
                    <span className="inline-block mt-1 text-green-400 text-xs font-semibold">
                      ● Walk-ins Welcome!
                    </span>
                  </div>
                </div>
              </div>

              {/* Direction buttons */}
              <div className="mt-6 flex flex-col gap-2">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=1+Unity+Road+Alakuko+Lagos+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-lg text-sm transition-all"
                >
                  <Navigation size={15} /> Get Directions
                </a>
                <a
                  href="https://wa.me/2348056552504?text=Hi!%20Please%20send%20me%20your%20location%20on%20Unity%20Road%2C%20Alakuko."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg text-sm transition-all"
                >
                  <MessageCircle size={15} /> Send Location via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Col 2 - Inquiry Form */}
          <div
            className={`transition-all duration-700 delay-150 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-[#161616] border border-white/5 rounded-2xl p-6 h-full">
              <h3 className="font-[Rajdhani] font-bold text-xl text-white mb-6">
                Quick Inquiry
              </h3>
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-64 gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-600/20 flex items-center justify-center">
                    <span className="text-3xl">✅</span>
                  </div>
                  <p className="text-white font-bold text-lg text-center">Inquiry Sent!</p>
                  <p className="text-gray-400 text-sm text-center">
                    We&apos;ll be in touch shortly. Or WhatsApp us for a faster response!
                  </p>
                  <a
                    href={`https://wa.me/2348056552504?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white font-bold px-6 py-2.5 rounded-lg text-sm"
                  >
                    WhatsApp Us Now
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder-gray-600"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder-gray-600"
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder-gray-600"
                  />
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-sm outline-none transition-colors text-gray-400"
                  >
                    <option value="">Interested In...</option>
                    <option value="Specific Car">Specific Car</option>
                    <option value="Browse Inventory">Browse Inventory</option>
                    <option value="Trade-In">Trade-In</option>
                    <option value="Financing">Financing</option>
                    <option value="Test Drive">Schedule Test Drive</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Car Preference (Make, Model, Budget)"
                    value={form.carPref}
                    onChange={(e) => setForm({ ...form, carPref: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder-gray-600"
                  />
                  <textarea
                    placeholder="Message / Questions"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 focus:border-yellow-400/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder-gray-600 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-60 text-black font-bold py-3.5 rounded-lg text-sm transition-all hover:scale-[1.02]"
                  >
                    {loading ? "Sending..." : "Send Inquiry"}
                  </button>
                  <a
                    href={`https://wa.me/2348056552504?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full border border-green-600 text-green-400 hover:bg-green-600 hover:text-white font-bold py-3 rounded-lg text-sm transition-all"
                  >
                    <MessageCircle size={15} /> Or WhatsApp Us Directly
                  </a>
                </form>
              )}
            </div>
          </div>

          {/* Col 3 - Map + Why Visit */}
          <div
            className={`transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden h-full flex flex-col">
              {/* Map embed */}
              <div className="h-52 bg-[#111] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2!2d3.2833!3d6.6333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzgnMDAuMCJOIDPCsDE3JzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GOLDLINE MOTORS Location"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-[Rajdhani] font-bold text-lg text-white mb-1">
                  Visit Our Showroom
                </h3>
                <p className="text-gray-400 text-xs mb-4">
                  1 Unity Road, Opposite Justice, Alakuko, Lagos
                </p>
                <div className="space-y-2 text-sm flex-1">
                  {[
                    "See cars in person",
                    "Test drives available",
                    "No pressure environment",
                    "Expert team guidance",
                    "Friendly, welcoming staff",
                    "Quality cars guaranteed",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=1+Unity+Road+Alakuko+Lagos+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-lg text-sm transition-all"
                >
                  <Navigation size={14} /> Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
