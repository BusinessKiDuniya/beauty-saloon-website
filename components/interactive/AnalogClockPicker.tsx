"use client";

import React, { useState, useRef, useCallback } from "react";

interface AnalogClockPickerProps {
  hour12: number; // 1..12
  minute: number; // 0..59
  period: "AM" | "PM";
  onChange: (hour12: number, minute: number, period: "AM" | "PM") => void;
  openHoursNote?: string;
  onDone?: () => void;
}

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export default function AnalogClockPicker({
  hour12,
  minute,
  period,
  onChange,
  openHoursNote,
  onDone
}: AnalogClockPickerProps) {
  const [mode, setMode] = useState<"hour" | "minute">("hour");
  const [isDragging, setIsDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);

  const updateFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = dialRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;

      // Angle in degrees where 12 o'clock is 0 deg, clockwise
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      if (deg < 0) deg += 360;

      if (mode === "hour") {
        const snappedIndex = Math.round(deg / 30) % 12;
        const nextHour = snappedIndex === 0 ? 12 : snappedIndex;
        onChange(nextHour, minute, period);
      } else {
        // Snap to 5-minute intervals for clean salon scheduling
        const snappedStep = Math.round(deg / 30) % 12;
        const nextMinute = snappedStep * 5;
        onChange(hour12, nextMinute, period);
      }
    },
    [mode, hour12, minute, period, onChange]
  );

  // Hand angles (0 deg = 12 o'clock)
  const hourAngle = ((hour12 % 12) + minute / 60) * 30;
  const minuteAngle = minute * 6;
  const activeAngle = mode === "hour" ? (hour12 % 12) * 30 : minute * 6;

  const dialItems = mode === "hour" ? HOURS : MINUTES;

  return (
    <div className="bg-[#F8F6F1] border border-[#DACFC2] rounded-2xl p-4 space-y-4 shadow-inner">
      {/* Digital Readout + Mode Switch + AM/PM */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode("hour")}
            aria-label="Select hour"
            className={`px-3 py-1.5 rounded-xl font-sans text-xl font-bold transition-colors cursor-pointer ${
              mode === "hour"
                ? "bg-[#2B4035] text-[#FFFDF8]"
                : "bg-[#FFFDF8] text-[#292A27] border border-[#EDE7DD] hover:bg-[#EDE7DD]"
            }`}
          >
            {String(hour12).padStart(2, "0")}
          </button>
          <span className="font-bold text-xl text-[#5C5E58]">:</span>
          <button
            type="button"
            onClick={() => setMode("minute")}
            aria-label="Select minute"
            className={`px-3 py-1.5 rounded-xl font-sans text-xl font-bold transition-colors cursor-pointer ${
              mode === "minute"
                ? "bg-[#2B4035] text-[#FFFDF8]"
                : "bg-[#FFFDF8] text-[#292A27] border border-[#EDE7DD] hover:bg-[#EDE7DD]"
            }`}
          >
            {String(minute).padStart(2, "0")}
          </button>
        </div>

        <div className="flex items-center gap-1 bg-[#FFFDF8] p-1 rounded-xl border border-[#EDE7DD]">
          {(["AM", "PM"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChange(hour12, minute, p)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                period === p
                  ? "bg-[#2B4035] text-[#FFFDF8]"
                  : "text-[#5C5E58] hover:text-[#292A27]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Instruction */}
      <div className="text-[11px] text-[#5C5E58] text-center font-medium">
        {mode === "hour"
          ? "Drag or tap the clock hand to choose the hour"
          : "Drag or tap the clock hand to choose minutes"}
      </div>

      {/* Analog Clock Face */}
      <div className="flex justify-center">
        <div
          ref={dialRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setIsDragging(true);
            updateFromPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (isDragging) updateFromPointer(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            if (isDragging) {
              setIsDragging(false);
              if (mode === "hour") setMode("minute");
            }
          }}
          onPointerCancel={() => setIsDragging(false)}
          role="group"
          aria-label="Analog clock dial"
          className="relative w-52 h-52 sm:w-56 sm:h-56 rounded-full bg-[#FFFDF8] border-2 border-[#DACFC2] shadow-md select-none touch-none cursor-pointer"
        >
          {/* Subtle Secondary Hand (Hour or Minute) */}
          <div
            className="absolute left-1/2 bottom-1/2 origin-bottom -translate-x-1/2 rounded-full pointer-events-none transition-transform duration-150"
            style={{
              width: mode === "hour" ? "2px" : "4px",
              height: mode === "hour" ? "74px" : "52px",
              backgroundColor: "#B5A18D",
              opacity: 0.55,
              transform: `translateX(-50%) rotate(${
                mode === "hour" ? minuteAngle : hourAngle
              }deg)`
            }}
          />

          {/* Active Primary Hand */}
          <div
            className="absolute left-1/2 bottom-1/2 origin-bottom -translate-x-1/2 rounded-full pointer-events-none transition-transform duration-150"
            style={{
              width: mode === "hour" ? "3.5px" : "2.5px",
              height: mode === "hour" ? "66px" : "76px",
              backgroundColor: "#2B4035",
              transform: `translateX(-50%) rotate(${activeAngle}deg)`
            }}
          >
            {/* Hand Tip Marker */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#2B4035] border-2 border-[#FFFDF8]" />
          </div>

          {/* Center Pivot Dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#2B4035] border-2 border-[#B5A18D] z-20 pointer-events-none" />

          {/* Clock Numbers Around Perimeter */}
          {dialItems.map((val, idx) => {
            const angleRad = ((idx * 30 - 90) * Math.PI) / 180;
            const radiusPct = 39; // % from center
            const leftPct = 50 + radiusPct * Math.cos(angleRad);
            const topPct = 50 + radiusPct * Math.sin(angleRad);
            const isSelected =
              mode === "hour" ? hour12 === val : minute === val;

            return (
              <button
                key={val}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (mode === "hour") {
                    onChange(val, minute, period);
                    setMode("minute");
                  } else {
                    onChange(hour12, val, period);
                  }
                }}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-colors cursor-pointer z-10 ${
                  isSelected
                    ? "bg-[#2B4035] text-[#FFFDF8] shadow-sm"
                    : "text-[#292A27] hover:bg-[#EDE7DD]"
                }`}
              >
                {mode === "minute" ? String(val).padStart(2, "0") : val}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Note & Done */}
      <div className="pt-2 border-t border-[#EDE7DD] flex items-center justify-between gap-2 text-[10px] text-[#5C5E58]">
        <span className="truncate">
          {openHoursNote ? `Hours: ${openHoursNote}` : "Tap AM/PM above"}
        </span>
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="font-semibold text-[#2B4035] hover:underline shrink-0 cursor-pointer"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
