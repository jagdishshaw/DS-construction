"use client";
import Link from "next/link";
import {
  Building2,
  Home,
  Briefcase,
  Factory,
  Wrench,
  Paintbrush,
  Hammer,
  PaintBucket,
  Settings,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { services, company } from "@/data/company";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2,
  Home,
  Briefcase,
  Factory,
  Wrench,
  Paintbrush,
  Hammer,
  PaintBucket,
  Settings,
};

export default function Services() {
  const whatsappBase = `https://wa.me/${company.contact.whatsapp}?text=`;

  return (
    <section id="services" className="py-20 lg:py-28 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Our Services
            </h2>
            <p className="text-muted leading-relaxed">
              We provide professional civil construction, mechanical, and decoration
              services with a focus on quality and reliability.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            const whatsappUrl = `${whatsappBase}${encodeURIComponent(
              `Hello! I am interested in your ${service.title} services. Please share more details.`
            )}`;

            return (
              <ScrollReveal key={service.id} delay={index * 100}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-navy/5 h-full flex flex-col">
                  {/* Service Image */}
                  <div className="relative h-52 bg-navy overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {service.shortTitle}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {Icon && (
                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center">
                          <Icon size={20} className="text-orange" />
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-navy">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-muted text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6 flex-1">
                      {service.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-dark-text"
                        >
                          <div className="w-1.5 h-1.5 bg-orange rounded-full shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Buttons */}
                    <div className="flex gap-2 mt-auto">
                      <Link
                        href={`/services/${service.id}`}
                        className="flex-1 group/btn inline-flex items-center justify-center gap-1.5 bg-navy hover:bg-navy-light text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95"
                      >
                        Learn More
                        <ArrowRight
                          size={14}
                          className="group-hover/btn:translate-x-0.5 transition-transform"
                        />
                      </Link>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-xl flex items-center justify-center transition-colors active:scale-95"
                        aria-label={`WhatsApp about ${service.title}`}
                      >
                        <MessageCircle size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
