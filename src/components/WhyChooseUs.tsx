"use client";
import { ShieldCheck, Users, Clock, IndianRupee } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { whyChooseUs } from "@/data/company";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  ShieldCheck,
  Users,
  Clock,
  IndianRupee,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Our Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-muted leading-relaxed">
              We focus on delivering quality construction work with professionalism
              and reliability at every step.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <ScrollReveal key={item.title} delay={index * 100}>
                <div className="text-center bg-light-bg rounded-2xl p-7 hover:shadow-lg transition-all duration-300 group border border-navy/5 h-full">
                  <div className="w-14 h-14 bg-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-orange group-hover:scale-110 transition-all duration-300">
                    {Icon && (
                      <Icon
                        size={26}
                        className="text-orange group-hover:text-white transition-colors"
                      />
                    )}
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
