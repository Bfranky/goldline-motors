"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Are all your cars inspected?", a: "Yes! Every car undergoes thorough mechanical and body inspection before we stock it. We only sell cars we'd drive ourselves — your safety and satisfaction come first." },
  { q: "Do you accept trade-ins?", a: "Absolutely! Bring your old car for evaluation. We offer fair trade-in values that you can use toward your new purchase. Call us for an instant quote." },
  { q: "Can you help with financing?", a: "Yes, we provide financing guidance and connect you with reliable lenders. We'll help you understand your options and make car ownership accessible for your budget." },
  { q: "Where do you get your cars?", a: "We source quality Nigerian used and foreign used cars from trusted suppliers. Every vehicle's history is verified to ensure you're getting a reliable, quality car." },
  { q: "Can I test drive before buying?", a: "Of course! Test drives are strongly encouraged. We want you to be 100% confident in your purchase. We recommend calling ahead to schedule your test drive." },
  { q: "What is your price range?", a: "We have cars for various budgets — from affordable compact cars around ₦2-3 million to luxury vehicles up to ₦15+ million. Call us to discuss your budget." },
  { q: "Do you help with documentation?", a: "Yes! We assist with vehicle papers, transfer of ownership, and registration. We make the documentation process smooth and stress-free for all our customers." },
  { q: "How often do you get new inventory?", a: "Weekly! Our inventory changes regularly. If you don't see what you want today, call us — we might have it next week or can source it for you." },
  { q: "Are your prices negotiable?", a: "We price fairly based on market value, but there's always room for reasonable negotiation. Come visit us — let's discuss and find a deal that works for you!" },
  { q: "What if I have issues after purchase?", a: "We provide after-sales support! We'll recommend trusted mechanics, help you with maintenance guidance, and ensure your car continues to serve you well." },
  { q: "Do you sell brand new cars?", a: "We specialize in quality pre-owned/used cars (Nigerian and foreign used). This gives you significantly better value for money with reliable, inspected vehicles." },
  { q: "Can I reserve a car?", a: "Yes! Contact us to hold a car with a deposit. Our popular cars move fast, so act quickly on any car you love — first come, first served." },
];

export default function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-yellow-400 font-semibold tracking-widest text-sm uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-[Rajdhani] font-black text-white">
            Frequently Asked <span className="text-yellow-400">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-[#161616] border rounded-xl overflow-hidden transition-all duration-500 ${
                open === i ? "border-yellow-400/40" : "border-white/5 hover:border-white/10"
              } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-white pr-4 text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-yellow-400 shrink-0 transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`faq-answer ${open === i ? "open" : ""}`}
              >
                <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a
            href="https://wa.me/2348056552504?text=Hi!%20I%20have%20a%20question%20about%20your%20cars."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-3.5 rounded-lg transition-all hover:scale-105"
          >
            Ask Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
