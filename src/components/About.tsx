"use client";
import { Target, Eye, Award, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { company } from "@/data/company";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To deliver high-quality civil, mechanical, and decoration work that meets our clients' expectations with professionalism and reliability.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a trusted construction partner known for quality workmanship, safety, and customer satisfaction in Jamshedpur and beyond.",
  },
  {
    icon: Award,
    title: "Our Commitment",
    description:
      "We are dedicated to maintaining high standards of work quality, using proper materials, and ensuring the safety of our workers at every site.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="text-orange font-semibold text-sm tracking-wider uppercase">
                About Our Company
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-6">
                Professional Construction Services in {company.contact.city}
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                {company.description}
              </p>
              <p className="text-muted leading-relaxed mb-8">
                Our dedicated team handles projects from planning through
                completion, focusing on quality workmanship and customer
                satisfaction. Whether you need building construction, mechanical
                installations, or interior decoration, we provide reliable and
                professional services.
              </p>

              <button
                onClick={() => {
                  const el = document.getElementById("services");
                  if (el) {
                    const y =
                      el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
                className="group inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
              >
                View Our Services
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>

            {/* Right - Values Cards */}
            <div className="space-y-5">
              {values.map(({ icon: Icon, title, description }, index) => (
                <ScrollReveal key={title} delay={index * 100}>
                  <div className="bg-light-bg rounded-2xl p-6 hover:shadow-md transition-shadow duration-300 border border-navy/5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                        <Icon size={22} className="text-orange" />
                      </div>
                      <div>
                        <h3 className="font-bold text-navy text-lg mb-1.5">
                          {title}
                        </h3>
                        <p className="text-muted text-sm leading-relaxed">
                          {description}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
