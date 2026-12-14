"use client";
import { ShieldCheck, Users, HardHat, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

const trustItems = [
  { icon: ShieldCheck, label: "Quality Work" },
  { icon: Users, label: "Experienced Team" },
  { icon: HardHat, label: "Safety First" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    "Hello! I am interested in your construction services. Please share more details."
  )}`;

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center bg-navy overflow-hidden">
      {/* Real Construction Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/team/safety-team-site.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-orange/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-orange rounded-full animate-pulse" />
            <span className="text-orange text-sm font-medium">
              {company.contact.city}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Building Quality.{" "}
            <span className="text-orange">Delivering Excellence.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            {company.subtitle}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-3 mb-14 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <button
              onClick={() => scrollTo("contact")}
              className="group bg-orange hover:bg-orange-dark text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-orange/30 active:scale-95 flex items-center gap-2"
            >
              Get a Free Quote
              <ArrowRight
                size={18}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </button>
            <a
              href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
              className="bg-white/10 hover:bg-white/15 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 border border-white/10 flex items-center gap-2 active:scale-95"
            >
              <Phone size={18} />
              Call Now
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 active:scale-95"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          {/* Trust Indicators */}
          <div
            className="flex flex-wrap gap-6 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            {trustItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-white/60">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <Icon size={16} className="text-orange" />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
