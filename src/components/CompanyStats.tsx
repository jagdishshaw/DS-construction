"use client";
import { useEffect, useRef, useState } from "react";
import { Building2, Layers, HardHat, MapPin } from "lucide-react";

const stats = [
  {
    icon: Building2,
    target: 3,
    suffix: "",
    label: "Core Disciplines",
    sublabel: "Civil, Mechanical & Decoration",
  },
  {
    icon: Layers,
    target: 6,
    suffix: "",
    label: "Tracked Project Stages",
    sublabel: "From Discussion to Handover",
  },
  {
    icon: HardHat,
    target: 100,
    suffix: "%",
    label: "Safety Focus",
    sublabel: "Daily Site Briefings & PPE",
  },
  {
    icon: MapPin,
    target: 1,
    suffix: "",
    label: "Dedicated Local Hub",
    sublabel: "Serving Jamshedpur & Nearby",
    displayOverride: "Jamshedpur",
  },
];

export default function CompanyStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 900;
    const startTime = performance.now();

    let frameId = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((s) => Math.round(s.target * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <section
      ref={ref}
      className="w-full bg-navy-dark border-y border-white/10 py-10 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex min-w-0 items-center gap-4 bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10"
              >
                <div className="w-12 h-12 rounded-xl bg-orange/15 flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-orange" />
                </div>
                <div className="min-w-0">
                  <div className="break-words text-2xl sm:text-3xl font-bold leading-tight text-white">
                    {stat.displayOverride
                      ? stat.displayOverride
                      : `${counts[idx]}${stat.suffix}`}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-orange">
                    {stat.label}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5">
                    {stat.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

