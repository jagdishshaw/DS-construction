"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Building2,
  Wrench,
  Paintbrush,
} from "lucide-react";
import { company } from "@/data/company";

const quickLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog & Resources", href: "/blog" },
  { label: "Client Portal", href: "/portal" },
  { label: "Contact", href: "/#contact" },
];

const serviceLinks = [
  { label: "Civil Construction", href: "/services/civil", icon: Building2 },
  { label: "Mechanical Work", href: "/services/mechanical", icon: Wrench },
  { label: "Decoration Work", href: "/services/decoration", icon: Paintbrush },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy text-white pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-orange rounded-lg flex items-center justify-center font-bold text-white text-sm">
                DS
              </div>
              <span className="font-bold text-lg">{company.shortName}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Professional civil construction, mechanical work, and decoration
              services in {company.contact.city}. Quality workmanship with safety
              and reliability.
            </p>
            <a
              href={`https://wa.me/${company.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-orange text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-base mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-white/60 hover:text-orange text-sm transition-colors"
                  >
                    <Icon size={14} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-base mb-4">Contact Info</h4>
            <div className="space-y-3">
              {company.contact.phone.map((ph) => (
                <a
                  key={ph}
                  href={`tel:${ph.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-white/70 hover:text-orange text-sm transition-colors"
                >
                  <Phone size={14} className="shrink-0 text-orange" />
                  {ph}
                </a>
              ))}
              <a
                href={`mailto:${company.contact.email}`}
                className="flex items-center gap-2.5 text-white/70 hover:text-orange text-sm transition-colors"
              >
                <Mail size={14} className="shrink-0 text-orange" />
                <span className="break-all">{company.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-white/70 text-sm">
                <MapPin size={14} className="shrink-0 mt-0.5 text-orange" />
                {company.contact.address}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            © 2026 {company.name}. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            {company.contact.city}, {company.contact.state}
          </p>
        </div>
      </div>

      {/* Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-navy/95 backdrop-blur-sm border-t border-white/10 p-2 flex gap-2 lg:hidden z-40">
        <a
          href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
          className="flex-1 bg-orange hover:bg-orange-dark text-white py-2.5 rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
        >
          <Phone size={14} />
          Call Now
        </a>
        <a
          href={`https://wa.me/${company.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
        >
          <MessageCircle size={14} />
          WhatsApp
        </a>
        <Link
          href="/#contact"
          className="flex-1 bg-white/10 hover:bg-white/15 text-white py-2.5 rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
        >
          <Mail size={14} />
          Get Quote
        </Link>
      </div>

      {/* Floating WhatsApp - Desktop Only */}
      <a
        href={`https://wa.me/${company.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden lg:flex fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-all z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
      </a>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 lg:bottom-6 right-6 lg:right-24 w-10 h-10 bg-navy border border-white/20 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-50 hover:bg-navy-light ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
