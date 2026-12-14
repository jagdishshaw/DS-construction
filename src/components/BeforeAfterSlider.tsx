"use client";
import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "In Progress",
  afterLabel = "Finished Work",
  title = "Before & After Transformation",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 border border-navy/10 shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h3 className="font-bold text-navy text-lg">{title}</h3>
        <span className="text-xs text-muted inline-flex items-center gap-1.5">
          <ArrowLeftRight size={14} className="text-orange" />
          Drag slider to compare
        </span>
      </div>

      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden select-none bg-navy">
        {/* After Image (Full Background) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 bg-navy/85 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
          {afterLabel}
        </span>

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-orange text-white shadow-lg flex items-center justify-center border-2 border-white">
            <ArrowLeftRight size={15} />
          </div>
        </div>

        {/* Accessible Range Input */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after comparison slider"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
