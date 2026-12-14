"use client";
import { ShieldCheck, Users, HardHat, Award } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { teamImages } from "@/data/company";

const safetyHighlights = [
  { icon: HardHat, label: "Safety Training" },
  { icon: ShieldCheck, label: "Safety Equipment" },
  { icon: Users, label: "Team Coordination" },
  { icon: Award, label: "Quality Standards" },
];

export default function SafetyTeam() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Our People
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Safety First. Quality Always.
            </h2>
            <p className="text-muted leading-relaxed">
              Site briefings, monthly team meetings, and awareness programs are
              conducted regularly for our workers. We prioritize safety and
              teamwork at every project site.
            </p>
          </div>
        </ScrollReveal>

        {/* Safety Highlights */}
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {safetyHighlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-light-bg rounded-xl p-5 text-center hover:shadow-md transition-shadow border border-navy/5"
              >
                <div className="w-11 h-11 bg-orange/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} className="text-orange" />
                </div>
                <span className="text-sm font-semibold text-navy">{label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Team Gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {teamImages.map((img, index) => (
            <ScrollReveal key={img.src} delay={(index % 3) * 100}>
              <div className="group bg-navy rounded-2xl overflow-hidden aspect-[4/3] relative shadow-sm hover:shadow-lg transition-shadow">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay with caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-4">
                  <p className="text-white text-sm font-medium">
                    {img.caption}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
