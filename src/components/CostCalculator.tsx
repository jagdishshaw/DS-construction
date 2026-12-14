"use client";
import { useState, useCallback } from "react";
import { Calculator, RotateCcw, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { company } from "@/data/company";

const workTypes = ["Civil Work", "Mechanical Work", "Decoration Work"] as const;

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CostCalculator() {
  const [area, setArea] = useState("");
  const [workType, setWorkType] = useState<string>(workTypes[0]);
  const [rate, setRate] = useState("");

  const areaNum = Math.max(0, parseFloat(area) || 0);
  const rateNum = Math.max(0, parseFloat(rate) || 0);
  const total = areaNum * rateNum;

  const handleReset = useCallback(() => {
    setArea("");
    setWorkType(workTypes[0]);
    setRate("");
  }, []);

  const handleWhatsApp = () => {
    const message = `Hello! I need a quotation for the following:\n\n📐 Area: ${areaNum} sq. ft.\n🔧 Work Type: ${workType}\n💰 Rate: ${formatCurrency(rateNum)}/sq.ft.\n📊 Estimated Total: ${formatCurrency(total)}\n\nPlease share the final quotation.`;
    const url = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-10">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Estimate Your Project
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              Cost Calculator
            </h2>
            <p className="text-white/60 leading-relaxed max-w-xl mx-auto">
              Enter your project area and rate to get an approximate cost
              estimate. For a final quotation, contact us on WhatsApp.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="grid sm:grid-cols-3 gap-5 mb-6">
              {/* Area */}
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Area (Square Feet)
                </label>
                <input
                  type="number"
                  min="0"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full px-4 py-3 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-dark-text"
                />
              </div>

              {/* Work Type */}
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Work Type
                </label>
                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-dark-text bg-white"
                >
                  {workTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rate */}
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">
                  Rate per Sq. Ft. (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full px-4 py-3 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-dark-text"
                />
              </div>
            </div>

            {/* Result */}
            <div className="bg-light-bg rounded-xl p-6 mb-5 border border-navy/5">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center">
                    <Calculator size={22} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Estimated Total Cost</p>
                    <p className="text-2xl sm:text-3xl font-bold text-navy">
                      {total > 0 ? formatCurrency(total) : "₹ 0"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-navy/15 text-navy text-sm font-medium hover:bg-navy/5 transition-colors active:scale-95"
                  >
                    <RotateCcw size={14} />
                    Reset
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    disabled={total <= 0}
                    className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                  >
                    <MessageCircle size={14} />
                    Get Quotation on WhatsApp
                  </button>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-muted text-center leading-relaxed">
              ⚠️ This is an approximate estimate. Final project costs may vary
              depending on materials, design, location and actual project
              requirements.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
