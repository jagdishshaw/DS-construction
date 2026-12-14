"use client";
import { ClipboardList, Ruler, HardHat, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Consultation & Site Visit",
    description:
      "We discuss your requirements and inspect your site in Jamshedpur to understand structural and space conditions.",
  },
  {
    step: "02",
    icon: Ruler,
    title: "Planning & Transparent Quote",
    description:
      "You receive a clear scope of work, material plan, schedule, and straightforward cost estimate.",
  },
  {
    step: "03",
    icon: HardHat,
    title: "Safe & Skilled Execution",
    description:
      "Our civil, mechanical, and decoration teams execute the work with daily safety briefings and supervision.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: "Quality Check & Handover",
    description:
      "We perform a thorough final inspection of finishes, fittings, and site cleanliness before handover.",
  },
];

export default function WorkProcess() {
  return (
    <section id="process" className="py-20 lg:py-24 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              How We Deliver
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Our Work Process
            </h2>
            <p className="text-muted leading-relaxed">
              A structured, safety-first approach from initial site discussion
              to final handover.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ step, icon: Icon, title, description }, index) => (
            <ScrollReveal key={step} delay={index * 80}>
              <div className="bg-white rounded-2xl p-6 border border-navy/5 shadow-sm hover:shadow-lg transition-all h-full flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center">
                    <Icon size={22} className="text-orange" />
                  </div>
                  <span className="text-2xl font-bold text-navy/15">{step}</span>
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted leading-relaxed flex-1">
                  {description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
