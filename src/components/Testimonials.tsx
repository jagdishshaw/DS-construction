"use client";
import { Star, MessageSquarePlus } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { company } from "@/data/company";

// Placeholder testimonials - Replace with real customer reviews
const testimonials = [
  {
    id: 1,
    name: "Your Customer Name",
    rating: 5,
    text: "Share your genuine customer review here. This placeholder will be replaced with real customer feedback.",
    isPlaceholder: true,
  },
  {
    id: 2,
    name: "Your Customer Name",
    rating: 5,
    text: "Share your genuine customer review here. This placeholder will be replaced with real customer feedback.",
    isPlaceholder: true,
  },
  {
    id: 3,
    name: "Your Customer Name",
    rating: 5,
    text: "Share your genuine customer review here. This placeholder will be replaced with real customer feedback.",
    isPlaceholder: true,
  },
];

export default function Testimonials() {
  const whatsappUrl = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to share my experience working with D.S. Construction."
  )}`;

  return (
    <section className="py-20 lg:py-28 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted leading-relaxed">
              We value our customers&apos; feedback. Genuine reviews from our
              clients help us improve and serve you better.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} delay={index * 100}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-navy/5 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Text */}
                <p
                  className={`text-sm leading-relaxed mb-4 flex-1 ${
                    testimonial.isPlaceholder
                      ? "text-muted italic"
                      : "text-dark-text"
                  }`}
                >
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Customer */}
                <div className="flex items-center gap-3 pt-4 border-t border-navy/5">
                  <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-navy">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        testimonial.isPlaceholder
                          ? "text-muted"
                          : "text-navy"
                      }`}
                    >
                      {testimonial.name}
                    </p>
                    {testimonial.isPlaceholder && (
                      <p className="text-xs text-muted">Awaiting real review</p>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Share Experience CTA */}
        <ScrollReveal>
          <div className="text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
            >
              <MessageSquarePlus size={18} />
              Share Your Experience
            </a>
            {company.social.google_reviews && (
              <div className="mt-3">
                <a
                  href={company.social.google_reviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-orange hover:text-orange-dark transition-colors"
                >
                  Leave a Google Review →
                </a>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
